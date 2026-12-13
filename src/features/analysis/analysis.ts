import type { Marking } from '@shared/types/schemas';
import { round, type AttemptScore, type QuestionResult, type TopicScore } from '@features/scoring/scoring';

/** Pure improvement engine: turns a scored attempt into ranked weak areas, strategy notes and a 7-day plan. */

export interface WeakArea {
  section: string;
  topic: string;
  /** 0..1, higher = needs more work */
  weakness: number;
  total: number;
  correct: number;
  wrong: number;
  unattempted: number;
  accuracy: number;
  marksLost: number;
  avgSeconds: number;
  idealAvgSeconds: number;
  reasons: string[];
  action: string;
  weakSubtopics: string[];
}

export interface StrategyInsight {
  kind: 'guessing' | 'time' | 'order' | 'coverage' | 'trend';
  title: string;
  detail: string;
}

export interface PlanDay {
  day: number;
  focus: string;
  tasks: string[];
}

export interface TrendPoint {
  /** previous attempt of the same set */
  previousPercentage: number;
  deltaPercentage: number;
  improved: string[];
  declined: string[];
}

export interface ImprovementReport {
  weakAreas: WeakArea[];
  insights: StrategyInsight[];
  sectionOrder: { name: string; accuracy: number }[];
  overtime: { id: string; topic: string; timeSpent: number; idealSeconds: number }[];
  plan: PlanDay[];
  trend?: TrendPoint;
}

export const WEIGHTS = { marksLost: 0.5, inaccuracy: 0.3, overtime: 0.2 } as const;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

export function formatSeconds(totalSeconds: number): string {
  const s = Math.round(totalSeconds);
  if (s < 60) return `${s} s`;
  const m = Math.floor(s / 60);
  const r = s % 60;
  return r === 0 ? `${m} min` : `${m} min ${r} s`;
}

/** weakness = 0.5 * normalised marks lost + 0.3 * (1 - accuracy) + 0.2 * overtime ratio */
export function topicWeakness(t: TopicScore, maxMarksLost: number): { weakness: number; overtimeRatio: number } {
  const lostNorm = maxMarksLost > 0 ? t.marksLost / maxMarksLost : 0;
  const overtimeRatio = t.idealTime > 0 ? clamp01(t.timeSpent / t.idealTime - 1) : 0;
  const weakness = WEIGHTS.marksLost * lostNorm + WEIGHTS.inaccuracy * (1 - t.accuracy) + WEIGHTS.overtime * overtimeRatio;
  return { weakness: round(clamp01(weakness), 4), overtimeRatio };
}

function weakSubtopics(topic: TopicScore, questions: QuestionResult[]): string[] {
  const counts = new Map<string, number>();
  for (const q of questions) {
    if (q.section === topic.section && q.topic === topic.topic && q.status !== 'correct') {
      counts.set(q.subtopic, (counts.get(q.subtopic) ?? 0) + 1);
    }
  }
  return [...counts].sort((a, b) => b[1] - a[1]).map(([s]) => s);
}

function buildAction(t: TopicScore, subs: string[], reasons: string[]): string {
  const practice = Math.max(10, Math.min(30, t.total * 4));
  const focus = subs.length > 0 ? ` (focus on ${subs.slice(0, 2).join(' and ')})` : '';
  const speed = reasons.some((r) => r.startsWith('slow')) ? ' Time yourself against the ideal pace.' : '';
  return `Revise ${t.topic}${focus}, then do ${practice} topic questions.${speed}`;
}

export function buildImprovementReport(
  score: AttemptScore,
  marking: Marking,
  previous?: { percentage: number; topicAccuracy: Record<string, number> },
): ImprovementReport {
  const maxLost = Math.max(0, ...score.topics.map((t) => t.marksLost));

  const weakAreas: WeakArea[] = score.topics
    .map((t) => {
      const { weakness, overtimeRatio } = topicWeakness(t, maxLost);
      const reasons: string[] = [];
      if (t.negativeMarks > 0) reasons.push(`negative marking cost ${round(t.negativeMarks)} marks`);
      if (t.attempted > 0 && t.accuracy < 0.6) reasons.push(`low accuracy (${Math.round(t.accuracy * 100)}%)`);
      if (t.unattempted > 0) reasons.push(`${t.unattempted} left unattempted`);
      if (overtimeRatio > 0.15) reasons.push(`slow: ${formatSeconds(t.timeSpent / Math.max(1, t.total))} per question vs ideal ${formatSeconds(t.idealTime / Math.max(1, t.total))}`);
      const subs = weakSubtopics(t, score.questions);
      return {
        section: t.section,
        topic: t.topic,
        weakness,
        total: t.total,
        correct: t.correct,
        wrong: t.wrong,
        unattempted: t.unattempted,
        accuracy: t.accuracy,
        marksLost: t.marksLost,
        avgSeconds: Math.round(t.timeSpent / Math.max(1, t.total)),
        idealAvgSeconds: Math.round(t.idealTime / Math.max(1, t.total)),
        reasons,
        action: buildAction(t, subs, reasons),
        weakSubtopics: subs,
      };
    })
    // topics answered perfectly and on pace are not "areas to improve"
    .filter((w) => w.weakness > 0.05)
    .sort((a, b) => b.weakness - a.weakness)
    .slice(0, 5);

  const insights: StrategyInsight[] = [];
  const o = score.overall;

  // Guessing: break-even probability for a blind guess is negative / (correct + negative).
  if (marking.negative > 0) {
    const breakEven = marking.negative / (marking.correct + marking.negative);
    if (o.wrong > 0 && (o.negativeMarks >= 0.05 * o.max || o.accuracy < 0.5)) {
      insights.push({
        kind: 'guessing',
        title: 'Wrong answers are costing marks',
        detail: `You lost ${round(o.negativeMarks)} marks to ${o.wrong} wrong answers, and would have scored ${o.scoreIfWrongSkipped} instead of ${o.score} by leaving them blank. A guess only pays off if you are more than ${Math.round(breakEven * 100)}% sure; eliminate at least one option before guessing.`,
      });
    } else if (o.wrong > 0) {
      insights.push({
        kind: 'guessing',
        title: 'Guessing is under control',
        detail: `Negative marking cost ${round(o.negativeMarks)} marks. Keep guessing only when you can eliminate at least one option (break-even confidence is ${Math.round(breakEven * 100)}%).`,
      });
    }
  } else if (o.unattempted > 0) {
    // No penalty for a wrong answer: a blank can never beat a guess.
    insights.push({
      kind: 'guessing',
      title: 'Never leave a question blank',
      detail: `This exam has no negative marking, and you left ${o.unattempted} question${o.unattempted > 1 ? 's' : ''} unanswered. A guess costs nothing, so mark an answer for every question before time runs out.`,
    });
  }

  const overtime = score.questions
    .filter((q) => q.timeSpent > q.idealSeconds * 1.5)
    .sort((a, b) => b.timeSpent - b.idealSeconds - (a.timeSpent - a.idealSeconds))
    .slice(0, 5)
    .map((q) => ({ id: q.id, topic: q.topic, timeSpent: Math.round(q.timeSpent), idealSeconds: q.idealSeconds }));
  if (overtime.length > 0) {
    insights.push({
      kind: 'time',
      title: 'Some questions ate too much time',
      detail: `${overtime.length} question${overtime.length > 1 ? 's' : ''} took over 1.5x the ideal time. Mark such questions for review and come back after the quick ones.`,
    });
  }

  const sectionOrder = score.sections
    .filter((s) => s.attempted > 0)
    .map((s) => ({ name: s.name, accuracy: s.accuracy }))
    .sort((a, b) => b.accuracy - a.accuracy);
  if (sectionOrder.length > 1) {
    insights.push({
      kind: 'order',
      title: 'Attempt your strongest sections first',
      detail: `Start with ${sectionOrder[0]!.name} (${Math.round(sectionOrder[0]!.accuracy * 100)}% accuracy) to bank marks early, and leave ${sectionOrder[sectionOrder.length - 1]!.name} for last.`,
    });
  }

  if (o.attemptRate < 0.8) {
    insights.push({
      kind: 'coverage',
      title: 'Many questions were not attempted',
      detail: `You attempted ${o.attempted} of ${o.total}. Unattempted questions score ${marking.unattempted}; if time allowed, revisit them and answer the ones where you can eliminate options.`,
    });
  }

  let trend: TrendPoint | undefined;
  if (previous) {
    const improved: string[] = [];
    const declined: string[] = [];
    for (const t of score.topics) {
      const prev = previous.topicAccuracy[`${t.section}::${t.topic}`];
      if (prev === undefined) continue;
      if (t.accuracy - prev >= 0.15) improved.push(t.topic);
      else if (prev - t.accuracy >= 0.15) declined.push(t.topic);
    }
    trend = {
      previousPercentage: previous.percentage,
      deltaPercentage: round(o.percentage - previous.percentage, 2),
      improved,
      declined,
    };
    insights.push({
      kind: 'trend',
      title: trend.deltaPercentage >= 0 ? 'Up from your last attempt' : 'Down from your last attempt',
      detail: `${trend.deltaPercentage >= 0 ? '+' : ''}${trend.deltaPercentage} percentage points versus last time.${improved.length ? ` Improved: ${improved.join(', ')}.` : ''}${declined.length ? ` Slipped: ${declined.join(', ')}.` : ''}`,
    });
  }

  return { weakAreas, insights, sectionOrder, overtime, plan: buildPlan(weakAreas), trend };
}

export function buildPlan(weak: WeakArea[]): PlanDay[] {
  const topics = weak.map((w) => w.topic);
  const pick = (i: number) => topics[i] ?? topics[topics.length - 1] ?? 'your weakest section';
  return [
    { day: 1, focus: pick(0), tasks: [`Re-read the concept notes and formulas for ${pick(0)}`, 'Redo every question you got wrong in this test, using the faster method shown'] },
    { day: 2, focus: pick(0), tasks: [`Timed practice: 20 ${pick(0)} questions at the ideal pace`, 'Write down the traps that fooled you'] },
    { day: 3, focus: pick(1), tasks: [`Revise ${pick(1)}`, `Practice 15 ${pick(1)} questions, marking uncertain ones for review`] },
    { day: 4, focus: pick(2), tasks: [`Revise ${pick(2)}`, `Practice 15 ${pick(2)} questions`] },
    { day: 5, focus: 'Speed and elimination', tasks: ['Redo the slowest questions from this test against the clock', 'Practise eliminating two options before calculating'] },
    { day: 6, focus: 'Mixed practice', tasks: ['A 30-question mixed set across all sections', 'Review every wrong answer and its shortcut'] },
    { day: 7, focus: 'Retake', tasks: ['Retake a full mock under exam conditions', 'Compare the section-wise marks with this attempt'] },
  ];
}
