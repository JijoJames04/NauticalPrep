import { keys, load, remove, save } from '@shared/lib/storage';
import type { HistoryEntry, StoredResult } from '@features/results/types';

const INDEX = 'history';
const resultKey = (id: string) => `result.${id}`;

export const listHistory = (): HistoryEntry[] => (load<HistoryEntry[]>(INDEX) ?? []).sort((a, b) => b.submittedAt - a.submittedAt);
export const loadResult = (id: string) => load<StoredResult>(resultKey(id));

export function toEntry(r: StoredResult): HistoryEntry {
  return {
    id: r.id,
    setId: r.setId,
    title: r.title,
    examName: r.examName,
    company: r.company,
    year: r.year,
    submittedAt: r.submittedAt,
    score: r.score.overall.score,
    max: r.score.overall.max,
    percentage: r.score.overall.percentage,
    timeSpent: r.score.overall.timeSpent,
    sections: r.score.sections.map((s) => ({ name: s.name, score: s.score, max: s.max })),
    topicAccuracy: Object.fromEntries(r.score.topics.map((t) => [`${t.section}::${t.topic}`, t.accuracy])),
  };
}

/** Save a full result and its history entry. If storage is full, drop the oldest full results (history entries stay). */
export function saveResult(r: StoredResult): void {
  const entry = toEntry(r);
  const index = listHistory().filter((e) => e.id !== r.id);
  save(INDEX, [entry, ...index]);
  let ok = save(resultKey(r.id), r);
  if (!ok) {
    const oldest = keys('result.')
      .map((k) => ({ k, t: load<StoredResult>(k)?.submittedAt ?? 0 }))
      .filter((x) => x.k !== resultKey(r.id))
      .sort((a, b) => a.t - b.t);
    for (const o of oldest) {
      remove(o.k);
      ok = save(resultKey(r.id), r);
      if (ok) break;
    }
  }
}

/** The most recent earlier attempt of the same set, for the trend comparison. */
export function previousFor(setId: string, before: number): HistoryEntry | null {
  return listHistory().find((e) => e.setId === setId && e.submittedAt < before) ?? null;
}
