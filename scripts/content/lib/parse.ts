import { parse as parseYaml } from 'yaml';

/**
 * Parser for the question Markdown format (see content/templates/question.md).
 * One file holds many questions. Each question is a `---` front-matter block followed by a body.
 * Constraint: a bare `---` line may only be used as a front-matter fence.
 */

export interface Issue {
  level: 'error' | 'warn';
  file: string;
  line: number;
  id?: string;
  message: string;
}

export interface RawStep {
  title: string;
  explain: string;
  math?: string;
}

export interface RawQuestion {
  file: string;
  line: number;
  front: Record<string, unknown>;
  text: string;
  options: string[];
  answerLetter: string;
  steps: RawStep[];
  shortcut?: { explain: string; math?: string; timeSavedSeconds?: number };
  mistake?: string;
}

const LABEL = /^\*\*(Q\.|Answer:|Solution:|Shortcut:|Mistake:)\*\*\s*(.*)$/;
const OPTION = /^-\s*([A-D])\)\s*(.*)$/;

/** Pull `$$...$$` display blocks out of lines. Returns remaining plain lines and the math blocks. */
export function extractDisplayMath(lines: string[]): { plain: string[]; math: string[] } {
  const plain: string[] = [];
  const math: string[] = [];
  let inBlock = false;
  let buf: string[] = [];
  for (const raw of lines) {
    const line = raw.trim();
    if (!inBlock) {
      const one = /^\$\$(.+)\$\$$/.exec(line);
      if (one) {
        math.push(one[1]!.trim());
        continue;
      }
      if (line === '$$') {
        inBlock = true;
        buf = [];
        continue;
      }
      plain.push(raw);
    } else if (line === '$$') {
      inBlock = false;
      math.push(buf.join('\n').trim());
    } else {
      buf.push(raw);
    }
  }
  if (inBlock) math.push(buf.join('\n').trim());
  return { plain, math };
}

function splitTitle(content: string): { title: string; explain: string } {
  let inMath = false;
  let inDisplay = false;
  for (let i = 0; i < content.length - 1 && i < 60; i++) {
    const ch = content[i]!;
    if (ch === '\\' && content[i + 1] === '$') {
      i++;
      continue;
    }
    if (ch === '$') {
      if (!inMath && content[i + 1] === '$') {
        inDisplay = !inDisplay;
        i++;
        continue;
      }
      if (!inDisplay) inMath = !inMath;
      continue;
    }
    if (!inMath && !inDisplay && ch === ':' && content[i + 1] === ' ' && i > 0) {
      return { title: content.slice(0, i).trim(), explain: content.slice(i + 2).trim() };
    }
  }
  const end = content.endsWith(':') ? content.slice(0, -1) : content;
  return { title: end.trim(), explain: '' };
}

export function parseQuestionFile(src: string, file: string): { questions: RawQuestion[]; issues: Issue[] } {
  const issues: Issue[] = [];
  const questions: RawQuestion[] = [];
  const lines = src.replace(/\r\n/g, '\n').split('\n');
  const fences: number[] = [];
  lines.forEach((l, i) => {
    if (l.trim() === '---') fences.push(i);
  });

  if (fences.length === 0) return { questions, issues };
  if (fences.length % 2 !== 0) {
    issues.push({ level: 'error', file, line: fences[fences.length - 1]! + 1, message: 'Unbalanced `---` front-matter fences' });
    return { questions, issues };
  }

  for (let k = 0; k < fences.length; k += 2) {
    const fmStart = fences[k]!;
    const fmEnd = fences[k + 1]!;
    const bodyEnd = k + 2 < fences.length ? fences[k + 2]! : lines.length;
    const lineNo = fmStart + 1;

    let front: Record<string, unknown> = {};
    try {
      const parsed = parseYaml(lines.slice(fmStart + 1, fmEnd).join('\n'));
      if (parsed && typeof parsed === 'object') front = parsed as Record<string, unknown>;
    } catch (e) {
      issues.push({ level: 'error', file, line: lineNo, message: `Front-matter is not valid YAML: ${(e as Error).message}` });
      continue;
    }
    const id = typeof front.id === 'string' ? front.id : undefined;
    const err = (message: string, line = lineNo) => issues.push({ level: 'error', file, line, id, message });

    // Collect labelled segments of the body.
    const body = lines.slice(fmEnd + 1, bodyEnd);
    const segs: { label: string; first: string; rest: string[]; line: number }[] = [];
    body.forEach((l, i) => {
      const m = LABEL.exec(l.trim());
      if (m) segs.push({ label: m[1]!, first: m[2]!, rest: [], line: fmEnd + 2 + i });
      else if (segs.length > 0) segs[segs.length - 1]!.rest.push(l);
    });
    const seg = (label: string) => segs.find((s) => s.label === label);

    const q = seg('Q.');
    if (!q) {
      err('Missing **Q.** block');
      continue;
    }

    // Question text and options
    const qLines = [q.first, ...q.rest];
    const textLines: string[] = [];
    const options: string[] = [];
    const letters: string[] = [];
    for (const l of qLines) {
      const om = OPTION.exec(l.trim());
      if (om) {
        letters.push(om[1]!);
        options.push(om[2]!.trim());
      } else if (options.length === 0) {
        textLines.push(l);
      } else if (l.trim() !== '') {
        // continuation of the previous option
        options[options.length - 1] += ` ${l.trim()}`;
      }
    }
    if (letters.join('') !== 'ABCD') err(`Options must be A, B, C, D in order (found ${letters.join(',') || 'none'})`, q.line);
    const text = textLines.join('\n').trim();

    // Answer
    const a = seg('Answer:');
    const answerLetter = (a?.first ?? '').trim().replace(/[^A-D]/g, '');
    if (!a || answerLetter.length !== 1) err('**Answer:** must be a single letter A-D', a?.line ?? lineNo);

    // Solution steps
    const steps: RawStep[] = [];
    const sol = seg('Solution:');
    if (!sol) err('Missing **Solution:** block');
    else {
      const solLines = [sol.first, ...sol.rest].filter((_, i) => i > 0 || sol.first !== '');
      let cur: { content: string[]; raw: string[] } | null = null;
      const groups: { content: string[]; raw: string[] }[] = [];
      for (const l of solLines) {
        const sm = /^\s*\d+\.\s+(.*)$/.exec(l);
        if (sm) {
          cur = { content: [sm[1]!], raw: [] };
          groups.push(cur);
        } else if (cur) cur.raw.push(l);
      }
      for (const g of groups) {
        const { plain, math } = extractDisplayMath([...g.content.slice(1), ...g.raw]);
        const first = g.content[0]!;
        const one = /^(.*?)\$\$(.+)\$\$\s*$/.exec(first);
        const head = one ? one[1]!.trim() : first;
        const mathBlocks = one ? [one[2]!.trim(), ...math] : math;
        const { title, explain } = splitTitle(head);
        const extra = plain.map((p) => p.trim()).filter(Boolean).join(' ');
        const step: RawStep = { title, explain: [explain, extra].filter(Boolean).join(' ').trim() };
        if (mathBlocks.length > 0) step.math = mathBlocks.join('\n');
        steps.push(step);
      }
    }

    // Shortcut
    let shortcut: RawQuestion['shortcut'];
    const sc = seg('Shortcut:');
    if (sc) {
      const { plain, math } = extractDisplayMath([sc.first, ...sc.rest]);
      let explain = plain.map((p) => p.trim()).filter(Boolean).join(' ');
      const ts = /time saved:\s*(\d+)\s*s/i.exec(explain);
      if (ts) explain = explain.replace(ts[0], '').trim();
      shortcut = { explain };
      if (math.length > 0) shortcut.math = math.join('\n');
      if (ts) shortcut.timeSavedSeconds = Number(ts[1]);
    }

    const mk = seg('Mistake:');
    const mistake = mk ? [mk.first, ...mk.rest].map((p) => p.trim()).filter(Boolean).join(' ') : undefined;

    questions.push({ file, line: lineNo, front, text, options, answerLetter, steps, shortcut, mistake });
  }
  return { questions, issues };
}
