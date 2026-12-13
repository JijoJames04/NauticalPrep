import { buildOutputs, writeOutputs } from './lib/build';
import { loadContent } from './lib/load';
import { formatIssue, validate } from './lib/validate';

const includeDrafts = process.argv.includes('--drafts');
const strict = process.argv.includes('--strict');
const loaded = loadContent();
const { issues, resolved } = validate(loaded, { strict });
const errors = issues.filter((i) => i.level === 'error');
if (errors.length > 0) {
  for (const i of errors) console.error(formatIssue(i));
  console.error(`\ncontent:build refused: ${errors.length} error(s). Fix them or run content:check for the full report.`);
  process.exit(1);
}
const out = buildOutputs(loaded, resolved, includeDrafts, true);
writeOutputs(out, loaded);
console.log(`content:build  wrote ${out.catalog.length} set(s): ${out.catalog.map((c) => `${c.id} (${c.questionCount} questions, ${c.contentHash})`).join(', ')}`);
