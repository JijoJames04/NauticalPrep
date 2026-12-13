# public

## What this folder is
Static files copied unchanged into the site: generated data in `data/` and question images in `img/`.

## How it is made
`data/` is written by `bun run content:build`. `img/` is edited by hand. `_headers` sets long-lived immutable caching on content-hashed `/data/sets/*` and `/data/maps/*` assets and short revalidation caching on `/data/catalog.json`. `.assetsignore` tells Cloudflare not to upload `README.md` files, so these notes are not published.

## What to check
- Nothing here may contain an answer key or a solution.
- Keep the whole site small: images under about 400 KB (the check warns above that).
- Do not edit `data/` by hand.
