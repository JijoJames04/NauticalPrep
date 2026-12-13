import { describe, expect, test } from 'bun:test';
import { round, scoreAttempt, type ScoredQuestion } from '../src/features/scoring/scoring';

const marking = { correct: 1, negative: 0.25, unattempted: 0 };
const mk = (n: number, section = 'Physics', topic = 'Mechanics'): ScoredQuestion[] =>
  Array.from({ length: n }, (_, i) => ({ id: `${section}-${i}`, section, topic, subtopic: 'x', difficulty: 'easy' as const, idealSeconds: 60 }));
const keyFor = (qs: ScoredQuestion[]) => Object.fromEntries(qs.map((q) => [q.id, 0]));

describe('scoreAttempt', () => {
  test('+1 / -0.25 / 0 on a 10 question fixture', () => {
    const qs = mk(10);
    const responses: Record<string, { selected: number | null; timeSpent: number }> = {};
    qs.forEach((q, i) => {
      responses[q.id] = { selected: i < 6 ? 0 : i < 8 ? 1 : null, timeSpent: 30 };
    });
    const r = scoreAttempt({ questions: qs, key: keyFor(qs), responses, marking });
    expect(r.overall.correct).toBe(6);
    expect(r.overall.wrong).toBe(2);
    expect(r.overall.unattempted).toBe(2);
    expect(r.overall.score).toBe(5.5);
    expect(r.overall.max).toBe(10);
    expect(r.overall.percentage).toBe(55);
    expect(r.overall.negativeMarks).toBe(0.5);
    expect(r.overall.scoreIfWrongSkipped).toBe(6);
    expect(r.overall.accuracy).toBe(0.75);
    expect(r.overall.attemptRate).toBe(0.8);
    expect(r.overall.timeSpent).toBe(300);
  });

  test('all unattempted scores the unattempted marks (0)', () => {
    const qs = mk(5);
    const r = scoreAttempt({ questions: qs, key: keyFor(qs), responses: {}, marking });
    expect(r.overall.score).toBe(0);
    expect(r.overall.accuracy).toBe(0);
    expect(r.overall.attempted).toBe(0);
  });

  test('all wrong goes negative', () => {
    const qs = mk(8);
    const responses = Object.fromEntries(qs.map((q) => [q.id, { selected: 3, timeSpent: 1 }]));
    expect(scoreAttempt({ questions: qs, key: keyFor(qs), responses, marking }).overall.score).toBe(-2);
  });

  test('all correct scores the maximum on a different basis (+4 / -1)', () => {
    const qs = mk(5);
    const responses = Object.fromEntries(qs.map((q) => [q.id, { selected: 0, timeSpent: 1 }]));
    const r = scoreAttempt({ questions: qs, key: keyFor(qs), responses, marking: { correct: 4, negative: 1, unattempted: 0 } });
    expect(r.overall.score).toBe(20);
    expect(r.overall.max).toBe(20);
  });

  test('no floating point drift with awkward decimals', () => {
    const qs = mk(30);
    const responses = Object.fromEntries(qs.map((q) => [q.id, { selected: 1, timeSpent: 1 }]));
    const r = scoreAttempt({ questions: qs, key: keyFor(qs), responses, marking: { correct: 1, negative: 0.1, unattempted: 0 } });
    expect(r.overall.score).toBe(-3);
    expect(round(0.1 + 0.2)).toBe(0.3);
  });

  test('section scores add up to the overall score and keep exam order', () => {
    const qs = [...mk(4, 'English', 'Grammar'), ...mk(6, 'Physics', 'Mechanics')];
    const responses: Record<string, { selected: number | null; timeSpent: number }> = {};
    qs.forEach((q, i) => (responses[q.id] = { selected: i % 3 === 0 ? 0 : i % 3 === 1 ? 2 : null, timeSpent: 10 }));
    const r = scoreAttempt({ questions: qs, key: keyFor(qs), responses, marking, sectionOrder: ['English', 'Physics'] });
    expect(r.sections.map((s) => s.name)).toEqual(['English', 'Physics']);
    expect(round(r.sections.reduce((n, s) => n + s.score, 0))).toBe(r.overall.score);
    expect(r.sections.reduce((n, s) => n + s.total, 0)).toBe(10);
    expect(round(r.topics.reduce((n, t) => n + t.score, 0))).toBe(r.overall.score);
  });

  test('throws when a question has no answer key', () => {
    expect(() => scoreAttempt({ questions: mk(1), key: {}, responses: {}, marking })).toThrow(/No answer key/);
  });
});
