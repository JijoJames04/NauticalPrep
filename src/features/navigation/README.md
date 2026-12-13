# src/features/navigation

## What this folder is
Sea-route maps and navigation maths.

## How it is made
`geo.ts` is pure code: great-circle and rhumb-line distance and course (nautical miles on a sphere of radius 3440.065 NM), sample points along a great circle, the map window and graticule. `RouteMap.vue` draws a Mercator map from the clipped coastline file, with the track, waypoints, a scale bar and a north arrow; a leg table appears only in review.

## What to check
- `tests/geo.test.ts` passes (for example one degree of latitude is about 60 NM).
- On routes with more than 10 waypoints only ports, straits and hazards are labelled.
- Course and distance are hidden during a test because they can be the answer.
- Check a new route by eye for legs across land.
