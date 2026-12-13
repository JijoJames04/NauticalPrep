# src/shared/layouts

## What this folder is
The page frame.

## How it is made
`BaseLayout.astro` sets the head (title, description, theme colour), the header and the bottom navigation (Tests, Interview, History), and has an option to hide navigation on the exam screen. Fluid sizes come from `src/styles/global.css`.

## What to check
- The page has one `h1`, a title and a description.
- Navigation highlights the current section.
- No horizontal scroll at 390 px.
