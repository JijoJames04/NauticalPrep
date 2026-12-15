import katex from 'katex';
import 'katex/contrib/mhchem';
import { KATEX_MACROS, splitMath } from '../../../src/features/math/macros';
import type { Question } from '../../../src/shared/types/schemas';
import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { legsOf } from '../../../src/features/navigation/geo';
import { ROOT, type Loaded } from './load';
import type { Issue } from './parse';
import { resolveSets, type ResolvedSet } from './resolve';

export interface ValidateOptions {
  /** CI mode: unreviewed questions in published sets are errors, not warnings. */
  strict?: boolean;
  today?: string;
}

const MONTH_MS = 30 * 24 * 3600 * 1000;

const mathCache = new Map<string, string | null>();

function checkMath(src: string, display: boolean): string | null {
  const key = `${display ? '1' : '0'}:${src}`;
  const cached = mathCache.get(key);
  if (cached !== undefined) return cached;
  let err: string | null = null;
  try {
    katex.renderToString(src, { displayMode: display, throwOnError: true, strict: 'error', macros: { ...KATEX_MACROS }, trust: false });
  } catch (e) {
    err = (e as Error).message.replace(/^KaTeX parse error: /, '');
  }
  mathCache.set(key, err);
  return err;
}

const PLAIN_TEX_CMD = /\\(?:ce|frac|dfrac|tfrac|cfrac|sqrt|times|div|pm|mp|cdot|circ|degree|theta|alpha|beta|gamma|delta|Delta|lambda|mu|sigma|omega|Omega|pi|infty|leq|le|geq|ge|neq|ne|approx|equiv|to|rightarrow|Rightarrow|leftarrow|leftrightarrow|mathrm|mathbf|mathbb|text|textbf|sin|cos|tan|cot|sec|csc|log|ln|lim|int|sum|prod|binom|left|right|vec|vect|bar|hat|dd|abs)\b/;

function hasUnclosedMath(input: string): boolean {
  let i = 0;
  while (i < input.length) {
    if (input[i] === '\\' && input[i + 1] === '$') {
      i += 2;
      continue;
    }
    if (input[i] === '$') {
      const disp = input[i + 1] === '$';
      const open = disp ? 2 : 1;
      const close = input.indexOf(disp ? '$$' : '$', i + open);
      if (close === -1) return true;
      i = close + open;
      continue;
    }
    i++;
  }
  return false;
}

/** Math + typography lint for one authored string. `isMathOnly` marks fields that are display math without delimiters. */
export function lintText(text: string, label: string, isMathOnly = false): { level: 'error' | 'warn'; message: string }[] {
  const out: { level: 'error' | 'warn'; message: string }[] = [];
  if (!isMathOnly && hasUnclosedMath(text)) {
    out.push({ level: 'error', message: `${label}: unclosed $ or $$ math delimiter` });
  }
  const segments = isMathOnly ? [{ type: 'math' as const, value: text, display: true }] : splitMath(text);
  for (const seg of segments) {
    if (seg.type === 'math') {
      const bad = checkMath(seg.value, seg.display);
      if (bad) out.push({ level: 'error', message: `${label}: math does not render (${bad}) in "${seg.value.slice(0, 50)}"` });
      if (/\d\s*\\mathrm\{/.test(seg.value)) out.push({ level: 'error', message: `${label}: put a thin space (\\,) between the number and its unit in "${seg.value.slice(0, 50)}"` });
      if (/\d\s*[x*]\s*\d/.test(seg.value.replace(/\\[a-zA-Z]+/g, ''))) out.push({ level: 'warn', message: `${label}: use \\times for multiplication in "${seg.value.slice(0, 50)}"` });
    } else {
      const t = seg.value;
      if (PLAIN_TEX_CMD.test(t)) out.push({ level: 'error', message: `${label}: wrap LaTeX commands inside $...$ so they render` });
      if (/[a-zA-Z0-9\)]\^[-\{\(0-9a-zA-Z]/.test(t)) out.push({ level: 'error', message: `${label}: write exponents inside math ($x^{2}$), not as plain text` });
      if (/\b[a-zA-Z][a-zA-Z0-9]*_\{?[a-zA-Z0-9]+\}?/.test(t)) out.push({ level: 'error', message: `${label}: write subscripts inside math ($K_{b}$), not as plain text` });
      if (/\b(?:sqrt|root)\s*\(/.test(t)) out.push({ level: 'error', message: `${label}: write roots as $\\sqrt{...}$, not sqrt()` });
      if (/\b(?:H2O|H2SO4|CO2|NaCl|NH3|CH4|O2|N2|H2|HCl|NaOH|NH4OH|Na2CO3|NO2|SO2)\b/.test(t)) {
        out.push({ level: 'error', message: `${label}: write chemical formulas as $\\ce{...}$ so subscripts render` });
      }
      if (/\d\s*->\s*\d|\b[A-Za-z]\s->\s[A-Za-z]/.test(t)) out.push({ level: 'warn', message: `${label}: use proper arrows inside math` });
    }
  }
  return out;
}

const normalise = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const tokens = (s: string) => new Set(normalise(s).split(' ').filter((w) => w.length > 2));

function jaccard(a: Set<string>, b: Set<string>): number {
  if (a.size === 0 || b.size === 0) return 0;
  let inter = 0;
  for (const t of a) if (b.has(t)) inter++;
  return inter / (a.size + b.size - inter);
}

export interface ValidationResult {
  issues: Issue[];
  resolved: Map<string, ResolvedSet>;
}

export function validate(loaded: Loaded, opts: ValidateOptions = {}): ValidationResult {
  const issues: Issue[] = [...loaded.issues];
  const today = opts.today ?? new Date().toISOString().slice(0, 10);
  const add = (level: 'error' | 'warn', q: { file: string; line: number; id?: string }, message: string) =>
    issues.push({ level, file: q.file, line: q.line, id: q.id, message });

  // ---- per-question ----
  const seenText = new Map<string, string>();
  const tokenList: { id: string; tok: Set<string> }[] = [];
  for (const q of loaded.questions.values()) {
    const at = { file: q.file, line: q.line, id: q.id };
    const sec = loaded.taxonomy[q.section];
    if (!sec) add('error', at, `section "${q.section}" is not in content/taxonomy.yaml`);
    else if (!sec[q.topic]) add('error', at, `topic "${q.topic}" is not under section ${q.section} in taxonomy.yaml`);
    else if (!sec[q.topic]!.includes(q.subtopic)) add('error', at, `subtopic "${q.subtopic}" is not listed under ${q.section} > ${q.topic}`);

    if (new Set(q.options.map((o) => o.toLowerCase().replace(/\s+/g, ' ').trim())).size !== 4) add('error', at, 'options must be four different answers');

    const check = (text: string | undefined, label: string, mathOnly = false) => {
      if (!text) return;
      for (const i of lintText(text, label, mathOnly)) add(i.level, at, i.message);
    };
    check(q.text, 'question');
    q.options.forEach((o, i) => check(o, `option ${'ABCD'[i]}`));
    q.steps.forEach((s, i) => {
      check(s.title, `step ${i + 1} title`);
      check(s.explain, `step ${i + 1}`);
      check(s.math, `step ${i + 1} math`, true);
    });
    check(q.shortcut?.explain, 'shortcut');
    check(q.shortcut?.math, 'shortcut math', true);
    check(q.mistake, 'mistake');
    check(q.figure?.caption, 'figure caption');
    check(q.solutionFigure?.caption, 'solution figure caption');

    const numerical = q.tags.includes('numerical');
    const minSteps = numerical ? 3 : 2;
    if (q.steps.length < minSteps) add('error', at, `solution has ${q.steps.length} step(s); ${numerical ? 'numerical questions need at least 3' : 'at least 2 are required'}`);
    if (numerical && !q.steps.some((s) => s.math)) add('error', at, 'numerical solution needs display math in at least one step');
    if (!q.shortcut) add('warn', at, 'no **Shortcut:** (faster method) yet');
    if (!q.mistake) add('warn', at, 'no **Mistake:** (common trap) yet');

    for (const [label, fig] of [['figure', q.figure], ['solutionFigure', q.solutionFigure]] as const) {
      if (!fig) continue;
      const file = join(ROOT, 'public', fig.src);
      if (!existsSync(file)) add('error', at, `${label} file public${fig.src} does not exist`);
      else if (statSync(file).size > 400_000) add('warn', at, `${label} ${fig.src} is over 400 KB; compress it`);
    }
    if (q.route) {
      const names = q.route.waypoints.map((w) => w.name);
      if (new Set(names).size !== names.length) add('error', at, 'route waypoint names must be unique');
      for (const leg of legsOf(q.route.waypoints)) {
        if (leg.gcNm < 1) add('error', at, `route leg ${leg.from} to ${leg.to} is shorter than 1 NM`);
        if (leg.gcNm > 12000) add('warn', at, `route leg ${leg.from} to ${leg.to} is ${Math.round(leg.gcNm)} NM; check the coordinates`);
      }
      if (!/\b(route|passage|voyage|sail|steam|track|course)\w*/i.test(q.text)) add('warn', at, 'route given but the question text never mentions a route or passage');
    }

    const rs = q.review.status;
    if (rs === 'needs-human' || rs === 'rejected') add('error', at, `review status is ${rs}`);
    else if (rs === 'unreviewed') add(opts.strict ? 'error' : 'warn', at, 'not reviewed yet (run content:review)');

    const norm = normalise(q.text + q.options.join(' '));
    if (seenText.has(norm)) add('error', at, `duplicate of ${seenText.get(norm)}`);
    else seenText.set(norm, q.id);
    const tok = tokens(q.text + ' ' + q.options.join(' '));
    for (const other of tokenList) {
      if (jaccard(tok, other.tok) > 0.9) add('warn', at, `very similar to ${other.id}`);
    }
    tokenList.push({ id: q.id, tok });
  }

  // ---- interview bank ----
  const cats = new Set(loaded.interviewCategories);
  for (const it of loaded.interview.values()) {
    const at = { file: it.file, line: it.line, id: it.id };
    if (!cats.has(it.category)) add('error', at, `category "${it.category}" is not in content/interview/categories.yaml (${[...cats].join(', ')})`);
    if (it.rights === 'unknown') add('error', at, 'unknown rights');
    if (it.review.status === 'needs-human' || it.review.status === 'rejected') add('error', at, `review status is ${it.review.status}`);
    else if (it.review.status === 'unreviewed') add(opts.strict ? 'error' : 'warn', at, 'not reviewed yet');
    for (const [label, t] of [['question', it.question], ['answer', it.answer], ['tip', it.tip], ...it.keyPoints.map((k, i) => [`key point ${i + 1}`, k] as const), ...it.followUps.map((k, i) => [`follow-up ${i + 1}`, k] as const)] as const) {
      if (!t) continue;
      for (const i of lintText(t, label)) add(i.level, at, i.message);
    }
    if (!it.tip) add('warn', at, 'no **Tip:** yet');
    if (it.route) {
      const names = it.route.waypoints.map((w) => w.name);
      if (new Set(names).size !== names.length) add('error', at, 'route waypoint names must be unique');
      for (const leg of legsOf(it.route.waypoints)) if (leg.gcNm < 1) add('error', at, `route leg ${leg.from} to ${leg.to} is shorter than 1 NM`);
    }
  }

  // ---- exams ----
  for (const t of loaded.exams.values()) {
    const age = Date.parse(today) - Date.parse(t.verifiedOn);
    if (age > 12 * MONTH_MS) issues.push({ level: 'warn', file: 'content/exams', line: 1, message: `${t.id}: pattern last verified ${t.verifiedOn}, over 12 months ago` });
  }

  // ---- sets ----
  const { resolved, issues: rIssues } = resolveSets(loaded.sets, loaded.questions);
  issues.push(...rIssues);
  for (const set of loaded.sets) {
    const at = { file: set.file, line: 1, id: set.id };
    const exam = loaded.exams.get(set.exam);
    if (!exam) {
      add('error', at, `unknown exam "${set.exam}"`);
      continue;
    }
    const r = resolved.get(set.id)!;
    const seen = new Set<string>();
    const letters = [0, 0, 0, 0];
    for (const sec of r.sections) {
      const spec = exam.sections.find((s) => s.name === sec.name);
      if (!spec) add('error', at, `section "${sec.name}" is not part of exam ${exam.id} (${exam.sections.map((s) => s.name).join(', ')})`);
      else if (!set.partial && sec.ids.length !== spec.count) add('error', at, `section ${sec.name} has ${sec.ids.length} questions, exam pattern needs ${spec.count} (mark the set partial: true if intended)`);
      for (const id of sec.ids) {
        const q = loaded.questions.get(id);
        if (!q) {
          add('error', at, `section ${sec.name}: question ${id} does not exist`);
          continue;
        }
        if (seen.has(id)) add('error', at, `question ${id} appears twice`);
        seen.add(id);
        if (q.section !== sec.name) add('error', at, `question ${id} belongs to section ${q.section}, not ${sec.name}`);
        letters[q.answer] = (letters[q.answer] ?? 0) + 1;
        if (set.status === 'published') {
          if (q.retired) add('error', at, `published set uses retired question ${id}`);
          if (q.rights === 'unknown') add('error', at, `question ${id} has unknown rights and cannot be published`);
          if (q.review.status === 'needs-human' || q.review.status === 'rejected') add('error', at, `question ${id} review status is ${q.review.status}`);
        }
      }
    }
    if (set.partial) add('warn', at, `partial set (${seen.size} of ${exam.totalQuestions} questions); scored on the ${exam.name} marking`);
    const total = letters.reduce((a, b) => a + b, 0);
    if (total >= 12 && Math.max(...letters) / total > 0.45) add('warn', at, `one option letter is the answer for ${Math.round((Math.max(...letters) / total) * 100)}% of questions`);
  }

  return { issues, resolved };
}

export function formatIssue(i: Issue): string {
  const where = `${i.file}:${i.line}`;
  return `${i.level === 'error' ? 'ERROR' : 'warn '} ${where}${i.id ? ` [${i.id}]` : ''} ${i.message}`;
}

export type { Question };
