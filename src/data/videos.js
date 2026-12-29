// Every video is a real, public talk or film. IDs were matched against live search
// results (see README → Sources and verification). Each embed also shows a plain link,
// so a removed or embed-blocked video still leaves a working route.
// provider 'ted' uses embed.ted.com/talks/<slug>; 'yt' uses youtube-nocookie.com/embed/<id>.

export const VIDEOS = {
  'kelley-confidence': { provider: 'ted', slug: 'david_kelley_how_to_build_your_creative_confidence', yt: '16p9YRF0l-g', title: 'How to build your creative confidence', who: 'David Kelley', where: 'TED2012', len: '12 min', why: 'The founder of IDEO and the d.school on why “I’m not creative” is a fear, not a fact, and how guided mastery cures it.' },
  'brown-think-big': { provider: 'ted', slug: 'tim_brown_designers_think_big', yt: 'UAinLaT42xY', title: 'Designers — think big!', who: 'Tim Brown', where: 'TEDGlobal 2009', len: '17 min', why: 'IDEO’s then-CEO on moving from designing objects to design thinking: from consumption to participation.' },
  'brown-play': { provider: 'ted', slug: 'tim_brown_tales_of_creativity_and_play', yt: 'RjwUn-aA0VY', title: 'Tales of creativity and play', who: 'Tim Brown', where: 'Serious Play 2008', len: '28 min', why: 'Why adults self-censor, with the 30 Circles exercise run live on an audience.' },
  'wujec-marshmallow': { provider: 'ted', slug: 'tom_wujec_build_a_tower_build_a_team', yt: 'H0_yKBitO8M', title: 'Build a tower, build a team', who: 'Tom Wujec', where: 'TED2010', len: '7 min', why: 'The marshmallow challenge: why kindergartners beat business school graduates, and what that says about prototyping.' },
  'wujec-toast': { provider: 'yt', id: '_vS_b7cJn2A', title: 'Got a wicked problem? First, tell me how you make toast', who: 'Tom Wujec', where: 'TED', len: '9 min', why: 'How drawing a problem as nodes and links, then doing it with sticky notes in a group, makes complexity workable.' },
  'deep-dive': { provider: 'yt', id: 'M66ZU2PCIcM', title: 'The Deep Dive: IDEO redesigns the shopping cart', who: 'ABC Nightline', where: 'aired 9 February 1999', len: '22 min', why: 'The most-watched film of design thinking in action: a whole process in five days. (An unofficial upload of broadcast footage; if it has been removed, search for “Nightline IDEO shopping cart”.)' },
  'dietz-mri': { provider: 'yt', id: 'jajduxPD6H4', title: 'Transforming healthcare for children and their families', who: 'Doug Dietz', where: 'TEDxSanJoseCA 2012', len: '20 min', why: 'The GE designer tells the story of the crying child that led him to redesign the MRI experience.' },
  'burnett-life': { provider: 'ted', slug: 'bill_burnett_5_steps_to_designing_the_life_you_want', yt: 'SemHh0n19LA', title: '5 steps to designing the life you want', who: 'Bill Burnett', where: 'TEDxStanford 2017', len: '25 min', why: 'The co-creator of Stanford’s Designing Your Life course walks through reframes, odyssey plans and prototyping.' },
  'chen-embrace': { provider: 'ted', slug: 'jane_chen_a_warm_embrace_that_saves_lives', yt: 'IwidCkCmWg4', title: 'A warm embrace that saves lives', who: 'Jane Chen', where: 'TEDIndia 2009', len: '5 min', why: 'The Embrace infant warmer, born in a Stanford class, explained by one of the students who built it.' },
  'gebbia-trust': { provider: 'ted', slug: 'joe_gebbia_how_airbnb_designs_for_trust', yt: '16cM-RFid9U', title: 'How Airbnb designs for trust', who: 'Joe Gebbia', where: 'TED2016', len: '16 min', why: 'A design-school graduate on designing the feeling of trust between strangers.' },
  'seelig-creativity': { provider: 'yt', id: 'gyM6rx69iqg', title: 'A crash course in creativity', who: 'Tina Seelig', where: 'TEDxStanford 2012', len: '18 min', why: 'Stanford’s Tina Seelig on reframing problems and the “innovation engine”.' },
  'jen-critique': { provider: 'yt', id: '_raleGrTdUg', title: 'Design Thinking is Bullsh*t', who: 'Natasha Jen', where: '99U Conference 2017', len: '13 min', why: 'The sharpest well-known critique: where is the criticism, the craft, the evidence? Watch it and decide what you would answer.' },
  'ideo-brainstorm': { provider: 'yt', id: 'WIVlACbAWio', title: 'IDEO brainstorming rules', who: 'IDEO U', where: 'IDEO U', len: '3 min', why: 'A short look at the seven brainstorming rules in use.' },
  'odyssey-what': { provider: 'yt', id: 'wnU5DaIPr2Q', title: 'Odyssey Plans: what is an odyssey plan?', who: 'Stanford Life Design Lab', where: 'Stanford', len: '3 min', why: 'A short explainer from the people who teach it.' },
  'evans-prototyping': { provider: 'yt', id: 'yp3Vm3Epl2w', title: 'Stop pondering, start prototyping', who: 'Dave Evans', where: 'Stanford eCorner', len: '4 min', why: 'Why you cannot think your way to a life decision.' },
  'evans-life': { provider: 'yt', id: 'bXkv6Lju4l4', title: 'Designing the life you really want', who: 'Dave Evans', where: 'Stanford eCorner, 2017', len: '59 min', why: 'The full-length version: dysfunctional beliefs, the compass, odyssey plans and prototyping.' },
  'burnett-needfinding': { provider: 'yt', id: 'iPEsVB8G4xQ', title: 'Need-finding and empathy: why your customers can’t tell you what they want', who: 'Bill Burnett', where: 'Stanford webinar', len: '55 min', why: 'A full lecture on the empathy mode from the head of Stanford’s design program.' },
  'ideo-hcd': { provider: 'yt', id: 'musmgKEPY2o', title: 'What is human-centered design?', who: 'IDEO.org', where: 'IDEO.org', len: '2 min', why: 'A two-minute explanation of the approach.' },
  'teller-failure': { provider: 'ted', slug: 'astro_teller_the_unexpected_benefit_of_celebrating_failure', yt: '2t13Rq4oc7A', title: 'The unexpected benefit of celebrating failure', who: 'Astro Teller', where: 'TED2016', len: '15 min', why: 'What it looks like when an organisation makes it safe to kill its own ideas early.' },
  'kelley-60min': { provider: 'yt', id: '_9TIspgTbLM', title: 'How to design breakthrough inventions', who: 'David Kelley with Charlie Rose', where: 'CBS 60 Minutes, 2013', len: '13 min', why: 'A tour of IDEO and the d.school, and the best short portrait of David Kelley.' },
  'crash-course': { provider: 'yt', id: '-FzFk3E5nxM', title: 'Stanford design thinking virtual crash course', who: 'd.school crash course (recording)', where: 'YouTube', len: '80 min', why: 'The original facilitated video of the gift-giving project. Optional: the lesson on this page gives you the same lap in written form.' },
  'hill-collective': { provider: 'ted', slug: 'linda_hill_how_to_manage_for_collective_creativity', yt: 'ImmtTHYU5GQ', title: 'How to manage for collective creativity', who: 'Linda Hill', where: 'TEDxCambridge 2014', len: '17 min', why: 'What leaders of consistently innovative teams actually do.' },
}

export function videoUrl(v) {
  if (v.provider === 'ted') return `https://www.ted.com/talks/${v.slug}`
  return `https://www.youtube.com/watch?v=${v.id}`
}
export function embedUrl(v) {
  if (v.provider === 'ted') return `https://embed.ted.com/talks/${v.slug}`
  return `https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0`
}
export function thumbUrl(v) {
  const id = v.id || v.yt
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null
}
