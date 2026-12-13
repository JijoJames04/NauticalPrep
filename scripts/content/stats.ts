import { loadContent } from './lib/load';
import { validate } from './lib/validate';

const loaded = loadContent();
const { resolved } = validate(loaded);
const used = new Map<string, string[]>();
for (const r of resolved.values()) for (const s of r.sections) for (const id of s.ids) used.set(id, [...(used.get(id) ?? []), r.manifest.id]);

const rows = new Map<string, { n: number; easy: number; medium: number; hard: number; noShortcut: number; unused: number }>();
for (const q of loaded.questions.values()) {
  const k = `${q.section} > ${q.topic}`;
  const r = rows.get(k) ?? { n: 0, easy: 0, medium: 0, hard: 0, noShortcut: 0, unused: 0 };
  r.n++; r[q.difficulty]++;
  if (!q.shortcut) r.noShortcut++;
  if (!used.has(q.id)) r.unused++;
  rows.set(k, r);
}
console.log('topic'.padEnd(44), 'n  easy med hard noShortcut unused');
for (const [k, r] of [...rows].sort()) console.log(k.padEnd(44), String(r.n).padEnd(3), String(r.easy).padEnd(4), String(r.medium).padEnd(3), String(r.hard).padEnd(4), String(r.noShortcut).padEnd(10), r.unused);
console.log(`\n${loaded.questions.size} questions, ${loaded.sets.length} sets`);
