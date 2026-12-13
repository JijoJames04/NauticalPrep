# content/exams

## What this folder is
One YAML file per exam or company test: duration, number of questions per section and the marking basis (marks per correct answer, negative marking, unattempted).

## How it is made
Each file follows `ExamTemplateSchema` (`kind` is `imu-cet` or `sponsorship`; the section counts must add up to `totalQuestions`). A `notes` field records where the pattern came from. A mock in `content/mocks/` points at one of these files by id and is scored on its marking basis.

## What to check
- **Several patterns are placeholders** (for example Great Eastern, SIMS, TMI, BSM, IMI, Seven Islands and the Anglo-Eastern splits). Their `notes` say so. Replace them when the company or IMU publishes an official pattern, and check the marks before telling a student how a mock is scored.
- Section counts add up to `totalQuestions`; section names match the section names used in the mocks.
- `verifiedOn` and `sourceUrl` are filled when a pattern was confirmed.

## See also
`content/mocks/README.md` for how a mock uses an exam.
