import { loadContent } from './lib/load';
import { formatIssue, validate } from './lib/validate';

const strict = process.argv.includes('--strict');
const quiet = process.argv.includes('--quiet');
const loaded = loadContent();
const { issues } = validate(loaded, { strict });

const errors = issues.filter((i) => i.level === 'error');
const warns = issues.filter((i) => i.level === 'warn');
for (const i of errors) console.error(formatIssue(i));
if (!quiet) for (const i of warns) console.warn(formatIssue(i));

console.log(
  `\ncontent:check  ${loaded.exams.size} exams, ${loaded.questions.size} questions, ${loaded.sets.length} sets  |  ${errors.length} errors, ${warns.length} warnings${strict ? ' (strict)' : ''}`,
);
process.exit(errors.length > 0 ? 1 : 0);
