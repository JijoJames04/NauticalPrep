import { describe, expect, test } from 'bun:test';
import { buildImprovementReport, topicWeakness, WEIGHTS } from '../src/features/analysis/analysis';
import { scoreAttempt, type ScoredQuestion } from '../src/features/scoring/scoring';

const marking = { correct: 1, negative: 0.25, unattempted: 0 };
const q = (id: string, section: string, topic: string, sub = 's'): ScoredQuestion => ({ id, section, topic, subtopic: sub, difficulty: 'medium', idealSeconds: 60 });

const questions = [
  q('a1', 'Physics', 'Mechanics', 'Kinematics'), q('a2', 'Physics', 'Mechanics', 'Kinematics'), q('a3', 'Physics', 'Mechanics', 'Laws'), q('a4', 'Physics', 'Mechanics', 'Laws'),
  q('b1', 'Physics', 'Optics'), q('b2', 'Physics', 'Optics'),
  q('c1', 'Maths', 'Algebra'), q('c2', 'Maths', 'Algebra'),
];
const key = Object.fromEntries(questions.map((x) => [x.id, 0]));

describe('improvement report', () => {
  const responses = {
    a1: { selected: 1, timeSpent: 200 }, a2: { selected: 2, timeSpent: 180 }, a3: { selected: 0, timeSpent: 50 }, a4: { selected: null, timeSpent: 10 },
    b1: { selected: 0, timeSpent: 40 }, b2: { selected: 0, timeSpent: 40 },
    c1: { selected: 0, timeSpent: 30 }, c2: { selected: 0, timeSpent: 30 },
  };
  const score = scoreAttempt({ questions, key, responses, marking });
  const report = buildImprovementReport(score, marking);

  test('ranks the worst topic first and leaves perfect fast topics out', () => {
    expect(report.weakAreas[0]!.topic).toBe('Mechanics');
    expect(report.weakAreas.map((w) => w.topic)).not.toContain('Algebra');
    expect(report.weakAreas.map((w) => w.topic)).not.toContain('Optics');
  });

  test('explains why, names weak subtopics and gives an action', () => {
    const w = report.weakAreas[0]!;
    expect(w.reasons.join(' ')).toContain('negative marking cost 0.5 marks');
    expect(w.reasons.join(' ')).toContain('slow');
    expect(w.weakSubtopics[0]).toBe('Kinematics');
    expect(w.action).toMatch(/^Revise Mechanics \(focus on Kinematics/);
  });

  test('weakness uses the documented weights', () => {
    const t = score.topics.find((x) => x.topic === 'Mechanics')!;
    const { weakness } = topicWeakness(t, t.marksLost);
    const expected = WEIGHTS.marksLost * 1 + WEIGHTS.inaccuracy * (1 - t.accuracy) + WEIGHTS.overtime * Math.min(1, t.timeSpent / t.idealTime - 1);
    expect(weakness).toBeCloseTo(Math.min(1, expected), 3);
  });

  test('flags guessing and reports break-even confidence of 20%', () => {
    const g = report.insights.find((i) => i.kind === 'guessing');
    expect(g?.detail).toContain('20%');
  });

  test('always produces a 7 day plan and lists overtime questions', () => {
    expect(report.plan).toHaveLength(7);
    expect(report.overtime.map((o) => o.id)).toContain('a1');
  });

  test('trend compares with the previous attempt', () => {
    const r = buildImprovementReport(score, marking, { percentage: 20, topicAccuracy: { 'Physics::Optics': 0.2 } });
    expect(r.trend?.deltaPercentage).toBe(+(score.overall.percentage - 20).toFixed(2));
    expect(r.trend?.improved).toContain('Optics');
  });
});

describe('exams without negative marking', () => {
  const noPenalty = { correct: 1, negative: 0, unattempted: 0 };
  const responses = {
    a1: { selected: 1, timeSpent: 20 }, a2: { selected: null, timeSpent: 5 }, a3: { selected: 0, timeSpent: 20 }, a4: { selected: 0, timeSpent: 20 },
    b1: { selected: 0, timeSpent: 20 }, b2: { selected: 0, timeSpent: 20 }, c1: { selected: 0, timeSpent: 20 }, c2: { selected: 0, timeSpent: 20 },
  };
  const score = scoreAttempt({ questions, key, responses, marking: noPenalty });
  const report = buildImprovementReport(score, noPenalty);

  test('a wrong answer costs nothing', () => {
    expect(score.overall.negativeMarks).toBe(0);
    expect(score.overall.score).toBe(6);
  });

  test('tells the student never to leave a blank, and does not quote a break-even', () => {
    const guess = report.insights.find((i) => i.kind === 'guessing');
    expect(guess?.title).toBe('Never leave a question blank');
    expect(guess?.detail).toContain('no negative marking');
    expect(guess?.detail).not.toContain('break-even');
  });
});
