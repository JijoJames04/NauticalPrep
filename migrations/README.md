# migrations

## What this folder is
Reserved for database migrations (Cloudflare D1). It is empty on purpose: the site does not use a database.

## How it is made
The `db:migrate:*` scripts in `package.json` would apply files from here, but `wrangler.jsonc` has no D1 binding, so nothing runs.

## What to check
- Do not add a migration unless a D1 binding is also added to `wrangler.jsonc` and the code that uses it.
- If accounts or server-side history are added later, this is where the schema goes.
