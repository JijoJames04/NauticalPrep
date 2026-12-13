import type { Marking } from '@shared/types/schemas';

/** Pure scoring. No framework, DB or network imports: runs the same in tests, the Worker and the browser. */

export interface ScoredQuestion {
  id: string;
  section: string;
  topic: string;
  subtopic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  idealSeconds: number;
}

export interface ResponseInput {
  selected: number | null;
  timeSpent: number;
  marked?: boolean;
}

export type QuestionStatus = 'correct' | 'wrong' | 'unattempted';

export interface QuestionResult {
  id: string;
  section: string;
  topic: string;
  subtopic: string;
  status: QuestionStatus;
  selected: number | null;
  correct: number;
  timeSpent: number;
  idealSeconds: number;
  marks: number;
  marked: boolean;
}

export interface Tally {
  total: number;
  attempted: number;
  correct: number;
  wrong: number;
  unattempted: number;
  score: number;
  max: number;
  percentage: number;
  /** correct / attempted, 0 when nothing attempted */
  accuracy: number;
  /** attempted / total */
  attemptRate: number;
  /** marks deducted for wrong answers, as a positive number */
  negativeMarks: number;
  /** score if every wrong answer had been left blank */
  scoreIfWrongSkipped: number;
  timeSpent: number;
  idealTime: number;
}

export interface SectionScore extends Tally {
  name: string;
}

export interface TopicScore extends Tally {
  section: string;
  topic: string;
  /** marks that were available minus marks earned (includes negative marking) */
  marksLost: number;
}

export interface AttemptScore {
  overall: Tally;
  sections: SectionScore[];
  topics: TopicScore[];
  questions: QuestionResult[];
}

/** Round away binary floating point noise (0.25 steps stay exact, but sums of odd decimals need this). */
export const round = (n: number, places = 4): number => {
  const f = 10 ** places;
  return Math.round((n + Number.EPSILON) * f) / f;
};

export function statusOf(selected: number | null, correct: number): QuestionStatus {
  if (selected === null || selected === undefined) return 'unattempted';
  return selected === correct ? 'correct' : 'wrong';
}

export function marksFor(status: QuestionStatus, m: Marking): number {
  if (status === 'correct') return m.correct;
  if (status === 'wrong') return -m.negative;
  return m.unattempted;
}

function emptyTally(): Tally {
  return {
    total: 0,
    attempted: 0,
    correct: 0,
    wrong: 0,
    unattempted: 0,
    score: 0,
    max: 0,
    percentage: 0,
    accuracy: 0,
    attemptRate: 0,
    negativeMarks: 0,
    scoreIfWrongSkipped: 0,
    timeSpent: 0,
    idealTime: 0,
  };
}

function add(t: Tally, r: QuestionResult, m: Marking): void {
  t.total += 1;
  t.max += m.correct;
  t.timeSpent += r.timeSpent;
  t.idealTime += r.idealSeconds;
  t.score += r.marks;
  if (r.status === 'correct') {
    t.correct += 1;
    t.attempted += 1;
    t.scoreIfWrongSkipped += m.correct;
  } else if (r.status === 'wrong') {
    t.wrong += 1;
    t.attempted += 1;
    t.negativeMarks += m.negative;
    t.scoreIfWrongSkipped += m.unattempted;
  } else {
    t.unattempted += 1;
    t.scoreIfWrongSkipped += m.unattempted;
  }
}

function finish(t: Tally): Tally {
  return {
    ...t,
    score: round(t.score),
    max: round(t.max),
    negativeMarks: round(t.negativeMarks),
    scoreIfWrongSkipped: round(t.scoreIfWrongSkipped),
    percentage: t.max > 0 ? round((t.score / t.max) * 100, 2) : 0,
    accuracy: t.attempted > 0 ? round(t.correct / t.attempted, 4) : 0,
    attemptRate: t.total > 0 ? round(t.attempted / t.total, 4) : 0,
    timeSpent: Math.round(t.timeSpent),
  };
}

export interface ScoreInput {
  questions: ScoredQuestion[];
  /** question id -> index of the correct option */
  key: Record<string, number>;
  responses: Record<string, ResponseInput | undefined>;
  marking: Marking;
  /** section order, as in the exam. Defaults to order of first appearance. */
  sectionOrder?: string[];
}

export function scoreAttempt(input: ScoreInput): AttemptScore {
  const { questions, key, responses, marking } = input;

  const results: QuestionResult[] = questions.map((q) => {
    const correct = key[q.id];
    if (correct === undefined) throw new Error(`No answer key for question ${q.id}`);
    const resp = responses[q.id];
    const selected = resp?.selected ?? null;
    const status = statusOf(selected, correct);
    return {
      id: q.id,
      section: q.section,
      topic: q.topic,
      subtopic: q.subtopic,
      status,
      selected,
      correct,
      timeSpent: Math.max(0, resp?.timeSpent ?? 0),
      idealSeconds: q.idealSeconds,
      marks: marksFor(status, marking),
      marked: Boolean(resp?.marked),
    };
  });

  const overall = emptyTally();
  const bySection = new Map<string, Tally>();
  const byTopic = new Map<string, { section: string; topic: string; tally: Tally }>();

  for (const name of input.sectionOrder ?? []) bySection.set(name, emptyTally());

  for (const r of results) {
    add(overall, r, marking);
    if (!bySection.has(r.section)) bySection.set(r.section, emptyTally());
    add(bySection.get(r.section)!, r, marking);
    const tk = `${r.section}::${r.topic}`;
    if (!byTopic.has(tk)) byTopic.set(tk, { section: r.section, topic: r.topic, tally: emptyTally() });
    add(byTopic.get(tk)!.tally, r, marking);
  }

  return {
    overall: finish(overall),
    sections: [...bySection].map(([name, t]) => ({ name, ...finish(t) })),
    topics: [...byTopic.values()].map(({ section, topic, tally }) => {
      const f = finish(tally);
      return { section, topic, ...f, marksLost: round(f.max - f.score) };
    }),
    questions: results,
  };
}
