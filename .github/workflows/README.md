# .github/workflows

## What this folder is
`ci.yml`, the pipeline that verifies every change and deploys the site to Cloudflare. Nothing is deployed unless the checks pass.

## How it is made
`ci.yml` has two jobs.
1. **Verify** runs on every push to `main` and on every pull request: frozen install (`bun install --frozen-lockfile`, so `bun.lock` must be in step with `package.json`), the version guard (`scripts/check-versions.ts`: Astro 7, Cloudflare adapter 14, Wrangler 4), `bun run content:check`, `bun test` (including the answer-leak guard), `bun run typecheck`, `bun run build` and `bunx wrangler deploy --dry-run`.
2. **Deploy** runs only for a push to `main`, only after Verify passed. It builds again and runs `bunx wrangler deploy`; the adapter's build writes the redirect that points Wrangler at `dist/server/wrangler.json`, and the static assets go with it (`README.md` files are skipped by `public/.assetsignore`).

CI uses the latest Bun (`bun-version: latest`) via `oven-sh/setup-bun@v2` and project-local Wrangler 4. Action versions are pinned to a major version.

## What to check
- **One-time setup:** push the project to a GitHub repository whose default branch is `main`; in Cloudflare create an API token that may edit Workers; in the repository settings add the secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`. The Worker is named `nauticalprep` (`wrangler.jsonc`) and is created by the first deploy.
- In the repository settings require the **Verify** check on `main`, so a failing pull request cannot be merged.
- The workflow was tested here by running its commands in a clean copy (frozen install, all checks, a Wrangler dry run) and by breaking the content on purpose (a bad answer letter, a duplicate id) to see the check fail. It has not run on GitHub yet; read the first run's log.
- When you change what the project needs to build (Bun version, a new check), change `ci.yml` and this README together.
