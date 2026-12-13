import { buildImprovementReport } from '@features/analysis/analysis';
import type { AttemptScore } from '@features/scoring/scoring';
import type { Marking, PublicSet, Solution } from '@shared/types/schemas';
import { previousFor, saveResult } from '@features/history/history';
import { saveAttempt, type AttemptRecord } from '@features/exam-runner/attempt';
import type { StoredResult } from './types';

export class SubmitError extends Error {
  constructor(message: string, readonly retryable: boolean) {
    super(message);
  }
}

interface SubmitResponse {
  score: AttemptScore;
  solutions: Record<string, Solution>;
  marking: Marking;
}

/** Send responses to the Worker for scoring (answers never reach the browser before this), then build and store the result. */
export async function submitAttempt(attempt: AttemptRecord, set: PublicSet): Promise<StoredResult> {
  const responses = Object.fromEntries(
    set.questions.map((q) => {
      const r = attempt.responses[q.id];
      return [q.id, { selected: r?.selected ?? null, timeSpent: Math.round(r?.timeSpent ?? 0), marked: Boolean(r?.marked) }];
    }),
  );
  let res: Response;
  try {
    res = await fetch('/api/submit', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ setId: set.id, contentHash: set.contentHash, responses }),
    });
  } catch {
    throw new SubmitError('Could not reach the server. Your answers are saved on this device; check your connection and try again.', true);
  }
  if (res.status === 409) throw new SubmitError('This test was updated after you started it. Please start it again.', false);
  if (!res.ok) throw new SubmitError('The server could not score this attempt. Your answers are still saved; try again in a moment.', true);
  const body = (await res.json()) as SubmitResponse;

  const now = Date.now();
  const prev = previousFor(set.id, now);
  const report = buildImprovementReport(body.score, body.marking, prev ? { percentage: prev.percentage, topicAccuracy: prev.topicAccuracy } : undefined);
  const result: StoredResult = {
    id: attempt.id,
    setId: set.id,
    title: set.title,
    examName: set.examName,
    company: set.company,
    year: set.year,
    contentHash: set.contentHash,
    startedAt: attempt.startedAt,
    submittedAt: now,
    timeLimitSeconds: set.durationMinutes * 60,
    marking: body.marking,
    patternVerifiedOn: set.patternVerifiedOn,
    sections: set.sections,
    questions: set.questions,
    responses: Object.fromEntries(set.questions.map((q) => [q.id, { selected: attempt.responses[q.id]?.selected ?? null, timeSpent: Math.round(attempt.responses[q.id]?.timeSpent ?? 0), marked: Boolean(attempt.responses[q.id]?.marked), visited: Boolean(attempt.responses[q.id]?.visited) }])),
    score: body.score,
    solutions: body.solutions,
    report,
  };
  saveResult(result);
  saveAttempt({ ...attempt, status: 'submitted' });
  return result;
}
