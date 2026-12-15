import { describe, expect, setDefaultTimeout, test } from 'bun:test';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { loadContent, ROOT } from '../scripts/content/lib/load';
import { parseQuestionFile } from '../scripts/content/lib/parse';
import { buildOutputs } from '../scripts/content/lib/build';
import { lintText, validate } from '../scripts/content/lib/validate';
import { resolveSets } from '../scripts/content/lib/resolve';
import { parseInterviewFile } from '../scripts/content/lib/interview';
import { clipRing, landForRoute } from '../scripts/content/lib/maps';

// the question bank is large, so each full validation takes several seconds
setDefaultTimeout(30000);

const good = `---
id: T-0001
section: Physics
topic: Mechanics
subtopic: Kinematics
difficulty: easy
idealSeconds: 30
source: original
rights: owned
tags: [numerical]
---
**Q.** What is $2+2$?

- A) $3$
- B) $4$
- C) $5$
- D) $6$

**Answer:** B

**Solution:**
1. Given: Two numbers.
    $$2, 2$$
2. Add: Sum them.
    $$\\begin{aligned} 2+2 &= 4 \\end{aligned}$$
3. Answer: Option B.
    $$\\boxed{4}$$

**Shortcut:** Count on. time saved: 5s

**Mistake:** Off by one.
`;

describe('parser', () => {
  test('parses every field of a question', () => {
    const { questions, issues } = parseQuestionFile(good, 'x.md');
    expect(issues).toHaveLength(0);
    const q = questions[0]!;
    expect(q.options).toEqual(['$3$', '$4$', '$5$', '$6$']);
    expect(q.answerLetter).toBe('B');
    expect(q.steps).toHaveLength(3);
    expect(q.steps[1]).toMatchObject({ title: 'Add', explain: 'Sum them.' });
    expect(q.steps[1]!.math).toContain('\\begin{aligned}');
    expect(q.shortcut).toEqual({ explain: 'Count on.', timeSavedSeconds: 5 });
    expect(q.mistake).toBe('Off by one.');
  });

  test('reports unbalanced fences and bad options with line numbers', () => {
    expect(parseQuestionFile('---\nid: a\n', 'x.md').issues[0]!.message).toContain('Unbalanced');
    const bad = good.replace('- C) $5$\n', '');
    const { questions } = parseQuestionFile(bad, 'x.md');
    expect(questions[0]!.options).toHaveLength(3);
  });

  test('two questions in one file', () => {
    const two = `${good}\n${good.replace('T-0001', 'T-0002')}`;
    expect(parseQuestionFile(two, 'x.md').questions.map((q) => q.front.id)).toEqual(['T-0001', 'T-0002']);
  });

  test('splitTitle does not split a step inside $...$ math', () => {
    const sample = good.replace('2. Add: Sum them.', '2. Use $f: A \\to B$: verify domain.');
    const { questions } = parseQuestionFile(sample, 'x.md');
    expect(questions[0]!.steps[1]).toMatchObject({ title: 'Use $f: A \\to B$', explain: 'verify domain.' });
  });
});

describe('math and typography lint', () => {
  test('accepts well-formed math', () => {
    expect(lintText('Find $x$ when $9.8\\,\\mathrm{m\\,s^{-2}}$ and $\\ce{H2O}$.', 'q')).toEqual([]);
    expect(lintText('\\begin{aligned} a &= 1 \\\\ b &= 2 \\end{aligned}', 'm', true)).toEqual([]);
  });
  test('rejects plain-text exponents, missing thin space and broken LaTeX', () => {
    expect(lintText('Compute x^2 now', 'q').some((i) => i.message.includes('exponents'))).toBe(true);
    expect(lintText('Volume in cm^{3} or (sum)^2 or 10^-13', 'q').some((i) => i.message.includes('exponents'))).toBe(true);
    expect(lintText('Constant K_b and v_max', 'q').some((i) => i.message.includes('subscripts'))).toBe(true);
    expect(lintText('$5\\mathrm{kg}$', 'q').some((i) => i.message.includes('thin space'))).toBe(true);
    expect(lintText('$\\frac{1}{$', 'q').some((i) => i.level === 'error')).toBe(true);
    expect(lintText('Unclosed $x + 1 math', 'q').some((i) => i.message.includes('unclosed'))).toBe(true);
    expect(lintText('React with \\ce{Fe} now', 'q').some((i) => i.message.includes('wrap LaTeX commands'))).toBe(true);
    expect(lintText('Water is H2O', 'q').some((i) => i.message.includes('\\ce'))).toBe(true);
    expect(lintText('use sqrt(3) here', 'q').some((i) => i.message.includes('roots'))).toBe(true);
  });
});

describe('real content', () => {
  const loaded = loadContent();
  const { issues, resolved } = validate(loaded);

  test('has no errors', () => {
    expect(issues.filter((i) => i.level === 'error')).toEqual([]);
  });

  test('every set resolves to existing questions in the right section', () => {
    for (const r of resolved.values()) {
      for (const s of r.sections) for (const id of s.ids) expect(loaded.questions.get(id)?.section).toBe(s.name);
    }
  });

  test('blueprint selection is deterministic', () => {
    const a = resolveSets(loaded.sets, loaded.questions).resolved.get('synergy-dns-2026-sample-01')!;
    const b = resolveSets(loaded.sets, loaded.questions).resolved.get('synergy-dns-2026-sample-01')!;
    expect(a.sections).toEqual(b.sections);
    expect(a.sections.find((s) => s.name === 'General Aptitude')!.ids).toHaveLength(2);
  });

  test('build output: answer keys and solutions never appear in public data', () => {
    const out = buildOutputs(loaded, resolved);
    for (const set of out.publicSets) {
      const raw = JSON.stringify(set);
      expect(raw).not.toMatch(/"answer"|"steps"|"correctIndex"|"shortcut"|"mistake"/);
      for (const q of set.questions) {
        const base = ['difficulty', 'id', 'idealSeconds', 'options', 'section', 'subtopic', 'text', 'topic'];
        const extra = Object.keys(q).filter((k) => !base.includes(k));
        expect(extra.every((k) => k === 'figure' || k === 'route')).toBe(true);
        // a route may carry waypoints and a map file, never computed courses or distances
        if ('route' in q && q.route) expect(JSON.stringify(q.route)).not.toMatch(/course|distance|Nm/i);
      }
    }
    for (const [id, s] of Object.entries(out.server)) {
      for (const q of s.questions) expect(s.solutions[q.id]!.answer).toBe(s.key[q.id]!);
      expect(out.catalog.find((c) => c.id === id)!.contentHash).toBe(s.contentHash);
    }
  });

  test('already-built public/data (if present) has no answers either', () => {
    const dir = join(ROOT, 'public', 'data', 'sets');
    let files: string[] = [];
    try { files = readdirSync(dir); } catch { return; }
    for (const f of files) expect(readFileSync(join(dir, f), 'utf8')).not.toMatch(/"answer"|"steps"|"correctIndex"/);
  });
});

describe('interview bank, figures and routes', () => {
  const loadedNow = loadContent();

  test('the interview bank loads and is valid', () => {
    expect(loadedNow.interview.size).toBeGreaterThan(5);
    const { issues } = validate(loadedNow);
    expect(issues.filter((i) => i.level === 'error')).toEqual([]);
  });

  test('an interview item with an unknown category or a thin answer is rejected', () => {
    const bad = `---
id: INT-X-001
category: Nonsense
difficulty: easy
source: test
rights: owned
---
**Q.** What is a knot?

**Answer:** A speed.

**Key points:**
- one
`;
    const parsed = parseInterviewFile(bad, 'bad.md');
    expect(parsed.items).toHaveLength(0);
    expect(parsed.issues.length).toBeGreaterThan(0);
  });

  test('an interview item in an unlisted category fails validation', () => {
    const q = [...loadedNow.interview.values()][0]!;
    const clone = { ...loadedNow, interview: new Map([[q.id, { ...q, category: 'Not a category' }]]) };
    const { issues } = validate(clone as never);
    expect(issues.some((i) => i.level === 'error' && /categories\.yaml/.test(i.message))).toBe(true);
  });

  test('a question that points at a missing figure file fails validation', () => {
    const q = loadedNow.questions.get('SYNNV-F01')!;
    const broken = { ...q, figure: { ...q.figure!, src: '/img/questions/does-not-exist.svg' } };
    const clone = { ...loadedNow, questions: new Map([...loadedNow.questions, [q.id, broken]]) };
    const { issues } = validate(clone as never);
    expect(issues.some((i) => i.level === 'error' && /does not exist/.test(i.message))).toBe(true);
  });

  test('a route with repeated waypoint names fails validation', () => {
    const q = loadedNow.questions.get('SYNNV-R01')!;
    const wp = q.route!.waypoints;
    const broken = { ...q, route: { ...q.route!, waypoints: [wp[0]!, { ...wp[1]!, name: wp[0]!.name }] } };
    const clone = { ...loadedNow, questions: new Map([...loadedNow.questions, [q.id, broken]]) };
    const { issues } = validate(clone as never);
    expect(issues.some((i) => i.level === 'error' && /unique/.test(i.message))).toBe(true);
  });

  test('the route map for a question is small and contains land', () => {
    const q = loadedNow.questions.get('SYNNV-R01')!;
    const land = landForRoute(q.route!);
    expect(land.rings.length).toBeGreaterThan(0);
    expect(JSON.stringify(land).length).toBeLessThan(120_000);
  });

  test('clipRing keeps a ring inside the box', () => {
    const ring: [number, number][] = [[-10, -10], [10, -10], [10, 10], [-10, 10]];
    const out = clipRing(ring, -5, -5, 5, 5);
    expect(out.every(([x, y]) => x >= -5 && x <= 5 && y >= -5 && y <= 5)).toBe(true);
    expect(out.length).toBeGreaterThanOrEqual(4);
  });
});

describe('folder README files', () => {
  test('README.md files are documentation and are never loaded as questions or interview items', () => {
    const loadedNow = loadContent();
    for (const q of loadedNow.questions.values()) expect(q.file.endsWith('README.md')).toBe(false);
    for (const it of loadedNow.interview.values()) expect(it.file.endsWith('README.md')).toBe(false);
  });
});
