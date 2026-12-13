import { parse as parseYaml } from 'yaml';
import { InterviewSchema, type Interview } from '../../../src/shared/types/schemas';
import type { Issue } from './parse';

/**
 * Interview bank format (content/interview/*.md). One file holds many items, each a `---` front-matter block plus:
 *   **Q.** the question
 *   **Answer:** a model answer (paragraphs; "- " bullets allowed; $math$ allowed)
 *   **Key points:** "- " bullets an examiner listens for
 *   **Follow-ups:** "- " bullets of likely next questions
 *   **Tip:** one line of delivery advice
 */
const LABEL = /^\*\*(Q\.|Answer:|Key points:|Follow-ups:|Tip:)\*\*\s*(.*)$/;

const bullets = (lines: string[]) =>
  lines
    .map((l) => /^\s*[-*]\s+(.*)$/.exec(l)?.[1]?.trim())
    .filter((x): x is string => Boolean(x));

export function parseInterviewFile(src: string, file: string): { items: (Interview & { file: string; line: number })[]; issues: Issue[] } {
  const issues: Issue[] = [];
  const items: (Interview & { file: string; line: number })[] = [];
  const lines = src.replace(/\r\n/g, '\n').split('\n');
  const fences: number[] = [];
  lines.forEach((l, i) => {
    if (l.trim() === '---') fences.push(i);
  });
  if (fences.length === 0) return { items, issues };
  if (fences.length % 2 !== 0) {
    issues.push({ level: 'error', file, line: fences[fences.length - 1]! + 1, message: 'Unbalanced `---` front-matter fences' });
    return { items, issues };
  }
  for (let k = 0; k < fences.length; k += 2) {
    const a = fences[k]!;
    const b = fences[k + 1]!;
    const end = k + 2 < fences.length ? fences[k + 2]! : lines.length;
    const line = a + 1;
    let front: Record<string, unknown> = {};
    try {
      const p = parseYaml(lines.slice(a + 1, b).join('\n'));
      if (p && typeof p === 'object') front = p as Record<string, unknown>;
    } catch (e) {
      issues.push({ level: 'error', file, line, message: `Front-matter is not valid YAML: ${(e as Error).message}` });
      continue;
    }
    const id = typeof front.id === 'string' ? front.id : undefined;
    const segs: { label: string; first: string; rest: string[] }[] = [];
    for (const l of lines.slice(b + 1, end)) {
      const m = LABEL.exec(l.trim());
      if (m) segs.push({ label: m[1]!, first: m[2]!, rest: [] });
      else if (segs.length > 0) segs[segs.length - 1]!.rest.push(l);
    }
    const seg = (label: string) => segs.find((s) => s.label === label);
    const block = (label: string) => {
      const s = seg(label);
      return s ? [s.first, ...s.rest] : [];
    };
    const text = (label: string) =>
      block(label)
        .map((l) => l.replace(/\s+$/, ''))
        .join('\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
    const candidate = {
      ...front,
      question: text('Q.'),
      answer: text('Answer:'),
      keyPoints: bullets(block('Key points:')),
      followUps: bullets(block('Follow-ups:')),
      tip: text('Tip:') || undefined,
    };
    const r = InterviewSchema.safeParse(candidate);
    if (!r.success) {
      for (const i of r.error.issues) issues.push({ level: 'error', file, line, id, message: `${i.path.map(String).join('.') || '(root)'}: ${i.message}` });
      continue;
    }
    items.push({ ...r.data, file, line });
  }
  return { items, issues };
}
