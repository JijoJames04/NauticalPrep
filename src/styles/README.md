# src/styles

## What this folder is
Global styles.

## How it is made
`global.css` imports Tailwind v4 and defines the design tokens: fluid sizes with `clamp()`, colours for light and dark, and the shared classes `card`, `chip`, `btn` and `num`. A rule keeps implicit grids from overflowing on phones.

## What to check
- Colours keep enough contrast in light and dark.
- Touch targets are at least about 44 px.
- Check a new class on a 390 px phone width.
