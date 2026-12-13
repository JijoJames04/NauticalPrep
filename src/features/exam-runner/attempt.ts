import { keys, load, remove, save } from '@shared/lib/storage';
import type { StoredResponse } from '@features/results/types';

export interface AttemptRecord {
  id: string;
  setId: string;
  setFile: string;
  contentHash: string;
  startedAt: number;
  /** epoch ms when the clock runs out */
  endsAt: number;
  currentIndex: number;
  responses: Record<string, StoredResponse>;
  status: 'in-progress' | 'submitted';
}

const key = (id: string) => `attempt.${id}`;

export function newId(): string {
  return typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `a${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

export function createAttempt(set: { id: string; file: string; contentHash: string; durationMinutes: number }): AttemptRecord {
  const now = Date.now();
  const rec: AttemptRecord = {
    id: newId(),
    setId: set.id,
    setFile: set.file,
    contentHash: set.contentHash,
    startedAt: now,
    endsAt: now + set.durationMinutes * 60_000,
    currentIndex: 0,
    responses: {},
    status: 'in-progress',
  };
  save(key(rec.id), rec);
  return rec;
}

export const loadAttempt = (id: string) => load<AttemptRecord>(key(id));
export const saveAttempt = (rec: AttemptRecord) => save(key(rec.id), rec);
export const deleteAttempt = (id: string) => remove(key(id));

export function listAttempts(): AttemptRecord[] {
  return keys('attempt.')
    .map((k) => load<AttemptRecord>(k))
    .filter((a): a is AttemptRecord => Boolean(a));
}

/** Most recent unfinished attempt for a set whose clock has not run out. */
export function findInProgress(setId: string, contentHash?: string): AttemptRecord | null {
  const now = Date.now();
  return (
    listAttempts()
      .filter((a) => a.setId === setId && a.status === 'in-progress' && a.endsAt > now && (!contentHash || a.contentHash === contentHash))
      .sort((a, b) => b.startedAt - a.startedAt)[0] ?? null
  );
}
