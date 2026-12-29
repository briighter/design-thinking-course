// The workbook. Every exercise is plain data so the same definition can render
// three ways: inline in a lesson, in the online workbook, and on the printable PDF.
//
// Field types: text · area · list · table · quad · madlib · scale · check · board · choice

export const EXERCISES = [
  // ── Orientation ────────────────────────────────────────────────────────
  {
    id: 'baseline', stage: 'start', title: 'Your starting line', time: '5 min',
    why: 'You will fill this in again at the end. The difference is the point.',
    steps: ['Answer fast. First instinct, no polishing.', 'Nobody sees this but you.'],
    fields: [
      { id: 'conf', type: 'scale', label: 'Right now, how true is each statement? (0 = not at all, 10 = completely)', items: [
        { id: 'creative', label: 'I am a creative person' },
        { id: 'ideas', label: 'I can come up with lots of ideas' },
        { id: 'strangers', label: 'I can learn from strangers' },
        { id: 'unfinished', label: 'I can show unfinished work' },
        { id: 'ambiguity', label: 'I am okay not knowing the answer yet' },
      ] },
      { id: 'fear', type: 'area', label: 'What holds you back from trying creative things?', ph: 'e.g. “I can’t draw”, “someone has already done it”, “I’ll look stupid”…', rows: 3 },
      { id: 'want', type: 'area', label: 'What do you want to be able to do when you finish this course?', ph: 'Be specific. A business? A decision? A skill?', rows: 3 },
    ],
  },
  {
    id: 'mindset-check', stage: 'start', title: 'Mindset check', time: '10 min',
    why: 'Mindsets are behaviours. This finds the one you will practise first.',
    steps: ['Rate how naturally each mindset comes to you today.', 'Pick the lowest one and write one tiny thing you will do this week to practise it.'],
    fields: [
      { id: 'rate', type: 'scale', label: 'How naturally does this come to you? (0 = never, 10 = it’s how I already work)', items: [
        { id: 'show', label: 'Show, don’t tell' },
        { id: 'human', label: 'Focus on human values' },
        { id: 'clarity', label: 'Craft clarity' },
        { id: 'experiment', label: 'Embrace experimentation' },
        { id: 'process', label: 'Be mindful of process' },
        { id: 'action', label: 'Bias toward action' },
        { id: 'collab', label: 'Radical collaboration' },
      ] },
      { id: 'pick', type: 'text', label: 'The mindset I will practise first', ph: 'e.g. Bias toward action' },
      { id: 'rep', type: 'area', label: 'One tiny thing I will do this week to practise it', ph: 'e.g. Show my half-finished plan to a colleague by Wednesday instead of polishing it.', rows: 2 },
    ],
  },
  {
    id: 'thirty-circles', stage: 'start', title: 'Thirty circles', time: '3 min + reflection', timer: 3,
    why: 'A three-minute test of fluency (how many) and flexibility (how different).',
    steps: ['Open the Creative Gym for a drawing canvas, or draw 30 circles on paper.', 'Set the timer for 3 minutes. Turn as many circles as you can into recognisable things: a clock, a pizza, a planet.', 'Stop when the timer stops. Then answer below.'],
    link: { to: '/gym', label: 'Open the 30 circles canvas' },
    fields: [
      { id: 'count', type: 'text', label: 'How many circles did you fill?', ph: 'e.g. 11' },
      { id: 'notice', type: 'area', label: 'What did you notice about how you worked?', ph: 'Did you edit yourself? Did you make variations on a theme (ball, ball, ball)? Did you break a “rule” like joining two circles?', rows: 3 },
      { id: 'rule', type: 'area', label: 'What rules did you assume that nobody gave you?', ph: 'e.g. one drawing per circle, stay inside the lines…', rows: 2 },
    ],
  },
  {
    id: 'crash-course', stage: 'start', title: 'Crash course: redesign the gift-giving experience', time: '60–90 min',
    why: 'One complete lap of the process, with a partner, before you know the theory.',
    steps: ['Find one person for about 20 minutes: in person or on a call.', 'Your mission: redesign the gift-giving experience for them. Not a gift. The experience of giving one.', 'Follow the prompts in order. Use a timer and keep moving. Rough is right.'],
    fields: [
      { id: 'who', type: 'text', label: 'My partner', ph: 'First name is enough' },
      { id: 'interview', type: 'area', label: '1 · Interview (8 min). Ask about the last time they gave a gift. Notes:', ph: 'Who was it for? How did they decide? What was hard? How did it feel when it was opened?', rows: 5 },
      { id: 'dig', type: 'area', label: '2 · Dig deeper (6 min). Follow what surprised you. Ask “why?” a lot. Notes:', ph: 'Stories, feelings, the moment something went wrong or right.', rows: 5 },
      { id: 'needs', type: 'list', label: '3 · Capture findings (3 min). Needs: things they are trying to do (use verbs)', n: 4, ph: 'e.g. to show she really knows her brother' },
      { id: 'insights', type: 'list', label: 'Insights: new learnings about their feelings and worldview', n: 3, ph: 'e.g. the gift is proof of attention, not of money' },
      { id: 'pov', type: 'madlib', label: '4 · Define the problem (3 min)', parts: [{ id: 'name', ph: 'name / description' }, ' needs a way to ', { id: 'need', ph: 'their need (a verb)' }, ' because (or “but”, or “surprisingly”) ', { id: 'insight', ph: 'your insight' }, '.'] },
      { id: 'ideas', type: 'list', label: '5 · Ideate (5 min). Sketch at least five radical ways to meet that need. Describe them here:', n: 6, ph: 'Wild is welcome' },
      { id: 'react', type: 'area', label: '6 · Share your sketches and capture feedback (8 min). Listen, don’t sell.', ph: 'What did they light up at? What fell flat? What did you learn about them?', rows: 4 },
      { id: 'new', type: 'area', label: '7 · Reflect and generate a new solution (3 min). Describe (and sketch) one big idea.', rows: 3 },
      { id: 'build', type: 'area', label: '8 · Build it (10 min). Make something they can interact with: paper, tape, objects on the table. What did you make?', rows: 3 },
      { id: 'grid', type: 'quad', label: '9 · Test it with your partner and capture feedback (8 min)', cols: 2, cells: [
        { id: 'worked', label: '+ What worked' }, { id: 'improve', label: '△ What could be improved' },
        { id: 'questions', label: '? Questions' }, { id: 'ideas', label: '! Ideas' },
      ] },
      { id: 'reflect', type: 'area', label: '10 · Reflect. What surprised you about working this way?', ph: 'How did it feel to show something unfinished? What would you do differently next lap?', rows: 3 },
    ],
  },

  // ── Frame ──────────────────────────────────────────────────────────────
  {
    id: 'bug-list', stage: 'frame', title: 'Bug list', time: '15 min now, then all week',
    why: 'A running list of things that bug you (and other people) is raw material for challenges.',
    steps: ['Set a timer for ten minutes and list everything that annoyed you, slowed you down or made you improvise in the last few days.', 'Listen for other people’s bugs too: “I hate when…”, “why can’t it just…”, “I always end up…”.', 'Keep adding all week. Star the ones that keep coming back.'],
    timer: 10,
    fields: [
      { id: 'bugs', type: 'table', label: 'My bug list', cols: ['What bugged someone (me or them)', 'Where / when', 'The workaround people use'], rows: 10 },
      { id: 'stars', type: 'list', label: 'Three bugs I keep thinking about', n: 3 },
    ],
    example: {
      biz: '“Night-shift nurses on my sister’s ward eat from the vending machine at 3am. Workaround: one of them batch-cooks and sells boxes from her car.”',
      life: '“Every Sunday night I feel dread. Workaround: I scroll job listings for an hour and then close the tab.”',
    },
  },
  {
    id: 'challenge-picker', stage: 'frame', title: 'Pick your challenge', time: '20 min',
    why: 'You will carry one challenge through the whole course. Choose one you will not get bored of.',
    steps: ['List up to five candidate challenges. Mix it up: a business itch, a life question, something in your community or job.', 'Score each from 1 to 5 on the four tests.', 'Pick one. Not the “best” one. The one you will actually go and talk to people about this week.'],
    fields: [
      { id: 'cands', type: 'table', label: 'Candidates', cols: ['Challenge', 'I care (1–5)', 'Real people I can reach (1–5)', 'I can try things (1–5)', 'Answer isn’t obvious (1–5)'], rows: 5 },
      { id: 'track', type: 'choice', label: 'Which track fits your pick?', options: ['A business or product idea', 'My life or career', 'Something else (work, community, family, a cause)'] },
      { id: 'pick', type: 'area', label: 'The challenge I am taking through this course', ph: 'One or two sentences. It is allowed to change later.', rows: 2 },
    ],
    example: {
      biz: 'Improve how night-shift hospital workers eat during their shifts.',
      life: 'Work out what the next chapter of my working life could look like after eight years in accounting.',
    },
  },
  {
    id: 'design-brief', stage: 'frame', title: 'Design brief', time: '25 min',
    why: 'A one-page brief keeps you honest about what you know, what you are guessing, and where to start.',
    steps: ['Write the challenge as a question starting “How might I/we…”.', 'Check the scope: can you imagine at least five different kinds of answer? Can you start this week? If not, climb the ladder (ask “why?”) or step down it (ask “how?”).', 'Be ruthless about the difference between what you know and what you assume.'],
    fields: [
      { id: 'hmw', type: 'text', label: 'My challenge, as a question', ph: 'How might we… for… so that…?' },
      { id: 'who', type: 'area', label: 'Who is at the centre of this? Who else is involved?', ph: 'Be specific: “night-shift nurses at city hospitals”, not “healthcare workers”.', rows: 2 },
      { id: 'why', type: 'area', label: 'Why does it matter, to them and to me?', rows: 2 },
      { id: 'know', type: 'quad', label: 'Knowns and unknowns', cols: 2, cells: [
        { id: 'know', label: 'What I know (evidence)', hint: 'Things I have seen or been told directly' },
        { id: 'assume', label: 'What I am assuming', hint: 'Things I believe but have not checked' },
        { id: 'unknown', label: 'What I don’t know', hint: 'Questions I need people to answer' },
        { id: 'limits', label: 'Constraints', hint: 'Time, money, access, things that cannot change' },
      ] },
      { id: 'people', type: 'list', label: 'Five people I could learn from in the next seven days', n: 5, ph: 'Name, and how I will reach them' },
      { id: 'success', type: 'area', label: 'What would success look like in four weeks?', ph: 'Not “launch”. Something like: “I have tested one rough idea with three real people.”', rows: 2 },
    ],
    example: {
      biz: 'How might we help night-shift nurses eat a proper meal on shift, so they finish work with energy left?',
      life: 'How might I find work that uses my head for numbers but leaves me energised instead of drained?',
    },
  },

  // ── Empathize ──────────────────────────────────────────────────────────
  {
    id: 'observe', stage: 'empathize', title: 'What – How – Why observation', time: '45 min',
    why: 'Moves you from plain seeing to informed guesses about what matters to people.',
    steps: ['Go where your challenge lives. Watch for 20 to 30 minutes without interrupting (or study five photos you take there).', 'What: write down only what you can see. No adjectives, no judgement.', 'How: how are they doing it? With effort, hurry, pleasure, a workaround?', 'Why: guess at why. These guesses are hypotheses to test in interviews, not conclusions.'],
    fields: [
      { id: 'where', type: 'text', label: 'Where and when I observed', ph: 'e.g. Ward 6 staff room, Tuesday 2:30am' },
      { id: 'whw', type: 'table', label: 'Observations', cols: ['WHAT are they doing? (facts)', 'HOW are they doing it? (manner, emotion)', 'WHY might they be doing it this way? (guess)'], rows: 6 },
      { id: 'workarounds', type: 'list', label: 'Workarounds, hacks and improvised fixes I spotted', n: 3 },
      { id: 'surprise', type: 'area', label: 'What surprised me?', rows: 2 },
    ],
    example: {
      biz: 'WHAT: nurse eats standing at the counter, phone propped on the kettle. HOW: fast, eyes on the corridor. WHY (guess): she doesn’t feel allowed to be “off”, so sitting down feels like a risk.',
      life: 'WHAT: I rewrote the quarterly deck three times. HOW: happily, lost track of time. WHY (guess): I like explaining numbers to people more than producing them.',
    },
  },
  {
    id: 'interview-guide', stage: 'empathize', title: 'Interview guide', time: '30 min',
    why: 'Ten minutes of preparation is the difference between a chat and an empathy interview.',
    steps: ['Brainstorm every question you could ask. Then group them into themes and put them in a sensible order.', 'Rewrite closed questions (“Do you…?”) as invitations to tell a story (“Tell me about the last time…”).', 'Plan the arc: introduce, build rapport, evoke stories, explore emotions, question statements, thank and wrap up.'],
    fields: [
      { id: 'who', type: 'table', label: 'Who I will talk to (aim for 3–5, including one “extreme”)', cols: ['Person', 'Why them', 'When / how'], rows: 5 },
      { id: 'intro', type: 'area', label: 'How I will introduce myself and the conversation', ph: '“I’m trying to learn about… There are no right answers. I’m not selling anything. Is it okay if I take notes?”', rows: 2 },
      { id: 'warm', type: 'list', label: 'Warm-up questions (easy, about them)', n: 2, ph: 'e.g. How long have you been on nights?' },
      { id: 'stories', type: 'list', label: 'Story questions (“Tell me about the last time…”, “Walk me through…”)', n: 5 },
      { id: 'feel', type: 'list', label: 'Feeling questions (“How did that feel?”, “Why was that important?”)', n: 3 },
      { id: 'show', type: 'text', label: 'Something I can ask them to show me', ph: 'e.g. “Could you show me what’s in your bag right now?”' },
    ],
    example: {
      biz: '“Walk me through your last night shift from the moment you left home, and tell me whenever food came into it.”',
      life: '“Tell me about a day in the last year when you came home from work buzzing. What happened?”',
    },
  },
  {
    id: 'interview-notes', stage: 'empathize', title: 'Interview notes', time: '30–45 min per person',
    why: 'Capture their words, not your summary. Quotes are the raw material for insight.',
    steps: ['Take notes during the interview or straight after. Write what they said in their own words.', 'Note what you saw as well: tone, hesitation, what made them laugh or go quiet.', 'Fill in one row per person. Add more people in the last box or on paper.'],
    fields: [
      { id: 'people', type: 'table', label: 'People I talked to', cols: ['Who (and one line about them)', 'Stories and quotes, word for word', 'What I noticed (emotion, contradiction, workaround)'], rows: 4 },
      { id: 'quote', type: 'list', label: 'The quotes I can’t stop thinking about', n: 4, ph: '“…”' },
      { id: 'tension', type: 'area', label: 'Contradictions: where what people said didn’t match what they did', rows: 2 },
      { id: 'more', type: 'area', label: 'Anything else worth keeping', rows: 2 },
    ],
  },
  {
    id: 'extremes', stage: 'empathize', title: 'Extremes and analogies', time: '20 min to plan',
    why: 'People at the edges show needs in bold type. Other worlds show solutions you would never invent.',
    steps: ['Name the “extreme users” of your challenge: people who do it far more, far less, or far differently than most.', 'Name two analogous settings: places with a similar feeling or need but a different context.', 'Choose one of each to go and learn from, and one way to live the problem yourself.'],
    fields: [
      { id: 'extreme', type: 'table', label: 'Extreme users', cols: ['Who', 'What makes them extreme', 'What I might learn'], rows: 3 },
      { id: 'analog', type: 'table', label: 'Analogous settings', cols: ['The quality I’m interested in (e.g. “calm under pressure”)', 'Where else that happens', 'What I could borrow'], rows: 3 },
      { id: 'immerse', type: 'area', label: 'How I will experience the problem first-hand', ph: 'e.g. Stay up for one night shift and eat only what’s available at 3am.', rows: 2 },
    ],
    example: {
      biz: 'Extreme: the nurse who has never once bought food at work in 12 years. Analogy: how long-haul flight crews and night-time truck drivers eat.',
      life: 'Extreme: someone who changed careers at 50; someone who has had the same job for 30 years and loves it. Analogy: how athletes decide when to change sport or retire.',
    },
  },
  {
    id: 'empathy-map', stage: 'empathize', title: 'Empathy map', time: '30 min',
    why: 'Sorts what you gathered into what was said and done (observable) and what was thought and felt (inferred).',
    steps: ['Do one map per person, or one for a composite of several people.', 'Say and Do come from your notes. Think and Feel are your inferences: look at body language, tone and word choice.', 'Then look across the four boxes for needs (verbs) and for surprises.'],
    fields: [
      { id: 'who', type: 'text', label: 'Who is this map about?', ph: 'e.g. Priya, 29, ICU nurse, three years on nights' },
      { id: 'map', type: 'quad', label: 'Empathy map', cols: 2, cells: [
        { id: 'say', label: 'Say', hint: 'Quotes and defining words' }, { id: 'think', label: 'Think', hint: 'What might they be thinking? Beliefs?' },
        { id: 'do', label: 'Do', hint: 'Actions and behaviours you saw or heard about' }, { id: 'feel', label: 'Feel', hint: 'Emotions you can infer' },
      ] },
      { id: 'needs', type: 'list', label: 'Needs (verbs: things they are trying to do)', n: 4, ph: 'needs to…' },
      { id: 'insights', type: 'list', label: 'Insights (surprising things you now understand)', n: 3 },
    ],
    example: {
      biz: 'SAY: “I just grab whatever.” DO: brings a full lunchbox, eats two bites. THINK: “If I sit down, something will go wrong.” FEEL: guilty when resting. NEED: to feel off-duty for ten minutes without feeling she is abandoning her patients.',
      life: 'SAY: “The job’s fine.” DO: volunteers for every training session he can run. THINK: “It’s too late to start again.” FEEL: alive when teaching, flat at month-end. NEED: to explain and coach, not just reconcile.',
    },
  },

  // ── Define ─────────────────────────────────────────────────────────────
  {
    id: 'saturate-group', stage: 'define', title: 'Saturate and group', time: '45 min',
    why: 'Putting every observation on its own note lets patterns appear that you would never see in a notebook.',
    steps: ['One thought per note: a quote, an observation, a feeling. Add notes until your notebook is empty.', 'Move notes that feel related next to each other. Don’t name groups too early.', 'Name each cluster with a full sentence that says something (“Rest feels like a risk”), not a category (“Breaks”).'],
    fields: [
      { id: 'board', type: 'board', label: 'My wall of notes', hint: 'Add a note for each observation or quote. Change colours to mark clusters.' },
      { id: 'themes', type: 'table', label: 'Themes', cols: ['Theme (as a sentence)', 'Evidence: notes and quotes that belong here', 'So what?'], rows: 5 },
      { id: 'tensions', type: 'area', label: 'Tensions and contradictions between themes', ph: 'e.g. They want healthy food but choose whatever is fastest.', rows: 2 },
    ],
  },
  {
    id: 'journey-map', stage: 'define', title: 'Journey map', time: '40 min',
    why: 'Laying an experience out in time shows where it breaks, and where the feeling changes.',
    steps: ['Pick one person and one concrete episode (a specific shift, a specific Monday).', 'List the steps before, during and after. Smaller steps than you think.', 'For each step note what they do, think and feel. Mark the highs and lows from −2 to +2.'],
    fields: [
      { id: 'who', type: 'text', label: 'Whose journey, and which episode?', ph: 'e.g. Priya’s Tuesday night shift, 7pm to 8am' },
      { id: 'steps', type: 'table', label: 'The journey', cols: ['Step', 'Doing', 'Thinking / feeling', 'High or low (−2 to +2)', 'Opportunity'], rows: 8 },
      { id: 'low', type: 'area', label: 'The lowest moment, and what is really going on there', rows: 2 },
      { id: 'high', type: 'area', label: 'The best moment, and what makes it good', rows: 2 },
    ],
  },
  {
    id: 'needs-ladder', stage: 'define', title: 'Why–How ladder', time: '20 min',
    why: 'Climbing “why?” finds the deeper need; stepping down “how?” finds something you can act on.',
    steps: ['Start with one concrete need you heard, in the middle of the ladder.', 'Ask “why?” and write the answer above. Ask again. Stop when you reach something universal (“to feel safe”).', 'From the middle, ask “how?” and write the answers below.', 'Circle the rung that is meaningful and still actionable.'],
    fields: [
      { id: 'ladder', type: 'list', label: 'Ladder (top = most abstract “why”, bottom = most concrete “how”)', n: 6, labels: ['WHY ↑↑↑ (most abstract)', 'WHY ↑↑', 'WHY ↑', 'START: a need I heard', 'HOW ↓', 'HOW ↓↓ (most concrete)'] },
      { id: 'rung', type: 'text', label: 'The rung I will design for', ph: 'A need that is deep enough to matter and concrete enough to act on' },
      { id: 'verbs', type: 'list', label: 'Other needs worth remembering (verbs, not solutions)', n: 4, ph: 'needs to…' },
    ],
    example: {
      biz: 'Start: “needs to eat quickly”. Why? To get back to the ward. Why? To not let patients or colleagues down. Why? To feel she is a good nurse. How? Food she can eat one-handed in the corridor; a protected ten-minute break that someone else covers.',
      life: 'Start: “needs a job with less month-end”. Why? To have energy left over. Why? To spend it on things that matter. How? Work with a different rhythm; shift the mix of tasks in the current job.',
    },
  },
  {
    id: 'pov', stage: 'define', title: 'Point of view', time: '30 min',
    why: 'Your POV is the problem you are choosing to solve. It should feel a little surprising.',
    steps: ['Write three different POVs from the same research, each built on a different insight.', 'Check each one: is the user a specific person? Is the need a verb, not a solution? Is the insight something you could not have written before your research?', 'Read them aloud. Choose the one that makes you want to start designing immediately.'],
    fields: [
      { id: 'pov1', type: 'madlib', label: 'POV 1', parts: [{ id: 'user', ph: 'a specific, vivid user' }, ' needs a way to ', { id: 'need', ph: 'need (verb)' }, ' because ', { id: 'insight', ph: 'surprising insight' }, '.'] },
      { id: 'pov2', type: 'madlib', label: 'POV 2', parts: [{ id: 'user', ph: 'user' }, ' needs a way to ', { id: 'need', ph: 'need (verb)' }, ' because ', { id: 'insight', ph: 'insight' }, '.'] },
      { id: 'pov3', type: 'madlib', label: 'POV 3', parts: [{ id: 'user', ph: 'user' }, ' needs a way to ', { id: 'need', ph: 'need (verb)' }, ' because ', { id: 'insight', ph: 'insight' }, '.'] },
      { id: 'check', type: 'check', label: 'Checklist for my chosen POV', items: ['It is about a specific person, not a demographic', 'The need is a verb, and I can imagine many ways to meet it', 'The insight came from my research and would surprise an outsider', 'It does not contain a solution', 'It makes me want to start generating ideas'] },
      { id: 'final', type: 'area', label: 'My chosen point of view', rows: 2 },
    ],
    example: {
      biz: 'A conscientious ICU nurse on nights needs a way to feel properly off-duty for ten minutes because, to her, resting where patients might need her feels like abandoning them, so she never really eats.',
      life: 'A mid-career accountant who lights up when teaching needs a way to try out “explaining” work without quitting, because he believes changing direction means starting from zero.',
    },
  },
  {
    id: 'hmw', stage: 'define', title: '“How might we” questions', time: '20 min', timer: 10,
    why: 'Each HMW is a small door into your POV. More doors, more ideas.',
    steps: ['Put your POV at the top. Set the timer for ten minutes.', 'Write at least ten HMW questions using the prompts in the lesson: amp up the good, remove the bad, explore the opposite, question an assumption, use an analogy, change the status quo.', 'Star three that are narrow enough to spark specific ideas and broad enough to allow wild ones.'],
    fields: [
      { id: 'pov', type: 'area', label: 'My POV', rows: 2 },
      { id: 'hmws', type: 'list', label: 'How might we…', n: 12, ph: 'How might we…' },
      { id: 'top', type: 'list', label: 'My three best HMWs to brainstorm on', n: 3, ph: 'How might we…' },
    ],
    example: {
      biz: 'HMW make a ten-minute break feel like part of good nursing? HMW let the ward “hold” her patients while she eats? HMW make the meal come to her? HMW make a night shift feel like a long-haul flight, with service?',
      life: 'HMW let him teach for an afternoon, next week? HMW make a career change feel like an addition, not a restart? HMW find people who already made this jump and borrow their route?',
    },
  },

  // ── Ideate ─────────────────────────────────────────────────────────────
  {
    id: 'brainstorm', stage: 'ideate', title: 'Brainstorm: 50 ideas', time: '30 min', timer: 15,
    why: 'Fluency first. You cannot choose a great idea from a list of four.',
    steps: ['Write one HMW at the top. Warm up for two minutes (try a rep in the Creative Gym).', 'Set the timer for 15 minutes. One idea per line, headline style. Do not judge, explain or fix.', 'When you stall, add a constraint: What if it had to be free? What would a five-year-old do? What would Disney do? What if it were illegal not to?', 'Aim for 50. Keep going past the obvious ones.'],
    fields: [
      { id: 'hmw', type: 'text', label: 'The HMW I am brainstorming on', ph: 'How might we…' },
      { id: 'ideas', type: 'list', label: 'Ideas (no judging: aim for 50)', n: 20, more: 10, ph: 'idea' },
      { id: 'wild', type: 'text', label: 'The wildest idea on the list', ph: 'The one that made you laugh or wince' },
    ],
  },
  {
    id: 'crazy-eights', stage: 'ideate', title: 'Crazy 8s', time: '10 min', timer: 8,
    why: 'Eight sketches in eight minutes: too fast for your inner critic to keep up.',
    steps: ['Fold a sheet of paper into eight panels (or print the workbook page).', 'Set the timer for eight minutes. One sketch per panel, one minute each. Stick figures and boxes are perfect.', 'Each panel must be a different idea, or a very different version of one idea.', 'Afterwards, give each sketch a headline below.'],
    paper: true,
    fields: [
      { id: 'panels', type: 'list', label: 'A headline for each of my eight sketches', n: 8, ph: 'sketch headline' },
      { id: 'fav', type: 'area', label: 'Which panel has the most energy? Why?', rows: 2 },
    ],
  },
  {
    id: 'select-ideas', stage: 'ideate', title: 'Select: three kinds of winners', time: '20 min',
    why: 'Picking only the “sensible” idea throws away the innovation. Carry three kinds forward.',
    steps: ['Read every idea once more. Cluster near-duplicates.', 'Vote three ways: the rational choice, the most likely to delight, and the long shot.', 'For each winner, write what excites you and what you would need to learn.'],
    fields: [
      { id: 'picks', type: 'table', label: 'My selections', cols: ['Category', 'Idea', 'Why it excites me', 'What I would need to learn first'], rows: 3, firstCol: ['The rational choice', 'Most likely to delight', 'The long shot'] },
      { id: 'dfv', type: 'table', label: 'Quick lens check (1–5 each)', cols: ['Idea', 'Desirable: do people want it?', 'Feasible: can it be done?', 'Viable: can it last?'], rows: 3 },
      { id: 'go', type: 'text', label: 'The idea I will prototype first', ph: 'You can prototype more than one' },
    ],
  },
  {
    id: 'concept-card', stage: 'ideate', title: 'Concept card', time: '20 min',
    why: 'One card that explains the idea to someone who was not in the room.',
    steps: ['Give the idea a name and a one-line pitch.', 'Sketch it on paper: the key moment of use, not every feature.', 'Tie it back to your person and their need.'],
    paper: true,
    fields: [
      { id: 'name', type: 'text', label: 'Idea name' },
      { id: 'pitch', type: 'text', label: 'One-line pitch', ph: 'It’s a … for … that …' },
      { id: 'for', type: 'text', label: 'Who it is for, and the need it meets' },
      { id: 'how', type: 'list', label: 'How it works, in three steps', n: 3 },
      { id: 'magic', type: 'area', label: 'The magic moment', ph: 'The instant your person feels the difference', rows: 2 },
      { id: 'unknown', type: 'area', label: 'The biggest thing I don’t know yet', rows: 2 },
    ],
    example: {
      biz: '“Covered Ten”: a ward ritual where a colleague takes your pager for ten minutes and a hot bowl is waiting in the staff room. It’s a break you are handed, not one you take.',
      life: '“Teach one thing”: run a one-hour spreadsheet clinic for a local charity next month, to feel what teaching work is like before deciding anything.',
    },
  },

  // ── Prototype ──────────────────────────────────────────────────────────
  {
    id: 'assumptions', stage: 'prototype', title: 'Assumption map', time: '25 min',
    why: 'Every idea rests on guesses. Find the one that would sink it, and test that first.',
    steps: ['Finish the sentence “For this idea to work, it must be true that…” at least eight times.', 'Rate each: how important is it (if false, is the idea dead?), and how sure are you (what evidence do you have)?', 'The assumption that is most important and least certain is what your first prototype must test.'],
    fields: [
      { id: 'list', type: 'table', label: 'For this idea to work, it must be true that…', cols: ['Assumption', 'If wrong, how bad? (1–5)', 'How sure am I? (1–5)', 'Evidence I have'], rows: 8 },
      { id: 'risk', type: 'area', label: 'My riskiest assumption', ph: 'Important and uncertain', rows: 2 },
      { id: 'question', type: 'text', label: 'So the question my prototype must answer is…', ph: 'Will… ? Do… ? Can… ?' },
    ],
    example: {
      biz: 'Riskiest: nurses will actually hand over their pager for ten minutes. If they won’t, nothing else matters. Question: will a nurse accept a covered break when it is offered?',
      life: 'Riskiest: I would enjoy teaching when it is the job, not a break from the job. Question: do I still feel energised after preparing and running a full session for strangers?',
    },
  },
  {
    id: 'prototype-plan', stage: 'prototype', title: 'Prototype plan', time: '15 min',
    why: 'Decide what you are building, for whom, and how you will know what you learned, before you pick up the scissors.',
    steps: ['Choose the lowest-fidelity form that can answer your question.', 'Decide what the person will actually do with it.', 'Write down what you expect to happen. You can only be surprised if you made a prediction.'],
    fields: [
      { id: 'q', type: 'text', label: 'The question I am testing' },
      { id: 'type', type: 'choice', label: 'The kind of prototype', options: ['Sketch or paper prototype', 'Storyboard', 'Role-play / bodystorm', 'Physical mock-up', 'Wizard of Oz (fake the back end)', 'Concierge (do it by hand)', 'Fake door / landing page', 'Conversation or experience (life design)'] },
      { id: 'what', type: 'area', label: 'What I will make, and the materials I need', rows: 2 },
      { id: 'who', type: 'text', label: 'Who I will test it with, and when' },
      { id: 'do', type: 'area', label: 'What they will do with it', ph: 'Give them a task, not a tour.', rows: 2 },
      { id: 'predict', type: 'area', label: 'What I predict will happen', rows: 2 },
      { id: 'time', type: 'text', label: 'My time limit for building', ph: 'e.g. 45 minutes' },
    ],
  },
  {
    id: 'storyboard', stage: 'prototype', title: 'Storyboard', time: '30 min',
    why: 'A story shows the experience over time, and reveals the gaps you have not designed yet.',
    steps: ['Six frames. Draw them on paper (stick figures are fine) and caption them here.', 'Start before your idea appears. End after it has changed something.', 'Show it to someone and ask them to tell the story back to you.'],
    paper: true,
    fields: [
      { id: 'frames', type: 'table', label: 'Six frames', cols: ['Frame', 'What happens (caption)', 'What the person feels'], rows: 6, firstCol: ['1 · The situation', '2 · The problem bites', '3 · They meet your idea', '4 · First use', '5 · The magic moment', '6 · Life after'] },
      { id: 'gaps', type: 'area', label: 'Gaps I noticed while drawing', ph: 'Where did you have to wave your hands?', rows: 2 },
    ],
  },
  {
    id: 'build-log', stage: 'prototype', title: 'Build log', time: '60 min',
    why: 'A quick record of what you made and what building it taught you.',
    steps: ['Set a hard time limit and start with your hands, not a plan.', 'Stop when it is good enough to get a reaction. Then stop.', 'Take a photo. Write down what building it taught you: you always learn something before anyone else sees it.'],
    timer: 45,
    fields: [
      { id: 'made', type: 'area', label: 'What I built (and where the photo is)', rows: 2 },
      { id: 'took', type: 'text', label: 'How long it took' },
      { id: 'learned', type: 'area', label: 'What I learned just by building it', rows: 3 },
      { id: 'cut', type: 'area', label: 'What I left out on purpose', rows: 2 },
    ],
  },

  // ── Test ───────────────────────────────────────────────────────────────
  {
    id: 'test-plan', stage: 'test', title: 'Test plan and script', time: '20 min',
    why: 'A script keeps you from explaining, defending and selling: the three ways tests go wrong.',
    steps: ['Line up three to five people who resemble your user. One at a time.', 'Write the scenario and the task you will give them. Do not explain how the prototype works.', 'Decide what you will watch for. If you can, bring someone to take notes.'],
    fields: [
      { id: 'who', type: 'table', label: 'Testers', cols: ['Who', 'When / where', 'Done?'], rows: 5 },
      { id: 'context', type: 'area', label: 'Setting the scene (say this)', ph: '“Imagine it’s 3am on a busy shift. I’m going to hand you something. Do whatever you’d naturally do, and think out loud as you go. You can’t do anything wrong; we’re testing the idea, not you.”', rows: 3 },
      { id: 'task', type: 'area', label: 'The task I will give them', rows: 2 },
      { id: 'watch', type: 'list', label: 'What I will watch for', n: 4, ph: 'e.g. Where do they hesitate?' },
      { id: 'ask', type: 'list', label: 'Follow-up questions', n: 4, ph: 'e.g. What did you expect to happen there?' },
    ],
  },
  {
    id: 'feedback-grid', stage: 'test', title: 'Feedback capture grid', time: '15 min per round',
    why: 'Four boxes that keep feedback balanced and stop you hearing only what you hoped for.',
    steps: ['Fill it in during or right after each test.', 'Aim for something in every box. If “worked” is overflowing, you were probably selling.', 'Write what happened, not what you wish had happened.'],
    fields: [
      { id: 'grid', type: 'quad', label: 'Feedback grid', cols: 2, cells: [
        { id: 'worked', label: '+ Worked', hint: 'What they liked or what went smoothly' }, { id: 'change', label: '△ Could be improved', hint: 'Constructive criticism, confusion, friction' },
        { id: 'questions', label: '? Questions', hint: 'What they asked; what you now wonder' }, { id: 'ideas', label: '! Ideas', hint: 'New ideas the test sparked' },
      ] },
      { id: 'quotes', type: 'list', label: 'Quotes worth keeping', n: 3, ph: '“…”' },
      { id: 'surprise', type: 'area', label: 'What surprised me most? What did I predict that turned out wrong?', rows: 3 },
    ],
  },
  {
    id: 'iteration-plan', stage: 'test', title: 'Iteration plan', time: '20 min',
    why: 'Feedback is only useful if it changes what you do next.',
    steps: ['Look across your tests. What did you learn about the solution? About the person? About the problem itself?', 'Decide where to go back to: tweak the prototype, try a different idea, rewrite the POV, or do more empathy work.', 'Write the next smallest step and put a date on it.'],
    fields: [
      { id: 'learn', type: 'quad', label: 'What I learned', cols: 3, cells: [
        { id: 'solution', label: 'About the solution' }, { id: 'person', label: 'About the person' }, { id: 'problem', label: 'About the problem' },
      ] },
      { id: 'next', type: 'choice', label: 'Where I am going next', options: ['Refine this prototype and test again', 'Prototype a different idea', 'Back to ideation with a better HMW', 'Rewrite my POV: the problem moved', 'More empathy work: I need to understand more'] },
      { id: 'change', type: 'list', label: 'Three changes for the next version', n: 3 },
      { id: 'step', type: 'text', label: 'My next smallest step, and when', ph: 'e.g. Thursday: test v2 with two more nurses on the late shift.' },
    ],
  },
  {
    id: 'story', stage: 'test', title: 'Tell the story', time: '30 min',
    why: 'A good idea badly told goes nowhere. Stories make other people care enough to help.',
    steps: ['Build the story around one person and the change your idea makes for them.', 'Use the story spine to draft it in six sentences.', 'Practise it aloud until it takes under 90 seconds. Then tell it to someone and ask for “I like, I wish, what if”.'],
    fields: [
      { id: 'spine', type: 'list', label: 'Story spine', n: 6, labels: ['Once upon a time… (the person and their world)', 'Every day… (the problem as they live it)', 'Until one day… (what I noticed, the insight)', 'Because of that… (the idea)', 'Because of that… (what happened when people tried it)', 'Until finally… (the change, and what happens next)'] },
      { id: 'ask', type: 'text', label: 'What I am asking my audience to do', ph: 'One clear ask' },
      { id: 'iliwi', type: 'quad', label: 'Feedback on my story', cols: 3, cells: [{ id: 'like', label: 'I like…' }, { id: 'wish', label: 'I wish…' }, { id: 'whatif', label: 'What if…' }] },
    ],
  },

  // ── Business track ─────────────────────────────────────────────────────
  {
    id: 'opportunity-radar', stage: 'business', title: 'Opportunity radar', time: '45 min',
    why: 'Five lenses for hunting business ideas in places you already have access to.',
    steps: ['Spend a few minutes on each lens. Write real observations, not guesses.', 'Circle anything that shows up under more than one lens.', 'For your best signal, write an opportunity hypothesis.'],
    fields: [
      { id: 'lenses', type: 'table', label: 'Five lenses', cols: ['Lens', 'What I noticed this week', 'Who has this problem'], rows: 5, firstCol: ['Friction: complaints and “I hate when…”', 'Workarounds: spreadsheets, hacks, favours', 'Fresh eyes: what would look absurd to a stranger?', 'Leading edge: what do early adopters do that others will?', 'Intersection: where do two things I know collide?'] },
      { id: 'hyp', type: 'madlib', label: 'Opportunity hypothesis', parts: ['I believe ', { id: 'who', ph: 'a specific kind of person' }, ' struggles with ', { id: 'what', ph: 'situation' }, ' because ', { id: 'ev', ph: 'evidence I have seen' }, '. Today they cope by ', { id: 'work', ph: 'workaround' }, '.'] },
    ],
  },
  {
    id: 'business-sketch', stage: 'business', title: 'One-page business sketch', time: '40 min',
    why: 'Nine boxes that turn a desirable idea into a set of business guesses you can test.',
    steps: ['Fill every box in one sitting, quickly. Guesses are fine: this is a sketch.', 'Mark your shakiest guess in each row.', 'The shakiest box overall is where your next experiment goes.'],
    fields: [
      { id: 'grid', type: 'quad', label: 'Business sketch', cols: 3, cells: [
        { id: 'customer', label: 'Customer', hint: 'The specific person. Who pays, if different?' },
        { id: 'problem', label: 'Problem / need', hint: 'From your POV' },
        { id: 'alt', label: 'What they do today', hint: 'Your real competition' },
        { id: 'solution', label: 'Solution', hint: 'The smallest version that delivers the value' },
        { id: 'promise', label: 'Promise', hint: 'Why they would switch, in their words' },
        { id: 'channels', label: 'Channels', hint: 'How the first 10 customers find you' },
        { id: 'revenue', label: 'Revenue', hint: 'Who pays what, how often' },
        { id: 'costs', label: 'Costs', hint: 'What it takes to deliver one' },
        { id: 'edge', label: 'Unfair advantage', hint: 'What you know or have that is hard to copy' },
      ] },
      { id: 'math', type: 'area', label: 'Back-of-envelope: what would 100 customers look like?', ph: 'Price × customers × frequency − cost to serve. Is that worth your time?', rows: 3 },
      { id: 'shaky', type: 'text', label: 'The shakiest box' },
    ],
  },
  {
    id: 'experiment-card', stage: 'business', title: 'Experiment card', time: '20 min each',
    why: 'A business experiment is a prototype with a number attached.',
    steps: ['One card per experiment. Keep experiments small enough to run this week.', 'Set your pass mark before you see the results. Afterwards is cheating.', 'Measure what people do (sign up, pre-pay, come back), not what they say.'],
    fields: [
      { id: 'cards', type: 'table', label: 'Experiments', cols: ['We believe that…', 'To test it we will…', 'We will measure…', 'We are right if…', 'What happened'], rows: 3 },
      { id: 'learn', type: 'area', label: 'What we learned, and what we will do because of it', rows: 3 },
    ],
    example: {
      biz: 'We believe night nurses will pre-order a hot meal for their break. We will take orders by text for one ward for five nights and deliver by hand. We measure repeat orders. We are right if 8 of 20 nurses order at least twice.',
    },
  },
  {
    id: 'launch-plan', stage: 'business', title: 'Launch rings', time: '30 min',
    why: 'Launching in rings keeps mistakes small and learning fast.',
    steps: ['Plan three rings: 10 people you can talk to, 100 early adopters, then 1,000.', 'For each ring decide what you need to learn before moving outward.', 'Pick the one number that tells you people are getting value.'],
    fields: [
      { id: 'rings', type: 'table', label: 'Rings', cols: ['Ring', 'Who exactly', 'What I need to learn', 'I move on when…'], rows: 3, firstCol: ['Ring 1 · ten people', 'Ring 2 · one hundred', 'Ring 3 · one thousand'] },
      { id: 'metric', type: 'text', label: 'The one number that shows people are getting value', ph: 'e.g. meals re-ordered per nurse per week' },
      { id: 'rhythm', type: 'area', label: 'My rhythm for staying close to customers', ph: 'e.g. two customer conversations every week, forever.', rows: 2 },
    ],
  },

  // ── Life track ─────────────────────────────────────────────────────────
  {
    id: 'life-dashboard', stage: 'life', title: 'Health / Work / Play / Love dashboard', time: '15 min',
    why: 'You cannot know where you are going until you know where you are.',
    steps: ['Rate how full each gauge feels right now. There is no correct setting, and they will never all be full.', 'Write a sentence or two about each.', 'Notice which gauge you want to work on. That may be your design challenge.'],
    fields: [
      { id: 'g', type: 'scale', label: 'How full is each gauge? (0 = empty, 10 = full)', items: [{ id: 'health', label: 'Health (mind, body, spirit)' }, { id: 'work', label: 'Work (paid or not)' }, { id: 'play', label: 'Play (joy for its own sake)' }, { id: 'love', label: 'Love (people, community)' }] },
      { id: 'notes', type: 'quad', label: 'A few sentences on each', cols: 2, cells: [{ id: 'health', label: 'Health' }, { id: 'work', label: 'Work' }, { id: 'play', label: 'Play' }, { id: 'love', label: 'Love' }] },
      { id: 'focus', type: 'area', label: 'What do I notice? Is there a design problem I want to work on?', rows: 2 },
      { id: 'gravity', type: 'area', label: 'Is any of this a “gravity problem”: something I cannot act on and need to accept and design around?', rows: 2 },
    ],
  },
  {
    id: 'compass', stage: 'life', title: 'Workview and lifeview', time: '60 min',
    why: 'When what you do lines up with what you believe, you know which way is north.',
    steps: ['Workview: write for 30 minutes on what work is for. Why work? What makes work good or worthwhile? What do money, growth and service have to do with it?', 'Lifeview: write for 30 minutes on what gives life meaning. Why are we here? What is your relationship to others, to something larger? What matters most?', 'Read both. Where do they support each other? Where do they clash? Does one drive the other?'],
    fields: [
      { id: 'work', type: 'area', label: 'My workview', ph: 'What is work for?', rows: 8 },
      { id: 'life', type: 'area', label: 'My lifeview', ph: 'What gives life meaning?', rows: 8 },
      { id: 'coherence', type: 'quad', label: 'Putting them together', cols: 3, cells: [{ id: 'fit', label: 'Where they complement each other' }, { id: 'clash', label: 'Where they clash' }, { id: 'drive', label: 'Does one drive the other? How?' }] },
    ],
  },
  {
    id: 'good-time-journal', stage: 'life', title: 'Good Time Journal', time: '5 min a day for 2–3 weeks',
    why: 'Evidence about what actually engages and energises you beats guessing every time.',
    steps: ['Each day, log your main activities. Mark how engaged you were and whether the activity gave you energy or drained it.', 'Note any moments of flow: when time disappeared.', 'After a week, zoom in on the highs with AEIOU: Activities, Environments, Interactions, Objects, Users. What exactly made it good?'],
    fields: [
      { id: 'log', type: 'table', label: 'Activity log', cols: ['Day', 'Activity', 'Engagement (low / med / high / flow)', 'Energy (−2 to +2)', 'Notes'], rows: 12 },
      { id: 'aeiou', type: 'table', label: 'AEIOU on my best moments', cols: ['Lens', 'What was true when I was at my best?'], rows: 5, firstCol: ['Activities: what was I doing?', 'Environments: where was I?', 'Interactions: with whom or what, and how?', 'Objects: what tools or things?', 'Users: who else was there?'] },
      { id: 'patterns', type: 'area', label: 'Patterns and surprises', rows: 3 },
    ],
  },
  {
    id: 'odyssey-plans', stage: 'life', title: 'Odyssey plans: three lives', time: '60 min',
    why: 'You have more than one good life in you. Seeing three makes choosing easier, and less frightening.',
    steps: ['Life One: the thing you are already doing, or the idea you have had for a while, going well.', 'Life Two: what you would do if Life One suddenly disappeared.', 'Life Three: what you would do if money and what people think were no object.', 'For each: a six-word title, a five-year sketch, the questions it raises, and four gauges.'],
    fields: [
      { id: 'one', type: 'area', label: 'Life One: six-word title and the five-year sketch', ph: 'Year 1… Year 2… Include non-career things: where you live, who with, what you learn.', rows: 5 },
      { id: 'oneq', type: 'list', label: 'Questions Life One raises', n: 3 },
      { id: 'two', type: 'area', label: 'Life Two: six-word title and the five-year sketch', rows: 5 },
      { id: 'twoq', type: 'list', label: 'Questions Life Two raises', n: 3 },
      { id: 'three', type: 'area', label: 'Life Three: six-word title and the five-year sketch', rows: 5 },
      { id: 'threeq', type: 'list', label: 'Questions Life Three raises', n: 3 },
      { id: 'gauges', type: 'table', label: 'Gauges (0–10 each)', cols: ['Life', 'Resources: do I have what it takes?', 'I like it', 'Confidence', 'Coherence with my compass'], rows: 3, firstCol: ['One', 'Two', 'Three'] },
    ],
  },
  {
    id: 'life-prototypes', stage: 'life', title: 'Life prototypes', time: '20 min to plan',
    why: 'You cannot think your way into a new life. You can try small pieces of it.',
    steps: ['Take the questions your odyssey plans raised.', 'For each, find a prototype conversation (someone already living it: ask for their story, not a job) or a prototype experience (shadow, volunteer, a one-week project).', 'Book the first one today.'],
    fields: [
      { id: 'protos', type: 'table', label: 'Prototypes', cols: ['Question I want answered', 'Conversation or experience?', 'With whom / where', 'By when', 'What I learned'], rows: 5 },
      { id: 'team', type: 'list', label: 'My team: people I will share this with and ask for ideas', n: 3 },
      { id: 'first', type: 'text', label: 'The one I am booking today' },
    ],
  },

  // ── Mastery ────────────────────────────────────────────────────────────
  {
    id: 'sprint-plan', stage: 'mastery', title: 'Design sprint plan', time: '20 min',
    why: 'A plan for pointing the whole process at a new challenge, in the time you actually have.',
    steps: ['Name the challenge and the time box: an hour, a day, a week, a month.', 'Give each mode a share of the time. Empathy and testing always get people; never cut both.', 'Decide who else is in. Even one partner changes the work.'],
    fields: [
      { id: 'what', type: 'text', label: 'The challenge', ph: 'How might we…' },
      { id: 'box', type: 'choice', label: 'Time box', options: ['One hour', 'One day', 'One week', 'One month'] },
      { id: 'plan', type: 'table', label: 'Plan', cols: ['Mode', 'What I will do', 'With whom', 'Time'], rows: 5, firstCol: ['Empathize', 'Define', 'Ideate', 'Prototype', 'Test'] },
      { id: 'team', type: 'area', label: 'Who is on the team, and what does each person see that I don’t?', rows: 2 },
    ],
  },
  {
    id: 'abilities', stage: 'mastery', title: 'Eight abilities self-assessment', time: '15 min',
    why: 'The process was the training wheels. These abilities are what you were really building.',
    steps: ['Rate yourself honestly on each ability, using evidence from this course.', 'Pick one strength to lean on and one ability to grow.', 'Write the next project that would stretch it.'],
    fields: [
      { id: 'rate', type: 'scale', label: 'Where am I today? (0 = new to me, 10 = I could teach it)', items: [
        { id: 'ambiguity', label: 'Navigate ambiguity' }, { id: 'learn', label: 'Learn from others (people and contexts)' },
        { id: 'synth', label: 'Synthesize information' }, { id: 'experiment', label: 'Experiment rapidly' },
        { id: 'abstract', label: 'Move between concrete and abstract' }, { id: 'craft', label: 'Build and craft intentionally' },
        { id: 'communicate', label: 'Communicate deliberately' }, { id: 'design', label: 'Design your design work' },
      ] },
      { id: 'strength', type: 'text', label: 'My strongest ability, and the evidence' },
      { id: 'grow', type: 'text', label: 'The ability I will grow next' },
      { id: 'project', type: 'area', label: 'A project that would stretch it', rows: 2 },
    ],
  },
  {
    id: 'practice-plan', stage: 'mastery', title: '30-day practice plan', time: '15 min',
    why: 'Creative confidence is built in small reps. Plan them like training sessions.',
    steps: ['Choose one small daily rep (five minutes) and one weekly rep (an hour).', 'Attach each to something you already do, so it is hard to forget.', 'Tell one person what you are doing.'],
    fields: [
      { id: 'daily', type: 'text', label: 'My daily rep', ph: 'e.g. Add three bugs to my bug list on the train home.' },
      { id: 'weekly', type: 'text', label: 'My weekly rep', ph: 'e.g. One empathy conversation with someone I wouldn’t normally talk to.' },
      { id: 'when', type: 'text', label: 'When and where it happens' },
      { id: 'buddy', type: 'text', label: 'Who I am telling' },
      { id: 'log', type: 'check', label: 'Four-week tracker', items: ['Week 1 done', 'Week 2 done', 'Week 3 done', 'Week 4 done'] },
      { id: 'after', type: 'scale', label: 'After 30 days, rate these again (compare with your starting line)', items: [
        { id: 'creative', label: 'I am a creative person' }, { id: 'ideas', label: 'I can come up with lots of ideas' },
        { id: 'strangers', label: 'I can learn from strangers' }, { id: 'unfinished', label: 'I can show unfinished work' },
        { id: 'ambiguity', label: 'I am okay not knowing the answer yet' },
      ] },
    ],
  },
  {
    id: 'capstone', stage: 'mastery', title: 'Capstone: my thesis', time: '60 min to write up',
    why: 'Your “dissertation”: one challenge, taken all the way round, told honestly.',
    steps: ['Use what is already in your workbook. This is a summary, not new work.', 'Be honest about what did not work. Failed prototypes are evidence that you did it properly.', 'Share it with one person. Then collect your certificate.'],
    fields: [
      { id: 'challenge', type: 'text', label: 'The challenge I took on' },
      { id: 'people', type: 'area', label: 'Who I learned from, and the thing they taught me that I did not expect', rows: 3 },
      { id: 'pov', type: 'area', label: 'My point of view', rows: 2 },
      { id: 'ideas', type: 'area', label: 'How many ideas I generated, and the ones I carried forward', rows: 2 },
      { id: 'proto', type: 'area', label: 'What I built and tested, and with whom', rows: 3 },
      { id: 'learned', type: 'area', label: 'What testing taught me (including what failed)', rows: 3 },
      { id: 'next', type: 'area', label: 'What I will do next', rows: 2 },
      { id: 'changed', type: 'area', label: 'How I see things differently now', rows: 3 },
      { id: 'check', type: 'check', label: 'Graduation requirements', items: ['I talked to at least three real people', 'I wrote a point of view that surprised me', 'I generated at least 30 ideas', 'I built something and put it in front of someone', 'I changed my mind about something because of a test'] },
    ],
  },
]

export const EX_BY_ID = Object.fromEntries(EXERCISES.map((e) => [e.id, e]))
export const exercisesOf = (stage) => EXERCISES.filter((e) => e.stage === stage)
