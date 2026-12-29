# Open Studio — the free design thinking school

A self-paced course that takes someone from knowing nothing about design thinking to being able to run the
whole process on any challenge: a business idea, a life decision, or anything else involving people. It teaches the
five modes as published by the Stanford d.school (Empathize, Define, Ideate, Prototype, Test), plus finding a
challenge, two application tracks (business and life design) and a mastery stage.

> Independent and unofficial. Not affiliated with or endorsed by Stanford University, the d.school or IDEO.

## What is in it

| | |
|---|---|
| **Course** | 10 stages, 50 lessons. Each lesson is learn → do → reflect, with stories, diagrams, real photographs and embedded talks. |
| **Workbook** | 42 exercises on the learner's own challenge. Fill it in online (saved in the browser, no account) or download the PDF. Export to Markdown/JSON, print a filled-in copy. |
| **Toolkit** | 57 method cards, searchable by mode. |
| **Case studies** | 10 real projects told mode by mode, with attributed numbers and a "check the story" note on each. |
| **Creative gym** | Thirty Circles drawing canvas, alternative-uses timer, daily dares, constraint cards. |
| **Library** | Videos, primary sources, books, critiques, glossary, photo credits. |
| **About** | How the course itself was designed using the five modes. |
| **Certificate** | A printable, clearly self-awarded "Ph.D." (Practised, Human-centred Doer). |

## Run it

```bash
npm install
npm run dev        # local dev server
npm run check      # verify every lesson, exercise, method, case, photo and video reference resolves
npm run build      # static site in dist/ (deployed to GitHub Pages by .github/workflows/deploy.yml on push to main)
```

Regenerate the downloadable workbook PDF after changing exercises (needs Playwright + Chromium):

```bash
npm run build && npm run workbook:pdf && npm run build
```

## How it is put together

- **React 18 + Vite**, hash routing (`#/course/empathize/interview`) so it works on GitHub Pages with no server.
- **Lessons are MDX**: `src/content/lessons/<stage>/<lesson>.mdx`. The outline (titles, order, which exercises a
  lesson owns) is `src/data/curriculum.js`. Components available in lessons are defined in `src/components/mdx.jsx`
  (`<Do>`, `<Fig>`, `<Photo>`, `<Video>`, `<Callout>`, `<Tracks>`, `<Compare>`, `<Method>`, `<Case>` …).
- **Exercises are plain data** in `src/data/exercises.js`. One definition renders three ways: inline in a lesson,
  in the online workbook, and on the printable sheet (`#/workbook/print`, which is what the PDF is made from).
- **Learner data never leaves the browser**: one `localStorage` key, see `src/lib/store.jsx`.
- **Design system** is a single stylesheet, `src/styles/app.css`: paper, ink, sticky-note colours, light and dark.
  Fonts (Fraunces, Figtree, Caveat, DM Mono) are bundled via Fontsource; nothing loads from a font CDN.
- **Videos** are click-to-load embeds (TED / YouTube privacy-enhanced mode) defined in `src/data/videos.js`; nothing
  is requested from those sites until the learner presses play, and every embed has a plain link beside it.
- **Photographs** are freely licensed images from Wikimedia Commons, listed with author and licence in
  `src/data/photos.json` and on the in-site credits page. `node scripts/fetch-photos.mjs` stores local copies in
  `public/photos/`; any photo without a local copy is loaded from Commons, and if it cannot load the caption,
  credit and a link are shown instead.

## Sources and verification

The process and most methods come from the d.school's *An Introduction to Design Thinking: Process Guide* and
*Design Thinking Bootleg* (CC BY-NC-SA), IDEO's published methods, and Burnett & Evans' *Designing Your Life*.
The full list, with links, is in `src/data/sources.js` and on the Library page.

Facts, numbers and quotations in lessons and case studies were checked against search results for the named
sources while the site was written. What was checked directly, and what was not:

- every `dschool.stanford.edu` link was opened and resolves, and the five modes and the CC BY-NC-SA 4.0 licence
  were confirmed on the d.school's own Bootleg page;
- every YouTube ID was confirmed to exist (its thumbnail loads); TED talks were matched by title and slug through
  search, and no video was played end to end;
- photographs were downloaded from Wikimedia Commons by `scripts/fetch-photos.mjs` (see `src/data/photos.local.json`
  for the ones bundled in `public/photos/`); any photo not listed there is hot-linked and shows its caption,
  credit and a link if it fails to load;
- other source links (IDEO, books, press) were matched to titles through search, not by loading each page;
- claims that could not be confirmed were dropped or are flagged in each case study's "Check the story" note.

Before a public launch, click through the Library links and play each video once.

## Licence

Course text and the workbook: CC BY-NC-SA 4.0 (matching the d.school material they adapt). Code: MIT.
Photographs remain under the licences shown on the credits page.
