// The whole course in one map. Lesson bodies live in src/content/lessons/<stage>/<slug>.mdx
// `ex` lists the workbook exercises a lesson asks you to do (ids from exercises.js).

export const STAGES = [
  {
    slug: 'start', n: 0, color: 'plum', title: 'Orientation', verb: 'Arrive',
    level: 'Novice',
    blurb: 'What design thinking is, where it came from, the five modes, the mindsets — and one full lap of the process in about an hour.',
    lessons: [
      { slug: 'welcome', title: 'Welcome to the studio', min: 8, sum: 'How this course works, and the one rule: you learn this by doing it.', ex: ['baseline'] },
      { slug: 'what-is-design-thinking', title: 'What design thinking actually is', min: 12, sum: 'A way of solving problems that starts with people and learns by making.' },
      { slug: 'where-it-came-from', title: 'Where it came from', min: 10, sum: 'From Stanford engineering classrooms in the 1950s to IDEO and the d.school.' },
      { slug: 'the-five-modes', title: 'The five modes', min: 12, sum: 'Empathize, Define, Ideate, Prototype, Test — and why it is not a straight line.' },
      { slug: 'mindsets', title: 'The mindsets', min: 10, sum: 'Seven attitudes that matter more than any worksheet.', ex: ['mindset-check'] },
      { slug: 'creative-confidence', title: 'Creative confidence', min: 14, sum: 'Creativity is not a talent you lack. It is a muscle you stopped using.', ex: ['thirty-circles'] },
      { slug: 'crash-course', title: 'Crash course: one full lap in an hour', min: 60, sum: 'Run the entire process once, fast, on a small real problem.', ex: ['crash-course'] },
    ],
    quiz: 'start',
  },
  {
    slug: 'frame', n: 1, color: 'plum', title: 'Find your challenge', verb: 'Frame',
    level: 'Novice',
    blurb: 'Learn to notice problems worth solving, pick one you care about, and frame it so it is neither too big nor too small.',
    lessons: [
      { slug: 'noticing', title: 'Learn to notice', min: 12, sum: 'Opportunities hide inside the annoyances everybody has stopped seeing.', ex: ['bug-list'] },
      { slug: 'pick-a-challenge', title: 'Pick a challenge worth your time', min: 12, sum: 'Business, life, or anything else: what makes a good design challenge.', ex: ['challenge-picker'] },
      { slug: 'scope-it', title: 'Scope it: the design brief', min: 12, sum: 'Turn a fuzzy interest into a challenge you can start on tomorrow.', ex: ['design-brief'] },
    ],
    quiz: 'frame',
  },
  {
    slug: 'empathize', n: 2, color: 'coral', title: 'Empathize', verb: 'Empathize',
    level: 'Apprentice',
    blurb: 'Get out of your head and into other people’s lives. Observe, interview, immerse — and capture what you find.',
    lessons: [
      { slug: 'why-empathy', title: 'Why empathy comes first', min: 12, sum: 'The problem you think you are solving is rarely the one people have.' },
      { slug: 'observe', title: 'Observe: what, how, why', min: 12, sum: 'Watching what people do tells you things they would never say.', ex: ['observe'] },
      { slug: 'interview', title: 'Interview for empathy', min: 16, sum: 'How to have a conversation that gets to stories and feelings.', ex: ['interview-guide', 'interview-notes'] },
      { slug: 'immerse', title: 'Immerse, extremes and analogies', min: 10, sum: 'Live it yourself, talk to the edges, and borrow from other worlds.', ex: ['extremes'] },
      { slug: 'capture', title: 'Unpack: the empathy map', min: 12, sum: 'Get everything out of your head and onto the wall while it is fresh.', ex: ['empathy-map'] },
    ],
    quiz: 'empathize',
  },
  {
    slug: 'define', n: 3, color: 'sky', title: 'Define', verb: 'Define',
    level: 'Apprentice',
    blurb: 'Make sense of what you learned. Find the insight, write a point of view, and turn it into questions that beg for ideas.',
    lessons: [
      { slug: 'synthesis', title: 'From piles of notes to insight', min: 12, sum: 'Saturate, group, and look for the pattern that surprises you.', ex: ['saturate-group'] },
      { slug: 'journey-and-persona', title: 'Journey maps and characters', min: 10, sum: 'Lay the experience out in time; give your user a face.', ex: ['journey-map'] },
      { slug: 'needs-and-insights', title: 'Needs are verbs', min: 10, sum: 'Climb from what people do to why it matters, with a why-how ladder.', ex: ['needs-ladder'] },
      { slug: 'point-of-view', title: 'Write your point of view', min: 12, sum: 'One sentence that reframes the whole challenge.', ex: ['pov'] },
      { slug: 'how-might-we', title: '“How might we…?”', min: 12, sum: 'Turn your point of view into launchpads for ideas.', ex: ['hmw'] },
    ],
    quiz: 'define',
  },
  {
    slug: 'ideate', n: 4, color: 'sun', title: 'Ideate', verb: 'Ideate',
    level: 'Practitioner',
    blurb: 'Go wide before you go deep. Generate far more ideas than you need, then choose with intention.',
    lessons: [
      { slug: 'diverge', title: 'Go for quantity', min: 10, sum: 'Why your first ideas are everyone’s first ideas, and how to get past them.' },
      { slug: 'brainstorm', title: 'How to brainstorm (alone or together)', min: 12, sum: 'The rules, the warm-up, and how to keep the ideas coming.', ex: ['brainstorm'] },
      { slug: 'techniques', title: 'Ways to shake ideas loose', min: 12, sum: 'Constraints, analogies, worst ideas, mash-ups and Crazy 8s.', ex: ['crazy-eights'] },
      { slug: 'select', title: 'Choose without killing the magic', min: 10, sum: 'Pick the rational one, the delightful one, and the long shot.', ex: ['select-ideas', 'concept-card'] },
    ],
    quiz: 'ideate',
  },
  {
    slug: 'prototype', n: 5, color: 'mint', title: 'Prototype', verb: 'Prototype',
    level: 'Practitioner',
    blurb: 'Build to think. Make your idea real enough that someone can react to it — in minutes, not months.',
    lessons: [
      { slug: 'think-with-your-hands', title: 'Think with your hands', min: 10, sum: 'Why a rough thing you can touch beats a perfect thing you can describe.' },
      { slug: 'what-to-build', title: 'A prototype is a question', min: 12, sum: 'Find your riskiest assumption and build only what tests it.', ex: ['assumptions'] },
      { slug: 'ways-to-prototype', title: 'Twelve ways to make it real', min: 14, sum: 'Paper, storyboards, role-play, Wizard of Oz, fake doors and more.', ex: ['prototype-plan', 'storyboard'] },
      { slug: 'build-it', title: 'Build it in an hour', min: 60, sum: 'Set a timer, grab some junk, and make the thing.', ex: ['build-log'] },
    ],
    quiz: 'prototype',
  },
  {
    slug: 'test', n: 6, color: 'navy', title: 'Test', verb: 'Test',
    level: 'Practitioner',
    blurb: 'Put it in people’s hands, watch what happens, and let what you learn change your mind.',
    lessons: [
      { slug: 'test-to-learn', title: 'Test to learn, not to be right', min: 10, sum: 'Testing is empathy again, with a prop.' },
      { slug: 'run-a-test', title: 'How to run a test', min: 14, sum: 'A script you can use tonight with one person and a paper prototype.', ex: ['test-plan'] },
      { slug: 'capture-feedback', title: 'Capture feedback you can use', min: 10, sum: 'The feedback grid, and “I like, I wish, what if”.', ex: ['feedback-grid'] },
      { slug: 'iterate', title: 'Now what? Iterate', min: 10, sum: 'Decide whether to refine, rebuild, or reframe — then go around again.', ex: ['iteration-plan'] },
      { slug: 'tell-the-story', title: 'Tell the story', min: 10, sum: 'Ideas don’t spread on their own. Learn to make people care.', ex: ['story'] },
    ],
    quiz: 'test',
  },
  {
    slug: 'business', n: 7, color: 'coral', title: 'Apply it: a business idea', verb: 'Venture',
    level: 'Coach', track: 'business',
    blurb: 'Take the process from “people want this” to “this could be a business”: opportunities, models, experiments, launch.',
    lessons: [
      { slug: 'idea-to-business', title: 'Desirable, feasible, viable', min: 12, sum: 'The three lenses every business idea has to pass through.' },
      { slug: 'find-opportunities', title: 'An opportunity radar', min: 12, sum: 'Five lenses for spotting business ideas in everyday friction.', ex: ['opportunity-radar'] },
      { slug: 'business-model', title: 'Sketch the business', min: 12, sum: 'One page: who it is for, what they get, how it reaches them, how it pays.', ex: ['business-sketch'] },
      { slug: 'experiments', title: 'Experiments before investments', min: 14, sum: 'Fake doors, concierge tests, presales: prototypes for a business.', ex: ['experiment-card'] },
      { slug: 'launch', title: 'Launch small, learn loud', min: 10, sum: 'Ten people, then a hundred, then a thousand.', ex: ['launch-plan'] },
    ],
    quiz: 'business',
  },
  {
    slug: 'life', n: 8, color: 'mint', title: 'Apply it: your life', verb: 'Life',
    level: 'Coach', track: 'life',
    blurb: 'Use the same tools on the biggest design problem you own: what to do with your one life.',
    lessons: [
      { slug: 'design-your-life', title: 'Your life is a design problem', min: 12, sum: 'There is no single right answer waiting to be found, and that is good news.' },
      { slug: 'where-you-are', title: 'Start where you are', min: 10, sum: 'A dashboard for health, work, play and love.', ex: ['life-dashboard'] },
      { slug: 'compass', title: 'Build a compass', min: 14, sum: 'Your view of work, your view of life, and whether they agree.', ex: ['compass'] },
      { slug: 'good-time-journal', title: 'Follow the energy', min: 10, sum: 'A journal that shows what actually engages you.', ex: ['good-time-journal'] },
      { slug: 'odyssey-plans', title: 'Three lives: odyssey plans', min: 14, sum: 'Design three very different next five years.', ex: ['odyssey-plans'] },
      { slug: 'prototype-your-life', title: 'Prototype your way forward', min: 12, sum: 'Try on a future with a conversation or a small experience.', ex: ['life-prototypes'] },
    ],
    quiz: 'life',
  },
  {
    slug: 'mastery', n: 9, color: 'navy', title: 'Mastery', verb: 'Master',
    level: 'Ph.D.',
    blurb: 'Apply it to anything, lead others through it, know its limits — and make it a habit for life.',
    lessons: [
      { slug: 'any-challenge', title: 'Apply it to anything', min: 12, sum: 'A recipe for whatever the world throws at you, in an hour, a day or a month.', ex: ['sprint-plan'] },
      { slug: 'teams-and-facilitation', title: 'Lead other people through it', min: 12, sum: 'Radical collaboration, running a session, and giving feedback that helps.' },
      { slug: 'eight-abilities', title: 'Beyond the process: eight abilities', min: 12, sum: 'What the d.school teaches now that the hexagons are training wheels.', ex: ['abilities'] },
      { slug: 'limits-and-critiques', title: 'Limits, critiques and responsibility', min: 12, sum: 'Where design thinking falls short, and how to practice it honestly.' },
      { slug: 'daily-practice', title: 'Make it a practice', min: 10, sum: 'Thirty days of small reps that change how you see.', ex: ['practice-plan'] },
      { slug: 'capstone', title: 'Capstone: defend your thesis', min: 20, sum: 'Run a full cycle on your own challenge, tell the story, and graduate.', ex: ['capstone'] },
    ],
    quiz: 'mastery',
  },
]

export const LEVELS = [
  { name: 'Novice', at: 0, note: 'You have arrived. That is the hard part.' },
  { name: 'Apprentice', at: 0.15, note: 'You know the modes and you have talked to real people.' },
  { name: 'Practitioner', at: 0.4, note: 'You have gone from insight to something you can test.' },
  { name: 'Coach', at: 0.68, note: 'You can point the process at a business or a life.' },
  { name: 'Ph.D.', at: 1, note: 'Practised, Human-centred Doer. You can run this on anything.' },
]

export const ALL_LESSONS = STAGES.flatMap((s) =>
  s.lessons.map((l) => ({ ...l, stage: s.slug, id: `${s.slug}/${l.slug}`, color: s.color, stageTitle: s.title, stageN: s.n })),
)

export const findStage = (slug) => STAGES.find((s) => s.slug === slug)
export const findLesson = (id) => ALL_LESSONS.find((l) => l.id === id)

export function neighbours(id) {
  const i = ALL_LESSONS.findIndex((l) => l.id === id)
  return { prev: ALL_LESSONS[i - 1] || null, next: ALL_LESSONS[i + 1] || null }
}

export function progressOf(lessonsDone) {
  const done = ALL_LESSONS.filter((l) => lessonsDone[l.id]).length
  const pct = done / ALL_LESSONS.length
  let level = LEVELS[0]
  for (const lv of LEVELS) if (pct >= lv.at) level = lv
  return { done, total: ALL_LESSONS.length, pct, level }
}

export const TOTAL_MINUTES = ALL_LESSONS.reduce((a, l) => a + l.min, 0)
