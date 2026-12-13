import type { Question, SetManifest } from '../../../src/shared/types/schemas';
import type { Issue } from './parse';

/** Deterministic PRNG so blueprint selection is reproducible. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle<T>(items: T[], rand: () => number): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

export interface ResolvedSet {
  manifest: SetManifest & { file: string };
  sections: { name: string; ids: string[] }[];
}

/**
 * Resolve every manifest to explicit question ids. Blueprint sections pick from the bank with a seeded shuffle,
 * so the same manifest always yields the same mock. `excludeUsedInMocks` refers to earlier-resolved sets.
 */
export function resolveSets(
  manifests: (SetManifest & { file: string })[],
  bank: Map<string, Question & { file: string; line: number }>,
): { resolved: Map<string, ResolvedSet>; issues: Issue[] } {
  const resolved = new Map<string, ResolvedSet>();
  const issues: Issue[] = [];

  for (const manifest of manifests) {
    const err = (message: string) => issues.push({ level: 'error', file: manifest.file, line: 1, message: `${manifest.id}: ${message}` });
    const sections: ResolvedSet['sections'] = [];
    const usedInThisSet = new Set<string>();

    for (const sec of manifest.sections) {
      if (sec.questions) {
        sections.push({ name: sec.name, ids: [...sec.questions] });
        sec.questions.forEach((id) => usedInThisSet.add(id));
        continue;
      }
      const bp = sec.blueprint!;
      const excluded = new Set<string>(usedInThisSet);
      for (const other of bp.excludeUsedInMocks) {
        const r = resolved.get(other);
        if (!r) err(`blueprint excludes unknown or later set "${other}"`);
        else r.sections.forEach((s) => s.ids.forEach((id) => excluded.add(id)));
      }
      const pool = [...bank.values()]
        .filter((q) => q.section === sec.name && !q.retired && !excluded.has(q.id))
        .sort((a, b) => a.id.localeCompare(b.id));
      const rand = mulberry32(bp.seed);
      const picked: Question[] = [];
      const take = (cands: Question[], n: number) => {
        for (const q of shuffle(cands, rand).slice(0, n)) picked.push(q);
      };

      for (const [topic, n] of Object.entries(bp.byTopic ?? {})) {
        const cands = pool.filter((q) => q.topic === topic);
        if (cands.length < n) err(`section ${sec.name}: needs ${n} ${topic} questions but only ${cands.length} available`);
        take(cands, n);
      }
      const remaining = () => pool.filter((q) => !picked.includes(q));
      if (bp.byDifficulty) {
        for (const [d, n] of Object.entries(bp.byDifficulty)) {
          const have = picked.filter((q) => q.difficulty === d).length;
          const need = Math.min(n - have, bp.total - picked.length);
          if (need > 0) take(remaining().filter((q) => q.difficulty === d), need);
        }
      }
      if (picked.length < bp.total) take(remaining(), bp.total - picked.length);
      if (picked.length < bp.total) err(`section ${sec.name}: blueprint wants ${bp.total} questions, bank only has ${picked.length}`);
      const ids = picked.slice(0, bp.total).map((q) => q.id).sort();
      sections.push({ name: sec.name, ids });
      ids.forEach((id) => usedInThisSet.add(id));
    }
    resolved.set(manifest.id, { manifest, sections });
  }
  return { resolved, issues };
}
