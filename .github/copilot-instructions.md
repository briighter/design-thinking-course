# Open Studio — contributor notes

A React + Vite static site: a free design thinking course with an interactive workbook. See README.md for the map.

## Ground rules
- **Accuracy over colour.** No invented quotes or statistics. Case-study numbers must be attributed. If a popular
  version of a story is shaky, say so in the case's `caution` field.
- **Never imply affiliation** with Stanford, the d.school or IDEO. Credit them as sources.
- **Every lesson ends in doing.** If a lesson owns exercises (`ex` in `src/data/curriculum.js`) each must appear as `<Do id="…"/>`.
- Run `npm run check` and `npm run build` before committing. Regenerate the workbook PDF if exercises change.

## Where things live
- `src/data/curriculum.js` — stages and lessons (the outline). `src/content/lessons/**.mdx` — lesson bodies.
- `src/data/exercises.js` — workbook exercises as data (field types: text, area, list, table, quad, madlib, scale, check, board, choice).
- `src/data/methods.js`, `cases.js`, `videos.js`, `photos.json`, `sources.js`, `quiz/*.js` — the rest of the content.
- `src/components/` — `Fields.jsx` (inputs), `Exercise.jsx`, `Diagrams.jsx` (hand-built SVG), `Media.jsx` (photo/video), `mdx.jsx`, `Layout.jsx`.
- `src/pages/` — one file per route. `src/lib/` — hash router, persisted store, export helpers.
- `src/styles/app.css` — the whole design system.

## Design system
- Colours are CSS variables: `--paper`, `--surface`, `--ink`, `--body`, `--muted`, `--line`, and the six stage colours
  `--coral --sky --sun --mint --plum --navy` (each with a `-soft` tint). Scope a stage colour with class `c-<colour>`,
  then use `--accent`, `--accent-soft`, `--on-accent`. Do not hardcode hex values in components (SVG text on a fixed
  colour fill is the exception). Dark mode is `[data-theme='dark']` on `<html>`.
- Type: Fraunces (display), Figtree (body), Caveat (handwritten notes), DM Mono (labels). All bundled.
- Look: thick ink borders, hard offset shadows, sticky notes, dotted paper. Keep it playful but readable.
- Everything must work at 360px wide, with a keyboard, and when printed (`.no-print`, print rules at the end of app.css).

## Writing voice
Second person, plain, concrete, warm. Short paragraphs. A story or worked example in every lesson. The two running
characters are Maya (feeding night-shift nurses; her user is Priya) and Dev (accountant exploring what is next).
