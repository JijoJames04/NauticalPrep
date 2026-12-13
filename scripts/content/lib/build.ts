import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, rmSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import type { CatalogEntry, PublicSet, Solution } from '../../../src/shared/types/schemas';
import type { ServerSet } from '../../../src/shared/types/server';
import type { Loaded } from './load';
import { cleanMaps, writeRouteMap } from './maps';
import { ROOT } from './load';
import type { ResolvedSet } from './resolve';

const sha = (v: unknown) => createHash('sha256').update(JSON.stringify(v)).digest('hex').slice(0, 12);

export interface BuildOutput {
  catalog: CatalogEntry[];
  publicSets: PublicSet[];
  server: Record<string, ServerSet>;
}

export function buildOutputs(loaded: Loaded, resolved: Map<string, ResolvedSet>, includeDrafts = false, writeMaps = false): BuildOutput {
  const catalog: CatalogEntry[] = [];
  const publicSets: PublicSet[] = [];
  const server: Record<string, ServerSet> = {};
  if (writeMaps) cleanMaps();
  const routeMaps = new Map<string, string>();

  for (const set of loaded.sets) {
    if (set.status === 'retired') continue;
    if (set.status === 'draft' && !includeDrafts) continue;
    const exam = loaded.exams.get(set.exam)!;
    const r = resolved.get(set.id)!;
    const questions = r.sections.flatMap((s) => s.ids.map((id) => loaded.questions.get(id)!));

    const publicQuestions = questions.map((q) => ({
      id: q.id,
      section: q.section,
      topic: q.topic,
      subtopic: q.subtopic,
      difficulty: q.difficulty,
      idealSeconds: q.idealSeconds,
      text: q.text,
      options: q.options,
      ...(q.figure ? { figure: q.figure } : {}),
      ...(q.route ? { route: { ...q.route, map: routeMaps.get(q.id) ?? (routeMaps.set(q.id, writeRouteMap(q.route, q.id, writeMaps)), routeMaps.get(q.id)) } } : {}),
    }));
    const key = Object.fromEntries(questions.map((q) => [q.id, q.answer]));
    const solutions = Object.fromEntries(
      questions.map((q) => [q.id, { answer: q.answer, steps: q.steps, shortcut: q.shortcut, mistake: q.mistake, source: q.source, version: q.version, ...(q.solutionFigure ? { figure: q.solutionFigure } : {}) } satisfies Solution]),
    );
    // Partial sets get a proportionally shortened clock unless the manifest says otherwise.
    const scaled = Math.max(5, Math.ceil((exam.durationMinutes * questions.length) / exam.totalQuestions));
    const durationMinutes = set.durationMinutes ?? (set.partial ? scaled : exam.durationMinutes);
    const contentHash = sha({ publicQuestions, key, solutions, marking: exam.marking, durationMinutes });

    const pub: PublicSet = {
      id: set.id,
      title: set.title,
      description: set.description,
      exam: exam.id,
      examName: exam.name,
      company: set.company,
      year: set.year,
      type: set.type,
      partial: set.partial,
      durationMinutes,
      marking: exam.marking,
      patternVerifiedOn: exam.verifiedOn,
      contentHash,
      sections: r.sections.map((s) => ({ name: s.name, ids: s.ids })),
      questions: publicQuestions,
    };
    publicSets.push(pub);
    const { questions: _q, sections: _s, ...rest } = pub;
    catalog.push({
      ...rest,
      questionCount: questions.length,
      sectionCounts: r.sections.map((s) => ({ name: s.name, count: s.ids.length })),
      file: `/data/sets/${set.id}.${contentHash}.json`,
    });
    server[set.id] = {
      contentHash,
      marking: exam.marking,
      sectionOrder: r.sections.map((s) => s.name),
      questions: publicQuestions.map(({ id, section, topic, subtopic, difficulty, idealSeconds }) => ({ id, section, topic, subtopic, difficulty, idealSeconds })),
      key,
      solutions,
    };
  }
  catalog.sort((a, b) => a.exam.localeCompare(b.exam) || (a.company ?? '').localeCompare(b.company ?? '') || (b.year ?? 0) - (a.year ?? 0) || a.title.localeCompare(b.title));
  return { catalog, publicSets, server };
}

export function writeOutputs(out: BuildOutput, loaded: Loaded): void {
  const pubDir = join(ROOT, 'public', 'data');
  const setsDir = join(pubDir, 'sets');
  if (existsSync(setsDir)) for (const f of readdirSync(setsDir)) if (f.endsWith('.json')) rmSync(join(setsDir, f)); // keep README.md
  mkdirSync(setsDir, { recursive: true });
  for (const s of out.publicSets) writeFileSync(join(setsDir, `${s.id}.${s.contentHash}.json`), JSON.stringify(s));

  const exams = [...loaded.exams.values()].map((e) => ({ id: e.id, name: e.name, kind: e.kind, company: e.company, durationMinutes: e.durationMinutes, totalQuestions: e.totalQuestions, sections: e.sections, marking: e.marking, verifiedOn: e.verifiedOn, sourceUrl: e.sourceUrl, notes: e.notes }));
  const catalog = { exams, sets: out.catalog };
  writeFileSync(join(pubDir, 'catalog.json'), JSON.stringify(catalog));

  const gen = join(ROOT, 'src', 'generated');
  mkdirSync(gen, { recursive: true });
  const interview = [...loaded.interview.values()].map(({ file: _f, line: _l, review, route, ...it }) => ({ ...it, ...(route ? { route: { ...route, map: writeRouteMap(route, it.id, true) } } : {}), reviewed: review.status === 'verified' || review.status === 'corrected' }));
  writeFileSync(join(gen, 'interview.json'), JSON.stringify({ categories: loaded.interviewCategories, items: interview }));
  writeFileSync(join(gen, 'catalog.json'), JSON.stringify(catalog));
  // Answer keys and solutions are compiled into the Worker bundle, never into public/.
  writeFileSync(
    join(gen, 'server-content.ts'),
    `// GENERATED by content:build. Do not edit. Lives in the Worker bundle only; never copied to public/.\nimport type { ServerSet } from '../shared/types/server';\nexport const serverContent: Record<string, ServerSet> = ${JSON.stringify(out.server)};\n`,
  );
}
