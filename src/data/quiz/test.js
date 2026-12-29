export default [
  {
    q: 'Your tester picks up the prototype and asks, “So how does this work?” What is the best response?',
    o: [
      'Explain it clearly so the test can continue',
      'Give them a written instruction sheet',
      'Take it back and fix the prototype before continuing',
      '“What would you expect? Have a go and tell me what you are thinking.”',
    ],
    a: 3,
    why: 'Show, do not tell. Every explanation hides a problem you came to find. Their expectation is the data.',
  },
  {
    q: 'Which of these is the strongest evidence from a test?',
    o: [
      'She said, “I love this, I would use it every day.”',
      'She handed over her pager, sat down, and came back the next night asking to do it again',
      'She rated the idea nine out of ten',
      'She said her colleagues would probably like it too',
    ],
    a: 1,
    why: 'Behaviour, especially repeated behaviour, outranks opinions, ratings and predictions about the future, all of which are free to give.',
  },
  {
    q: 'You have time to test with nine people. What is the most useful way to spend it?',
    o: [
      'Three rounds of three, improving the prototype between rounds',
      'All nine in one group session, to save time',
      'All nine with the identical prototype, so the results are comparable',
      'Three people only, then launch',
    ],
    a: 0,
    why: 'A handful of people reveals most problems. Changing the prototype between small rounds means later testers teach you new things instead of repeating the same failure.',
  },
  {
    q: 'After three tests, your “Worked” box is full and the other three boxes of the feedback grid are nearly empty. What is the most likely explanation?',
    o: [
      'The idea is ready to launch',
      'The grid has too many boxes for a simple prototype',
      'You were probably explaining or selling, or your testers were being polite',
      'You tested with too many people',
    ],
    a: 2,
    why: 'A lopsided grid is a warning sign about the test, not proof about the idea. Rough prototypes shown without explanation almost always produce friction, questions and ideas.',
  },
  {
    q: 'In testing, every person completes the task easily but nobody seems to care about the result. Where on the loop should you probably go?',
    o: [
      'Forward: raise the fidelity and add features',
      'Back to prototype, to polish the same idea',
      'Stop the project, since the idea has failed',
      'Back to define (and perhaps empathize): you may be solving a need that does not matter much to them',
    ],
    a: 3,
    why: 'Usable but unwanted points at the problem, not the solution. Revisit your point of view with what the tests taught you about the person.',
  },
]
