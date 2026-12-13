import { readdirSync, readFileSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { parse as parseYaml } from 'yaml';
import { ExamTemplateSchema, QuestionSchema, SetManifestSchema, TaxonomySchema, type ExamTemplate, type Question, type SetManifest, type Taxonomy } from '../../../src/shared/types/schemas';
import { parseQuestionFile, type Issue } from './parse';
import { parseInterviewFile } from './interview';
import type { Interview } from '../../../src/shared/types/schemas';

export const ROOT = join(import.meta.dir, '..', '..', '..');
export const CONTENT = join(ROOT, 'content');

export interface Loaded {
  exams: Map<string, ExamTemplate>;
  questions: Map<string, Question & { file: string; line: number }>;
  sets: (SetManifest & { file: string })[];
  taxonomy: Taxonomy;
  /** Interview bank: free-text questions kept apart from the timed tests. */
  interview: Map<string, Interview & { file: string; line: number }>;
  interviewCategories: string[];
  issues: Issue[];
}

function walk(dir: string, ext: string): string[] {
  if (!existsSync(dir)) return [];
  const out: string[] = [];
  for (const name of readdirSync(dir).sort()) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p, ext));
    else if (name.endsWith(ext) && name !== 'README.md') out.push(p); // README.md documents a folder; it is never content
  }
  return out;
}

const rel = (p: string) => relative(ROOT, p);

function zodIssues(file: string, line: number, id: string | undefined, error: { issues: { path: PropertyKey[]; message: string }[] }): Issue[] {
  return error.issues.map((i) => ({ level: 'error' as const, file, line, id, message: `${i.path.map(String).join('.') || '(root)'}: ${i.message}` }));
}

export function loadContent(dir = CONTENT): Loaded {
  const issues: Issue[] = [];
  const exams = new Map<string, ExamTemplate>();
  const questions: Loaded['questions'] = new Map();
  const sets: Loaded['sets'] = [];
  let taxonomy: Taxonomy = {};
  const interview: Loaded['interview'] = new Map();
  let interviewCategories: string[] = [];

  for (const f of walk(join(dir, 'exams'), '.yaml')) {
    const r = ExamTemplateSchema.safeParse(parseYaml(readFileSync(f, 'utf8')));
    if (!r.success) issues.push(...zodIssues(rel(f), 1, undefined, r.error));
    else if (exams.has(r.data.id)) issues.push({ level: 'error', file: rel(f), line: 1, message: `Duplicate exam id ${r.data.id}` });
    else exams.set(r.data.id, r.data);
  }

  const taxFile = join(dir, 'taxonomy.yaml');
  if (existsSync(taxFile)) {
    const r = TaxonomySchema.safeParse(parseYaml(readFileSync(taxFile, 'utf8')));
    if (!r.success) issues.push(...zodIssues(rel(taxFile), 1, undefined, r.error));
    else taxonomy = r.data;
  } else issues.push({ level: 'error', file: 'content/taxonomy.yaml', line: 1, message: 'taxonomy.yaml is missing' });

  for (const f of walk(join(dir, 'questions'), '.md')) {
    const parsed = parseQuestionFile(readFileSync(f, 'utf8'), rel(f));
    issues.push(...parsed.issues);
    for (const raw of parsed.questions) {
      const candidate = {
        ...raw.front,
        text: raw.text,
        options: raw.options,
        answer: 'ABCD'.indexOf(raw.answerLetter),
        steps: raw.steps,
        shortcut: raw.shortcut,
        mistake: raw.mistake,
      };
      const r = QuestionSchema.safeParse(candidate);
      const id = typeof raw.front.id === 'string' ? raw.front.id : undefined;
      if (!r.success) {
        issues.push(...zodIssues(raw.file, raw.line, id, r.error));
        continue;
      }
      if (questions.has(r.data.id)) {
        issues.push({ level: 'error', file: raw.file, line: raw.line, id: r.data.id, message: `Duplicate question id (also in ${questions.get(r.data.id)!.file})` });
        continue;
      }
      questions.set(r.data.id, { ...r.data, file: raw.file, line: raw.line });
    }
  }

  for (const f of walk(join(dir, 'mocks'), '.yaml')) {
    const r = SetManifestSchema.safeParse(parseYaml(readFileSync(f, 'utf8')));
    if (!r.success) issues.push(...zodIssues(rel(f), 1, undefined, r.error));
    else if (sets.some((s) => s.id === r.data.id)) issues.push({ level: 'error', file: rel(f), line: 1, message: `Duplicate set id ${r.data.id}` });
    else sets.push({ ...r.data, file: rel(f) });
  }

  const catFile = join(dir, 'interview', 'categories.yaml');
  if (existsSync(catFile)) {
    const c = parseYaml(readFileSync(catFile, 'utf8'));
    if (Array.isArray(c) && c.every((x) => typeof x === 'string')) interviewCategories = c as string[];
    else issues.push({ level: 'error', file: rel(catFile), line: 1, message: 'categories.yaml must be a list of names' });
  }
  for (const f of walk(join(dir, 'interview'), '.md')) {
    const parsed = parseInterviewFile(readFileSync(f, 'utf8'), rel(f));
    issues.push(...parsed.issues);
    for (const it of parsed.items) {
      if (interview.has(it.id)) issues.push({ level: 'error', file: it.file, line: it.line, id: it.id, message: `Duplicate interview id (also in ${interview.get(it.id)!.file})` });
      else interview.set(it.id, it);
    }
  }

  return { exams, questions, sets, taxonomy, interview, interviewCategories, issues };
}
