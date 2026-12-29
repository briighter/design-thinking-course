// Ten real stories of the process at work. Every case carries a `caution`: what is disputed,
// self-reported or commonly misquoted. Checking the story is part of the lesson.
// Facts and figures follow the research notes; numbers are attributed to whoever reports them.

export const CASES = [
  {
    id: 'ge-adventure',
    title: 'The scanner that became a pirate ship',
    org: 'GE Healthcare',
    year: '2000s',
    color: 'coral',
    hook: 'A designer proud of his new scanner watched a small girl cry at the sight of it, and realised he had designed a machine when he should have designed an experience.',
    photo: 'mri',
    photoCaption: 'A standard, undecorated MRI scanner: roughly what a child saw before the redesign. This is not an Adventure Series room.',
    video: 'dietz-mri',
    arc: {
      empathize: 'Doug Dietz saw his scanner through a frightened child’s eyes, then spent time with children, parents, child-life specialists and staff from a children’s museum.',
      define: 'The problem was not the machine’s performance. A young child needed a way to get through a scan without terror, because to them the room was dark, loud and threatening.',
      ideate: 'With almost no budget, the team asked what could change without touching the technology: the room, the story, the words the staff used.',
      prototype: 'They re-skinned a scanner room as an adventure, covering the room and the machine in the scene, and wrote a script for the technologist.',
      test: 'The first version was piloted at the children’s hospital in Pittsburgh, and the theme was extended to more rooms and more hospitals.',
    },
    body: [
      { h: 'A proud designer and a crying child', p: [
        'Doug Dietz was an industrial designer at GE Healthcare. He went to a hospital to see one of the scanners he had worked on in use, and while he was there he watched a small girl approach the room in tears, terrified of the machine.',
        'He then learned something worse. Many young children were so frightened that they had to be sedated to get through a scan. In Creative Confidence, Tom and David Kelley write that as many as 80 percent of paediatric patients needed sedation. The scanner Dietz was proud of was, from a child’s height, a large loud hole in a dim room.',
      ] },
      { h: 'A different question', p: [
        'Dietz’s manager at GE suggested he take an executive education class at the Stanford d.school. He came back with a different way of working and almost no budget, so redesigning the machine itself was out of the question.',
        'Instead he went to the people who understood children. He worked with child-life specialists, with staff from a children’s museum, and with children themselves. The question shifted from how to build a better scanner to how to make the scan an experience a child could get through, or even enjoy.',
      ] },
      { h: 'The Adventure Series', p: [
        'The answer was a story. Scanner rooms were re-skinned as adventures: a pirate ship, a space voyage, a camping trip. The machine, walls and floor were covered in the scene. Technologists were given a script to match, such as asking the child to hold very still so the pirates would not find them, with a small treasure to choose afterwards.',
        'Nothing about the imaging technology changed. What changed was everything around it.',
      ] },
      { h: 'What happened', p: [
        'The first prototype was piloted at Children’s Hospital of Pittsburgh. The hospital’s clearest published figures are for CT scans: trade press reports that paediatric CT sedations there fell from 354 cases in 2005 to 4 in 2009. Press coverage around 2016 put the programme in imaging departments at 27 children’s hospitals.',
        'The line people remember comes from a child. As the Kelleys tell it, a six-year-old who had just been scanned in the pirate ship tugged at her mother and asked: “Mommy, can we come back tomorrow?”',
      ] },
    ],
    numbers: [
      { n: '354 → 4', l: 'paediatric CT sedations a year at Children’s Hospital of Pittsburgh, 2005 to 2009 (Radiology Business)' },
      { n: 'up to 80%', l: 'of young patients needed sedation before the redesign, according to Creative Confidence' },
      { n: '27', l: 'children’s hospitals with Adventure Series rooms, per press coverage around 2016' },
    ],
    takeaways: [
      'The problem you were given (“improve the scanner”) is often not the problem people have (“I am four and I am scared”).',
      'A tight budget is a design constraint, not a reason to stop. The solution was stickers and a script.',
      'Empathy came from standing in the room with the user, not from a specification.',
    ],
    tryIt: 'Go and watch someone use the thing you are working on, from start to finish, and write down the moment they look least comfortable.',
    caution: 'You will often read that sedation “fell from 80% to 10%”. We could find no primary source for that pair of numbers, and other versions give different figures. The book says sedation “dropped dramatically” and that satisfaction scores rose 90 percent, without hospital data. The hard published numbers are for CT, not MRI, so do not pin a percentage on “the pirate MRI”.',
    sources: [
      { t: 'Tom & David Kelley, Creative Confidence, chapter 1 (excerpt at IDEO U)', u: 'https://www.ideou.com/blogs/inspiration/from-design-thinking-to-creative-confidence' },
      { t: 'Radiology Business: “Imaging adventure creates happy endings for kids”', u: 'https://radiologybusiness.com/topics/medical-imaging/diagnostic-imaging/imaging-adventure-creates-happy-endings-kids' },
      { t: 'UPMC Children’s Hospital of Pittsburgh: adventure rooms', u: 'https://www.chp.edu/our-services/radiology/our-approach/adventure-rooms' },
      { t: 'Milwaukee Magazine: “A Scanner Not So Darkly” (2013)', u: 'https://www.milwaukeemag.com/2013/12/02/AScannerNotSoDarkly/' },
    ],
  },
  {
    id: 'embrace',
    title: 'The incubator that was not an incubator',
    org: 'Embrace · Stanford “Design for Extreme Affordability”',
    year: '2007–2011',
    color: 'sun',
    hook: 'Four students were asked for a cheaper incubator. Fieldwork showed them the babies who needed it would never reach a hospital.',
    photo: 'incubator',
    photoCaption: 'A conventional hospital incubator in a neonatal unit: the kind of equipment the brief started from. This is not the Embrace warmer.',
    video: 'chen-embrace',
    arc: {
      empathize: 'Team members went to Nepal and India and learned where premature babies were actually born and cared for: at home and in village clinics, far from hospital equipment.',
      define: 'The need moved from “a hospital needs a cheaper incubator” to “a mother without reliable electricity needs a way to keep her baby warm”.',
      ideate: 'They looked for ways to hold a steady temperature with no continuous power: something portable, simple and safe enough for a parent to use.',
      prototype: 'A small sleeping-bag-like wrap with a removable pouch of wax-like material that, once heated, holds body temperature for hours.',
      test: 'In testing, mothers used the warmer as well as or better than local health workers. The first units went to a hospital in Bangalore in April 2011.',
    },
    body: [
      { h: 'The brief', p: [
        'In 2007 four Stanford graduate students, Jane Chen, Rahul Panicker, Linus Liang and Naganand Murty, met in a d.school class called Entrepreneurial Design for Extreme Affordability. Their assignment was to design an infant incubator that cost about one percent of a traditional one. A conventional incubator can cost up to $20,000.',
        'It sounds like an engineering problem: take a known machine and strip out cost.',
      ] },
      { h: 'What the fieldwork changed', p: [
        'Linus Liang travelled to Nepal to understand the need, and the team later worked in India. What they found reframed the project. The price a hospital paid was not the real obstacle. Premature and underweight babies were being born and cared for at home and in small clinics, by mothers and minimally trained health workers, in places where electricity was unreliable or absent and the hospital was a long journey away.',
        'A cheaper hospital incubator would have met the brief and missed those babies entirely. The team rewrote the problem: a warmer that works without continuous power, that can be carried, and that a mother can use herself.',
      ] },
      { h: 'The warmer', p: [
        'The result looks like a tiny sleeping bag. Inside sits a removable pouch of wax-like phase-change material. Heat the pouch, slip it into the bag, and it melts at 37°C and holds that temperature for four to six hours. Then it is reheated.',
        'When the team tested it, mothers, including mothers who could not read, used it as well as or better than local health workers. The first units went to Little Flower Hospital in Bangalore in April 2011.',
      ] },
      { h: 'Reach', p: [
        'The class project became an organisation. Its own reporting gives the reach: more than 200,000 babies in 2016, and by September 2025 Embrace Global said the warmer had helped more than one million babies across 25 countries.',
        'The product is a good one. The lesson is in the reframing. The students were handed a solution category, the incubator, and went to see the people involved before accepting it.',
      ] },
      { h: 'The order of events', p: [
        'Notice the order of events. The team did not start by sketching warmers. They started by finding out who would use one, where, and with what resources. Only then did the materials and the form follow. Had they begun with the engineering, they would have built a very good answer to the wrong question.',
      ] },
    ],
    numbers: [
      { n: '≈ 1%', l: 'of the cost of a $20,000 incubator: the reported price was about $200 (Devex and later coverage)' },
      { n: '4–6 hours', l: 'of warmth at 37°C from one heating of the pouch' },
      { n: '1 million+', l: 'babies reached in 25 countries, as reported by Embrace Global in September 2025' },
    ],
    takeaways: [
      'A brief often arrives with a solution baked in. Go and look before you accept it.',
      'The user was not who the brief assumed: not a hospital buyer, but a mother at home.',
      'Constraints found in the field (no power, no training, long distances) made the design better.',
    ],
    tryIt: 'Look at your own challenge statement and underline any noun that is really a solution. Rewrite it around what a person is trying to do.',
    caution: 'The “$25 incubator” you may have read about was a target price mentioned in Jane Chen’s 2009 TED talk, not what the product sold for. Older articles say “babies saved”; the organisation now says babies reached or kept warm, and every reach figure is its own. The often-told detail about donated incubators sitting empty in Kathmandu comes from Creative Confidence and we could not confirm it independently.',
    sources: [
      { t: 'Jane Chen, “A warm embrace that saves lives” (TEDIndia 2009)', u: 'https://www.ted.com/talks/jane_chen_a_warm_embrace_that_saves_lives' },
      { t: 'Stanford Magazine: “Baby, it’s cold outside”', u: 'https://stanfordmag.org/contents/baby-it-s-cold-outside' },
      { t: 'TED Ideas: re-making the Embrace warmer for mothers', u: 'https://www.ted.com/ideas/mother-knows-best-re-making-the-embrace-baby-warmer-for-moms/' },
      { t: 'Embrace Global', u: 'https://www.embraceglobal.org/' },
    ],
  },
  {
    id: 'shopping-cart',
    title: 'A new shopping cart in five days',
    org: 'IDEO · ABC Nightline',
    year: '1999',
    color: 'sky',
    hook: 'A television crew gave a design firm one week to reinvent something old and familiar, and filmed the whole messy process.',
    photo: null,
    photoCaption: null,
    video: 'deep-dive',
    arc: {
      empathize: 'The team split up to watch people shop and to talk to the experts: people who buy carts, and people who repair them.',
      define: 'Back in the studio they shared what they had seen and settled on themes, including child safety, how people really shop, checkout and theft.',
      ideate: 'A fast, rowdy brainstorm under posted rules, followed by voting on the wall with sticky notes.',
      prototype: 'Small groups each built a rough cart around one theme, then the best features were combined into a single cart.',
      test: 'The finished concept was wheeled into a real shop for reactions from staff and shoppers.',
    },
    body: [
      { h: 'The dare', p: [
        'In 1999 the ABC news programme Nightline set IDEO a challenge: take something old and familiar, redesign it completely in five days, and let cameras record how. The segment, called “The Deep Dive”, aired on 9 February 1999. For many people it was the first time they had seen a design process from the inside.',
        'The object chosen was the supermarket shopping cart.',
      ] },
      { h: 'Out of the building', p: [
        'The team was deliberately mixed. On screen you meet the project leader alongside a Harvard MBA, a linguist, a marketing specialist and a psychologist. Nobody was a shopping cart expert, so the first thing they did was leave. Small groups went to shops to watch people use carts and to talk with people who buy and repair them.',
        'They came back with observations, not opinions: what parents do with children in a cart, how people actually move through a shop, and what goes wrong with carts in daily use.',
      ] },
      { h: 'Wild ideas, then scissors', p: [
        'Next came a brainstorm. The rules were posted on the wall, ideas came fast and were sketched, and the team voted with sticky notes. Then they stopped talking and built. Groups each mocked up a cart exploring one theme: a modular cart you pile hand baskets onto, a cart built for child safety, a high-tech checkout cart with a scanner, and one for finding things and talking to staff.',
        'None of the four was the answer. The final design took the best parts of each.',
      ] },
      { h: 'The cart', p: [
        'The result was a nestable steel frame that carried removable plastic hand baskets in place of one fixed basket. IDEO describes it as a concept that considered manoeuvrability, shopping behaviour, child safety and maintenance cost. The team took it to a shop to see how people reacted.',
        'It was a demonstration. The cart was never mass-produced. What lasted was the film, which design and business courses still show because the method is visible: observe, share, brainstorm, build, combine, test.',
      ] },
      { h: 'The five modes, on film', p: [
        'Watch the film with the five modes in mind and you can tick them off. The shop visits are empathy, the share-out is define, the brainstorm is ideate, the mock-ups are prototypes, and the trip back to the shop is the test. It is the whole process, compressed into a working week.',
      ] },
    ],
    numbers: [
      { n: '5 days', l: 'from brief to finished concept, as broadcast by ABC Nightline' },
    ],
    takeaways: [
      'Start by going to watch. The team had no cart expertise and did not need it.',
      'Build several rough prototypes around different themes, then combine. Do not bet on one.',
      'A mixed team sees more than a team of specialists.',
    ],
    tryIt: 'Give yourself one fixed hour to build three rough versions of your idea, each exaggerating a different quality, before choosing between them.',
    caution: 'The cart was a concept for television and never went into production, though it is often described as if it had. Retellings differ on details such as whether the built-in scanner and child seat were features of the final cart or only of the interim prototypes. Famous lines from the programme are attributed to different people in different places, so we do not quote them here. The upload most people watch is unofficial; ABC owns the footage.',
    sources: [
      { t: 'IDEO: “Reimagining the shopping cart”', u: 'https://www.ideo.com/journal/reimagining-the-shopping-cart' },
      { t: 'Wikipedia: IDEO', u: 'https://en.wikipedia.org/wiki/IDEO' },
      { t: 'Broadcast transcript (community captions)', u: 'https://amara.org/videos/DEHunAEvZyMK/en/850173' },
    ],
  },
  {
    id: 'airbnb',
    title: 'Forty listings and a rented camera',
    org: 'Airbnb',
    year: '2009',
    color: 'coral',
    hook: 'With revenue stuck at $200 a week, the founders stopped looking at their code and went to look at their customers’ homes.',
    photo: 'chesky',
    photoCaption: 'Airbnb co-founder Brian Chesky at the LeWeb conference.',
    video: 'gebbia-trust',
    arc: {
      empathize: 'The founders flew to New York and visited hosts in their homes, seeing the product from the host’s side for the first time.',
      define: 'Not a formal step here. The insight was simple: guests could not tell what they were paying for, because the photos were poor.',
      ideate: 'Not documented as a brainstorm. One hunch was acted on directly.',
      prototype: 'They rented a camera and replaced the amateur photos themselves: a manual fix that could never scale.',
      test: 'They watched the numbers. A week later weekly revenue had doubled.',
    },
    body: [
      { h: 'Stuck', p: [
        'In 2009 Airbnb was close to failing. According to co-founder Joe Gebbia, revenue was flat at about $200 a week. The founders were in the Y Combinator programme, and like most startup founders they were working on the problem from behind a screen.',
        'Gebbia and Brian Chesky had met at design school. That background matters to what happened next.',
      ] },
      { h: 'Looking at the listings', p: [
        'One afternoon Gebbia sat with Y Combinator’s Paul Graham and looked through the listings in New York. There were about forty. They had something in common: the photos were bad. Hosts had used phone cameras, and the pictures looked like classified adverts. A guest could not really see what they would be paying for.',
        'There was no data to prove that photos were the problem. It was a hunch that came from looking at the service the way a customer would.',
      ] },
      { h: 'The unscalable fix', p: [
        'The obvious startup response would have been to build something: a photo guide, an upload tool. Instead the founders flew to New York, rented a camera, visited hosts and took good, high-resolution photographs of their homes themselves.',
        'It was slow and manual, and it could never work for thousands of listings. Gebbia has said that Graham was the first person to give them permission to do things that don’t scale. The phrase is Graham’s, and he later used Airbnb as the example in an essay with that title.',
      ] },
      { h: 'The result', p: [
        'A week later, weekly revenue had doubled to $400. By Gebbia’s account it was the first improvement in more than eight months. Just as important, the founders had spent time in hosts’ homes, and learned things about hosting that no dashboard would have shown them.',
        'This was not a design thinking project with sticky notes and a five-step plan. It was two designers doing what designers do when stuck: go to where the users are, look, and try the simplest thing that might help.',
      ] },
      { h: 'What the trip was', p: [
        'In design terms the trip was empathy work and a prototype at once: time with users in their own setting, and a hand-made version of a better listing. The founders found out whether the hunch was right before writing a line of code to support it.',
      ] },
    ],
    numbers: [
      { n: '$200 → $400', l: 'weekly revenue, one week after the new photos, as recalled by Joe Gebbia (First Round Review)' },
      { n: '≈ 40', l: 'New York listings the founders visited and re-photographed' },
    ],
    takeaways: [
      'When the numbers will not move, leave the building and go to the user.',
      'Test a hunch by hand before you build a tool for it.',
      'A manual, unscalable prototype can answer a question in a week.',
    ],
    tryIt: 'Name one thing you could do by hand for five customers this week that you had assumed needed building first.',
    caution: 'The figures are a founder’s recollection, not audited accounts. “Design thinking” is the label a later article put on the story; the founders did not run a formal process. “Do things that don’t scale” is Paul Graham’s phrase, not Gebbia’s or Chesky’s. Details such as what the camera cost vary between retellings.',
    sources: [
      { t: 'First Round Review: “How design thinking transformed Airbnb from failing startup to billion-dollar business”', u: 'https://review.firstround.com/how-design-thinking-transformed-airbnb-from-failing-startup-to-billion-dollar-business/' },
      { t: 'Y Combinator: scaling product at Airbnb', u: 'https://www.ycombinator.com/blog/scaling-product-airbnb' },
      { t: 'Paul Graham, “Do Things that Don’t Scale” (2013)', u: 'http://paulgraham.com/ds.html' },
    ],
  },
  {
    id: 'apple-mouse',
    title: 'A deodorant ball and a butter dish',
    org: 'Hovey-Kelley Design for Apple',
    year: '1980–1983',
    color: 'mint',
    hook: 'The first prototype of the mouse that shipped with Apple’s Lisa was assembled over a weekend from things bought at a chemist.',
    photo: 'lisa-mouse',
    photoCaption: 'An Apple Lisa mouse, the product that came out of the project.',
    video: 'kelley-60min',
    arc: {
      empathize: 'Not documented as user research. The starting point was a hard look at why the existing mouse failed in use: costly, fragile and difficult to clean.',
      define: 'Apple needed a mouse that cost a small fraction as much, kept working for years, and was simple to make, assemble and clean.',
      ideate: 'The team searched for an ordinary mechanism that already did the job of a rolling ball in a housing.',
      prototype: 'A first concept built in a weekend from the ball of a roll-on deodorant and a butter dish, followed by many refinements.',
      test: 'Repeated rounds of building and trying, until a design was reliable and cheap enough to manufacture. It shipped with the Lisa in 1983.',
    },
    body: [
      { h: 'The request', p: [
        'In early 1980 Dean Hovey met Steve Jobs to pitch some product ideas. Jobs had a different idea. He asked Hovey’s small firm, Hovey-Kelley Design, to develop a mouse for Apple’s forthcoming Lisa computer. The firm had been founded by two Stanford product-design graduates, Hovey and David Kelley, and it later became one of the companies that merged to form IDEO.',
        'The mouse already existed. Douglas Engelbart had invented it in the 1960s and Xerox had developed it further. But the version Jobs had seen was expensive, unreliable and hard to keep clean.',
      ] },
      { h: 'The constraints', p: [
        'Apple needed one that cost a fraction as much, worked reliably for years, and was simple to manufacture, assemble and clean. Accounts of the numbers differ, but the size of the gap is clear: from roughly $300–400 for the existing mouse to roughly $15–25 for Apple’s.',
        'That is not a brief you can meet by shaving a little cost from an existing design. It needed a different mechanism.',
      ] },
      { h: 'Walgreens', p: [
        'Hovey’s first move was to go shopping. He went to the Walgreens in Palo Alto and bought roll-on deodorant, because a roll-on is a cheap ball held in a socket that turns freely, and a butter dish to house it.',
        'Over a weekend he put together the first conceptual prototype from those parts. It was not a product. It was a question made physical: could a simple free-rolling ball in a cheap housing do the job?',
      ] },
      { h: 'Many versions later', p: [
        'Getting from a deodorant ball to something that could be made in volume took many rounds of building and trying. The mouse shipped with the Lisa in 1983, and its descendants shipped with the Macintosh.',
        'The story is told for the butter dish, and rightly. The first prototype took a weekend and a trip to the chemist, used nothing that had to be invented, and was good enough to show the idea could work. Everything expensive came after the team knew that.',
      ] },
      { h: 'What the prototype was not', p: [
        'Notice also what the prototype was not. It was not accurate, durable or attractive, and it could never have been sold. Its only job was to let the team and their client see the principle working and decide whether to keep going, which is all a first prototype ever needs to do.',
      ] },
    ],
    numbers: [
      { n: '$300–400 → $15–25', l: 'approximate cost of the existing mouse versus Apple’s target; sources disagree on the exact figures' },
    ],
    takeaways: [
      'Prototype with what is already in the shops. Invent only what you must.',
      'A first prototype answers one question. Here it was: can a cheap rolling ball do this?',
      'Hard constraints (cost, reliability, cleaning) pushed the team to a new mechanism.',
    ],
    tryIt: 'Walk round a shop or your own kitchen and find three ordinary objects that already do part of what your idea needs to do.',
    caution: 'Hovey-Kelley did not invent the mouse; their achievement was making it cheap, reliable and manufacturable. The cost figures vary by source (Dean Hovey, David Kelley and Stanford Magazine each give different numbers), so treat them as a range. “IDEO designed Apple’s first mouse” is shorthand: IDEO did not exist until 1991. People from Xerox PARC have disputed parts of the popular telling.',
    sources: [
      { t: 'Stanford Libraries, “Making the Macintosh”: the mouse', u: 'https://web.stanford.edu/dept/SUL/sites/mac/mouse.html' },
      { t: 'Interview with Dean Hovey (Stanford, 2000)', u: 'https://web.stanford.edu/dept/SUL/sites/mac/primary/interviews/hovey/trans.html' },
      { t: 'Stanford Magazine: “Mighty Mouse”', u: 'https://stanfordmag.org/contents/mighty-mouse' },
    ],
  },
  {
    id: 'keep-the-change',
    title: 'Rounding up',
    org: 'IDEO for Bank of America',
    year: '2005',
    color: 'navy',
    hook: 'A bank wanted more people to open accounts. The idea came from watching how some customers already did their sums.',
    photo: null,
    photoCaption: null,
    video: null,
    arc: {
      empathize: 'Researchers spent time with boomer-age women with children, looking at how they actually managed household money.',
      define: 'These customers wanted to save but found it hard to do deliberately. They were already rounding up to make the arithmetic easier.',
      ideate: 'The team asked how the bank could turn an existing habit into saving, instead of asking people to form a new one.',
      prototype: 'A service concept: round every debit-card purchase up to the next dollar and move the difference into savings automatically.',
      test: 'The published accounts do not describe the testing rounds. The service launched nationally in autumn 2005.',
    },
    body: [
      { h: 'The request', p: [
        'Bank of America asked IDEO to help find ways to get more people to open accounts. A bank would normally answer that question with a better interest rate or an advertising campaign.',
        'The team started by spending time with a specific group of customers: boomer-age women with children. They did not ask what people wanted from a bank. They looked at how these households handled money day to day.',
      ] },
      { h: 'A habit hiding in the chequebook', p: [
        'They noticed that many of these women rounded up their household transactions. A $3.43 purchase, for example, might go down as $4. They did it because it was quicker and made the addition easier, and it left a small cushion in the account.',
        'Nobody had mentioned this as a need. It was a workaround, something people had invented for themselves and no longer thought about. It also pointed at something larger: people who found it hard to save on purpose were already setting money aside by accident.',
      ] },
      { h: 'The service', p: [
        'The idea that came out of it is simple to explain. Every time a customer pays with a debit card, the bank rounds the purchase up to the nearest dollar and moves the difference from the current account into savings. The customer does nothing new. The habit they already had now saves money for them.',
        'It launched across the United States in autumn 2005 under the name Keep the Change.',
      ] },
      { h: 'What happened', p: [
        'According to IDEO, in less than a year the programme attracted 2.5 million customers, including more than 700,000 new current accounts and a million new savings accounts. Bank of America later reported that customers had saved more than $1 billion through it in a little over two years, a total that includes money the bank added as a match.',
        'The team did not invent a behaviour. They found one, and built a service that fitted it.',
      ] },
      { h: 'Why a survey would have missed it', p: [
        'Notice what kind of research made this possible. A survey asking customers what they wanted from a bank would not have turned up rounding, because nobody thought of it as worth mentioning. It took someone looking at how people really kept their accounts to see it. Workarounds are easy to overlook for exactly that reason.',
      ] },
    ],
    numbers: [
      { n: '2.5 million', l: 'customers enrolled in under a year, according to IDEO' },
      { n: '700,000+', l: 'new current accounts and one million new savings accounts in that time, according to IDEO' },
      { n: '$1 billion+', l: 'saved in just over two years, including the bank’s match (Bank of America)' },
    ],
    takeaways: [
      'Look for workarounds. People have often half-solved their own problem already.',
      'Designing around an existing habit beats asking for a new one.',
      'A narrow, specific group of users can lead to an idea that works for millions.',
    ],
    tryIt: 'List three things your users already do to cope with the problem, and ask how you could make one of those habits work harder for them.',
    caution: 'The first-year figure appears as both 2 million and 2.5 million depending on the source; we use IDEO’s number. Many of those who enrolled were existing customers, so it is wrong to say “2.5 million new customers”. Savings totals include the bank’s own matching contributions. Later, larger figures are widely quoted but we could not confirm them.',
    sources: [
      { t: 'Bank of America: Keep the Change', u: 'https://www.bankofamerica.com/deposits/keep-the-change/' },
      { t: 'Finextra: Bank of America says Keep the Change customers have saved over $1bn', u: 'https://finextra.com/pressarticle/21355/bank-of-america-says-keep-the-change-customers-have-saved-over-1bn' },
      { t: 'BusinessWeek case study: Bank of America (2006)', u: 'https://www.bloomberg.com/news/articles/2006-06-18/case-study-bank-of-america' },
      { t: 'This is Design Thinking: “Feeling in control”', u: 'https://thisisdesignthinking.net/2018/09/feeling-in-control-bank-of-america-helps-customers-to-keep-the-change' },
    ],
  },
  {
    id: 'kaiser-shift-change',
    title: 'The hole in the shift change',
    org: 'Kaiser Permanente with IDEO',
    year: '2000s',
    color: 'sky',
    hook: 'Nurses were spending the first 45 minutes of every shift at a desk. Patients felt it as a gap in their care.',
    photo: null,
    photoCaption: null,
    video: null,
    arc: {
      empathize: 'Frontline staff and designers closely observed real shift changes at four hospitals, and listened to how patients experienced them.',
      define: 'Handover happened away from patients, differently on every ward, and the things patients cared about got lost.',
      ideate: 'Mixed teams of hospital staff and designers brainstormed new ways for one shift to pass information to the next.',
      prototype: 'Within a week they had a working version: handover at the bedside, plus simple software for adding notes throughout the shift.',
      test: 'The new routine was tried on real wards and measured. Time from a nurse arriving to first seeing a patient was more than halved.',
    },
    body: [
      { h: 'The situation', p: [
        'This case comes from Tim Brown’s 2008 Harvard Business Review article, which did more than anything else to bring design thinking to managers. It is useful because nothing in it is a product. The thing being designed is a routine.',
        'Kaiser Permanente, a large American healthcare provider, wanted to improve the experience of both patients and staff. Its own frontline people worked alongside IDEO designers to look at nursing shift changes in four hospitals.',
      ] },
      { h: 'What they saw', p: [
        'The team watched shift changes as they happened. Brown reports that nurses routinely spent the first 45 minutes of each shift at the nurses’ station, being briefed by the departing shift on the status of patients. Every hospital, and often every nurse, did it differently, from recorded messages to face-to-face conversations. Notes were scribbled on whatever was to hand.',
        'Things that mattered to patients, such as how they had been doing, which family members were with them, and which tests were finished, were often lost. Brown writes that for many patients, “each shift change felt like a hole in their care.”',
      ] },
      { h: 'Moving the handover', p: [
        'Through brainstorming and rapid prototyping, the team arrived at a change that sounds obvious once said. Move the handover from the nurses’ station to the bedside, and do it in front of the patient, who can listen and add to it.',
        'According to Brown, a working prototype was built in only a week. It combined the new procedure with simple software that let nurses call up notes from earlier shift changes and add new ones through the shift, instead of scrambling to write everything down at the end.',
      ] },
      { h: 'The result', p: [
        'Kaiser measured the change. Brown reports that the average time between a nurse arriving and first interacting with a patient was more than halved. Brown also reports that nurses were more satisfied with their work.',
        'The people who did the designing were mostly nurses and other hospital staff, working with a few designers. The method was the transferable part.',
      ] },
      { h: 'Ordinary materials', p: [
        'Notice how ordinary the materials were. There was no new device and no large budget. There was close observation of something everyone had stopped noticing, a clear statement of what was being lost, and a willingness to try a rough version on a real ward within days.',
      ] },
    ],
    numbers: [
      { n: '45 min', l: 'at the nurses’ station at the start of each shift before the change (Tim Brown, HBR)' },
      { n: 'more than halved', l: 'time from a nurse’s arrival to first contact with a patient (Tim Brown, HBR)' },
      { n: '4', l: 'hospitals involved in the project' },
    ],
    takeaways: [
      'Design thinking is not only for products. A routine, a handover or a meeting can be redesigned.',
      'The people who do the work can design the work, with a little method.',
      'A week was enough to have something real to try.',
    ],
    tryIt: 'Pick one recurring handover in your own life or work and watch it once, start to finish, noting what gets lost.',
    caution: 'All the figures come from Tim Brown of IDEO, who was a party to the project. He gives the baseline as 45 minutes in the HBR article and as 40 minutes elsewhere, and no before-and-after minutes are published for the “more than halved” measure. Treat it as a well-documented account from one side.',
    sources: [
      { t: 'Tim Brown, “Design Thinking”, Harvard Business Review, June 2008', u: 'https://hbr.org/2008/06/design-thinking' },
      { t: 'Tim Brown: “Prevention versus productivity” (IDEO blog)', u: 'https://designthinking.ideo.com/blog/prevention-versus-productivity' },
      { t: 'NPR: “Solving health care problems by design” (2009)', u: 'https://www.npr.org/2009/10/09/113650200/solving-health-care-problems-by-design' },
    ],
  },
  {
    id: 'oral-b',
    title: 'Fat handles for small hands',
    org: 'IDEO for Oral-B',
    year: '1996',
    color: 'plum',
    hook: 'Everyone knew a child’s toothbrush should be a smaller adult toothbrush. Then someone watched children brush their teeth.',
    photo: null,
    photoCaption: null,
    video: null,
    arc: {
      empathize: 'The team went and watched children brushing their teeth, instead of relying on what was assumed about them.',
      define: 'Children do not hold a brush the way adults do, so shrinking an adult brush makes it harder for them, not easier.',
      ideate: 'If small hands lack fine grip, the handle should give them more to hold on to: thicker, softer, easier to grab.',
      prototype: 'A chunky, soft, textured handle, the opposite of what the category assumed.',
      test: 'The published accounts do not describe the testing. The brush went on sale as the Oral-B Squish Grip.',
    },
    body: [
      { h: 'The assumption', p: [
        'In the mid-1990s Oral-B asked IDEO to design a toothbrush for children. The whole category rested on one piece of logic that nobody questioned: children have small hands, so they need small toothbrushes. Children’s brushes were adult brushes made thinner and shorter.',
        'It is a perfectly reasonable deduction. It is also the kind of thing you can believe for decades if you never go and look.',
      ] },
      { h: 'Watching', p: [
        'The IDEO team went and watched children brush their teeth. What they saw was that children do not hold a toothbrush the way adults do. An adult holds it in the fingertips and steers it with small movements. A young child does not yet have that dexterity or grip strength, and grabs the brush in the whole hand.',
        'A thin handle is hard to control with a grip like that. The thin brushes on sale were built for an imagined small adult, not for an actual five-year-old.',
      ] },
      { h: 'Thicker, not thinner', p: [
        'The conclusion ran directly against the category. As David Kelley later put it, the brush needed to be thicker, not thinner. The design that followed had a fat, soft, squishy handle that a small hand could wrap around and hold on to.',
        'It went on sale as the Oral-B Squish Grip. Once it existed it looked obvious, and fat handles have since become common on children’s brushes.',
      ] },
      { h: 'Why it is still told', p: [
        'According to IDEO’s Tom Kelley, the client reported that it had the best-selling children’s toothbrush in the world for 18 months.',
        'The case is small, and that is its value. There was no new technology and no clever invention. Someone questioned what everybody knew, spent time observing the real user doing the real task, and noticed a single detail. Tom Kelley uses the story to make a point about fresh eyes: the insight was available to anyone who looked.',
      ] },
      { h: 'Who the user really is', p: [
        'There is a second lesson in who was studied. The people who buy children’s toothbrushes are parents, and the people who design them are adults. Neither group is the user. The team went past both to the person whose hand would actually be on the handle. When the buyer and the user are different people, it is the user you need to watch.',
      ] },
    ],
    numbers: [
      { n: '18 months', l: 'as the world’s best-selling children’s toothbrush, according to IDEO’s Tom Kelley, relaying the client' },
    ],
    takeaways: [
      'What “everyone knows” about users is a hypothesis until someone watches them.',
      'Observe the actual behaviour. Asking children or parents would not have surfaced this.',
      'One small, specific observation can overturn a whole category’s logic.',
    ],
    tryIt: 'Write down the one thing everybody in your field “knows” about your users, then go and watch three of them to see whether it holds.',
    caution: 'The sales claim is IDEO’s retelling of what its client said; we found no independent sales data. The much-repeated description of children “fisting” the brush comes from secondary write-ups, not from the designers’ own published words. It is a neat story told by the firm that did the work, so hold it as an illustration, not as evidence.',
    sources: [
      { t: 'Tom Kelley, “Field observations with fresh eyes” (Stanford eCorner)', u: 'https://stvp.stanford.edu/videos/field-observations-with-fresh-eyes' },
      { t: 'David Kelley, Stanford talk transcript (2001)', u: 'https://ecorner.stanford.edu/wp-content/uploads/sites/2/2001/10/684.pdf' },
      { t: 'Tom Kelley, “Field observations with fresh eyes”: transcript (PDF)', u: 'https://stvp.stanford.edu/wp-content/uploads/sites/3/2024/09/field-observations-with-fresh-eyes-transcript.pdf' },
    ],
  },
  {
    id: 'pulse',
    title: 'Built in a café',
    org: 'Pulse · Stanford d.school “Launchpad”',
    year: '2010–2013',
    color: 'mint',
    hook: 'Two students built a news app by handing an iPad to strangers in a coffee shop, changing it, and handing it back.',
    photo: null,
    photoCaption: null,
    video: null,
    arc: {
      empathize: 'The founders worked in a Palo Alto coffee shop, among the people they hoped would use the app.',
      define: 'Not documented in detail. The aim was a way of reading the news on a tablet that felt good, not merely one that worked.',
      ideate: 'Not documented as a separate step. Ideas came directly out of watching people use each version.',
      prototype: 'A working app, revised constantly in the café.',
      test: 'They handed the iPad to customers for immediate reactions, changed the code, and tried again.',
    },
    body: [
      { h: 'A class with a deadline', p: [
        'In spring 2010 two Stanford graduate students, Akshay Kothari and Ankit Gupta, took a d.school class called Launchpad. The premise of the class is that you launch a real product or company before the ten weeks are over.',
        'The iPad had just come out. Kothari and Gupta decided to build a better way to read the news on it.',
      ] },
      { h: 'An office with customers in it', p: [
        'They did not build in a library or a dormitory room. They worked out of a coffee shop in Palo Alto, and they used the other customers. Stanford’s engineering school describes them revising code and handing an iPad to people in the café for their immediate feedback.',
        'That is a very short loop. Change something, pass the tablet to the person at the next table, watch what they do, take it back, change it again. Each round takes minutes, and each one replaces an argument about what users might want with a look at what a user just did.',
      ] },
      { h: 'Launch', p: [
        'The app, called Pulse, was released in May 2010, within a matter of weeks of starting. On 7 June 2010, at Apple’s developer conference, Steve Jobs showed it on stage and called it a “wonderful RSS reader”.',
        'The same day, Apple removed it from the App Store after a complaint from The New York Times about how it presented the paper’s content. It was back the next day. By then it had sold more than 35,000 copies.',
      ] },
      { h: 'What it became', p: [
        'The two founders turned the class project into a company. In April 2013 LinkedIn announced it was buying Pulse for approximately $90 million. At that point, according to LinkedIn, the app had more than 30 million users in over 190 countries.',
        'Kothari has said that his earlier projects had lacked two things the d.school taught him: gaining empathy for users, and developing prototypes. The café supplied both, at the price of a few coffees.',
      ] },
      { h: 'Two jobs, one café', p: [
        'Notice that the café did two jobs. It was a source of empathy, because the founders could see how real people reacted to what they had made, and it was a test lab that never closed. Most projects keep those two activities weeks apart. Here they happened in the same afternoon.',
      ] },
    ],
    numbers: [
      { n: '≈ $90 million', l: 'price LinkedIn announced for Pulse in April 2013' },
      { n: '30 million+', l: 'users in over 190 countries at the time of the sale, according to LinkedIn' },
      { n: '35,000+', l: 'copies sold by the time of Apple’s June 2010 keynote' },
    ],
    takeaways: [
      'Work where your users are. Feedback is then minutes away.',
      'Shorten the loop between changing something and watching someone use it.',
      'A deadline and a real launch teach more than a perfect plan.',
    ],
    tryIt: 'Take your prototype somewhere your users already spend time and get three reactions before you go home.',
    caution: 'How fast it was built is given as five, six, seven or ten weeks depending on the source; “a matter of weeks, inside a ten-week class” is as precise as the record allows. The often-repeated detail that the founders made “hundreds of small changes a day” comes from Creative Confidence and we could not confirm it. The user and price figures come from LinkedIn’s own announcement.',
    sources: [
      { t: 'Stanford d.school: “Thrill of the build”', u: 'https://dschool.stanford.edu/stories/thrill-of-the-build-akshay-kothari-notion' },
      { t: 'Stanford Engineering: Pulse founders and startup culture', u: 'https://engineering.stanford.edu/news/pulse-founders-exemplify-silicon-valley-startup-culture' },
      { t: 'LinkedIn: “LinkedIn acquires Pulse” (2013)', u: 'https://news.linkedin.com/2013/04/linkedin-acquires-pulse' },
      { t: 'AppleInsider: Pulse praised by Steve Jobs, later pulled from the App Store', u: 'https://appleinsider.com/articles/10/06/08/pulse_ipad_app_praised_by_steve_jobs_later_pulled_from_app_store' },
    ],
  },
  {
    id: 'designing-your-life',
    title: 'The class that treats your life as a design problem',
    org: 'Stanford Life Design Lab · Bill Burnett & Dave Evans',
    year: '2016',
    color: 'mint',
    hook: 'Two Stanford teachers took the tools designers use on products and pointed them at the question students were most stuck on: what should I do with my life?',
    photo: 'stanford',
    photoCaption: 'Hoover Tower seen from Stanford’s Main Quad.',
    video: 'burnett-life',
    arc: {
      empathize: 'You are the user. The dashboard and the Good Time Journal gather evidence about where you are and what actually engages you.',
      define: 'Workview and lifeview form a compass, and unhelpful beliefs are reframed into problems you can act on.',
      ideate: 'Odyssey plans: three genuinely different versions of the next five years, not one plan and two fallbacks.',
      prototype: 'Prototype conversations with people living a version of that life, and small prototype experiences.',
      test: 'What you learn from each prototype feeds the next choice. The course ends with students presenting their three plans to each other.',
    },
    body: [
      { h: 'The question', p: [
        'Bill Burnett has long led Stanford’s design programme. Dave Evans is a veteran of Apple and a co-founder of Electronic Arts. Both kept meeting students, and later mid-career adults, stuck on the same question, and treating it as though it had a single correct answer that they were failing to find.',
        'Designers recognise that kind of question. It has no right answer waiting to be discovered, only better and worse answers that have to be built. So Burnett and Evans started teaching life design the way design is taught.',
      ] },
      { h: 'The course', p: [
        'The class is called Designing Your Life and is run by the Stanford Life Design Lab, which the two founded. It became one of Stanford’s most popular electives. In 2015 Fast Company reported that 17 percent of seniors enrolled, and Dave Evans has said that roughly one in seven undergraduates take it before they graduate.',
        'In 2016 the material was published as a book, Designing Your Life, which became a New York Times bestseller.',
      ] },
      { h: 'The tools', p: [
        'The method follows the design process closely. You begin with where you are: a dashboard with four gauges for health, work, play and love. You build a compass by writing a workview and a lifeview and checking whether they agree. You keep a Good Time Journal for a few weeks, logging which activities engage and energise you, so that you are working from evidence about yourself and not from guesses.',
        'Then you ideate. Odyssey plans are three different five-year futures, each with a six-word title, the questions it raises, and gauges for resources, how much you like it, confidence, and coherence with your compass. Finally you prototype: conversations with people already living some version of that life, and small experiences that let you try it on.',
      ] },
      { h: 'The reframes', p: [
        'Much of the course is about beliefs that keep people stuck, paired with reframes. “It’s too late” becomes “It’s never too late to design a life you love.” The authors also separate ordinary problems from gravity problems: circumstances you cannot change, which you can only accept and design around.',
        'One line from the book sums up the approach: “Designers don’t think their way forward. Designers build their way forward.” Stage 8 of this course walks you through every one of these tools on your own life.',
      ] },
    ],
    numbers: [
      { n: '17%', l: 'of Stanford seniors enrolled, as reported by Fast Company in 2015' },
      { n: '1 in 7', l: 'undergraduates take the class before graduating, according to Dave Evans (Stanford Daily, 2016)' },
      { n: '3', l: 'alternative five-year plans every student presents at the end' },
    ],
    takeaways: [
      'A life is a design problem: no single right answer, many good ones, found by building.',
      'Gather evidence about yourself before deciding. Your guesses about what you enjoy are unreliable.',
      'Prototype a future with a conversation or a small experience before you commit to it.',
    ],
    tryIt: 'Sketch three different versions of your next five years in ten minutes each, and give each one a six-word title.',
    caution: '“Stanford’s most popular class” is a magazine headline; the enrolment figures are from 2015 and 2016 and are not official statistics. The method is taught widely and many people find it useful, but it is a teaching framework, not a clinically tested intervention, and it assumes a degree of freedom to choose that not everyone has. The year the course began is commonly given as 2007, which we could not verify.',
    sources: [
      { t: 'Stanford Life Design Lab: Designing Your Life', u: 'https://lifedesignlab.stanford.edu/dyl' },
      { t: 'Stanford Daily: students design their lives in ME 104B (2016)', u: 'https://stanforddaily.com/2016/01/18/classy-classes-students-design-their-lives-in-me-104b/' },
      { t: 'Designing Your Life: book excerpt (Penguin Random House)', u: 'https://www.penguinrandomhouse.ca/books/249885/designing-your-life-by-bill-burnett-and-dave-evans/9781101875322/excerpt' },
      { t: 'TED Ideas: how to use design thinking to create a happier life', u: 'https://www.ted.com/ideas/how-to-use-design-thinking-to-create-a-happier-life-for-yourself/' },
      { t: 'Designing Your Life: worksheets and resources', u: 'https://designingyour.life/worksheets-and-discussion-questions/' },
    ],
  },
]

export const CASES_BY_ID = Object.fromEntries(CASES.map((c) => [c.id, c]))
