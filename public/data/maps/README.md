# public/data/maps

## What this folder is
Coastline data for route maps, one small JSON file per route question or interview route (`<id>.<hash>.json`). It holds only land outlines clipped to that route's window; the browser draws the route over it.

## How it is made
Generated from the Natural Earth 1:50m land data (the `world-atlas` package) by `scripts/content/lib/maps.ts` during `bun run content:build`. Old `.json` files are removed on each build.

## What to check
- Each file is small (the test caps it at about 120 KB).
- Courses and distances are never stored here; they are computed in the browser from the waypoints.
- To check a new route by eye, open the question in a mock or the Interview page and look for a leg that cuts across land.
