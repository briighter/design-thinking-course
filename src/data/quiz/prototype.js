export default [
  {
    q: 'In the marshmallow challenge, what do the groups that build the tallest towers tend to do differently?',
    o: [
      'They start with the marshmallow and build several rough towers, learning from each collapse',
      'They spend most of the time planning a single optimal structure',
      'They appoint a leader before touching the materials',
      'They leave the marshmallow until the very end so it cannot damage the tower',
    ],
    a: 0,
    why: 'Putting the risky part in early and iterating exposes the hidden assumption (the marshmallow is heavy) while there is still time to respond.',
  },
  {
    q: 'You have an idea for a tutoring service. Which is the best description of your first prototype?',
    o: [
      'A small but complete version of the whole service',
      'A detailed business plan with financial projections',
      'A polished website, so that testers take the idea seriously',
      'The simplest thing that answers your riskiest question, such as tutoring one student by hand this week',
    ],
    a: 3,
    why: 'A prototype is a question, not a miniature product. Build only what tests the assumption that is most important and least certain.',
  },
  {
    q: 'Which assumption should your first prototype test?',
    o: [
      'The one you are most confident about, to build momentum',
      'The one that is easiest to test',
      'The one that would sink the idea if false and that you have little evidence for',
      'All of them at once, to save time',
    ],
    a: 2,
    why: 'Important and uncertain is the corner to aim for. Testing several things at once makes it impossible to tell which one caused the result.',
  },
  {
    q: 'You want to know whether people would use an app that recommends recipes automatically. You have no way to build the recommendation engine yet. Which prototype fits?',
    o: [
      'Wait until the engine can be built, since anything else would be misleading',
      'A Wizard of Oz prototype: people message what is in their fridge and you send back recipes by hand',
      'A high-fidelity visual design of every screen',
      'A survey asking people whether they like the idea',
    ],
    a: 1,
    why: 'Wizard of Oz lets people experience the “automatic” service while you do the work behind the scenes, so you learn whether it is worth automating.',
  },
  {
    q: 'Why does the d.school advise against spending a long time on any one prototype?',
    o: [
      'Because testers prefer simple things',
      'Because low-fidelity prototypes are always more accurate than high-fidelity ones',
      'Because the more you invest, the more attached you become and the harder it is to hear that it does not work',
      'Because prototypes are only meant to be seen by the person who made them',
    ],
    a: 2,
    why: 'Time invested turns into emotional attachment. Quick, rough prototypes keep you willing to change your mind, and get more honest reactions too.',
  },
]
