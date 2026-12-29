import { useState } from 'react'
import { Link } from '../lib/router.jsx'

// Hand-built SVG diagrams. Colours come from CSS variables so they follow light/dark mode.
const INK = 'var(--ink)'
const C = { coral: 'var(--coral)', sky: 'var(--sky)', sun: 'var(--sun)', mint: 'var(--mint)', plum: 'var(--plum)', navy: 'var(--navy)' }
const S = { coral: 'var(--coral-soft)', sky: 'var(--sky-soft)', sun: 'var(--sun-soft)', mint: 'var(--mint-soft)', plum: 'var(--plum-soft)', navy: 'var(--navy-soft)' }
const T = ({ x, y, children, size = 14, w = 600, anchor = 'middle', fill = INK, mono, hand, italic }) => (
  <text x={x} y={y} fontSize={size} fontWeight={w} textAnchor={anchor} fill={fill} fontStyle={italic ? 'italic' : undefined}
    style={{ fontFamily: mono ? 'var(--f-mono)' : hand ? 'var(--f-hand)' : 'var(--f-body)', letterSpacing: mono ? '0.08em' : undefined }}>
    {children}
  </text>
)

export const MODES = [
  { key: 'empathize', name: 'Empathize', color: 'coral', q: 'Who am I designing for, and what matters to them?', what: 'Observe, engage and immerse yourself in people’s lives to understand their experience and what moves them.', out: 'Stories, quotes, observations, surprises.' },
  { key: 'define', name: 'Define', color: 'sky', q: 'What is the real problem?', what: 'Make sense of what you found and commit to a point of view: a specific person, their need, and an insight.', out: 'A point of view and “How might we…?” questions.' },
  { key: 'ideate', name: 'Ideate', color: 'sun', q: 'What are all the ways this could be solved?', what: 'Go wide. Generate a large, varied set of ideas before you judge any of them.', out: 'Dozens of ideas; a few chosen to carry forward.' },
  { key: 'prototype', name: 'Prototype', color: 'mint', q: 'How can I make this real enough to react to?', what: 'Get ideas out of your head and into the world, quickly and cheaply, in a form people can interact with.', out: 'Something rough that asks a question.' },
  { key: 'test', name: 'Test', color: 'navy', q: 'What happens when real people try it?', what: 'Put prototypes in front of people, watch, listen, and let it refine both your solution and your understanding.', out: 'Feedback, new insight, the next loop.' },
]

export function ProcessHexes({ links = true }) {
  const [sel, setSel] = useState(0)
  const m = MODES[sel]
  return (
    <div>
      <div className="hexwrap"><div className="hexes" role="group" aria-label="The five modes of design thinking">
        {MODES.map((x, i) => (
          <button key={x.key} type="button" className={`hex c-${x.color}`} aria-pressed={sel === i} onClick={() => setSel(i)}>
            <span>Mode {i + 1}</span>
            <b>{x.name}</b>
          </button>
        ))}
      </div></div>
      <div className={`hex-detail c-${m.color}`} aria-live="polite">
        <span className="eyebrow">{m.name}</span>
        <h3 style={{ margin: '4px 0 8px' }}>{m.q}</h3>
        <p>{m.what}</p>
        <p className="mb0"><strong>You leave with:</strong> {m.out}{' '}
          {links && <Link to={`/course/${m.key}`}>Go to the {m.name} lessons →</Link>}
        </p>
      </div>
    </div>
  )
}

function DivergeConverge() {
  return (
    <svg viewBox="0 0 760 300" role="img" aria-label="Two diamonds: the first diverges through Empathize and converges through Define; the second diverges through Ideate and converges through Prototype and Test.">
      <polygon points="40,150 210,40 380,150 210,260" fill={S.coral} stroke={INK} strokeWidth="2.5" />
      <polygon points="380,150 550,40 720,150 550,260" fill={S.sun} stroke={INK} strokeWidth="2.5" />
      <line x1="210" y1="40" x2="210" y2="260" stroke={INK} strokeDasharray="5 6" />
      <line x1="550" y1="40" x2="550" y2="260" stroke={INK} strokeDasharray="5 6" />
      <T x={130} y={155} size={17}>Empathize</T><T x={130} y={175} size={11} w={500} mono>DIVERGE</T>
      <T x={290} y={155} size={17}>Define</T><T x={290} y={175} size={11} w={500} mono>CONVERGE</T>
      <T x={470} y={155} size={17}>Ideate</T><T x={470} y={175} size={11} w={500} mono>DIVERGE</T>
      <T x={632} y={148} size={16}>Prototype</T><T x={632} y={166} size={16}>+ Test</T><T x={632} y={184} size={11} w={500} mono>CONVERGE</T>
      <circle cx="40" cy="150" r="8" fill={C.plum} stroke={INK} strokeWidth="2" /><circle cx="380" cy="150" r="8" fill={C.sky} stroke={INK} strokeWidth="2" /><circle cx="720" cy="150" r="8" fill={C.mint} stroke={INK} strokeWidth="2" />
      <T x={40} y={288} size={13} anchor="start" hand>a fuzzy challenge</T><T x={380} y={288} size={13} hand>the right problem (your POV)</T><T x={720} y={288} size={13} anchor="end" hand>a tested answer</T>
      <T x={210} y={26} size={11} w={500} mono>FIND THE RIGHT PROBLEM</T><T x={550} y={26} size={11} w={500} mono>FIND THE RIGHT SOLUTION</T>
    </svg>
  )
}

function Dfv() {
  return (
    <svg viewBox="0 0 560 400" role="img" aria-label="Three overlapping circles: desirability (people), feasibility (technology), viability (business). Innovation sits where all three overlap.">
      <circle cx="280" cy="150" r="125" fill={C.coral} fillOpacity="0.35" stroke={INK} strokeWidth="2.5" />
      <circle cx="195" cy="262" r="125" fill={C.sky} fillOpacity="0.35" stroke={INK} strokeWidth="2.5" />
      <circle cx="365" cy="262" r="125" fill={C.sun} fillOpacity="0.4" stroke={INK} strokeWidth="2.5" />
      <T x={280} y={82} size={19}>Desirability</T><T x={280} y={104} size={13} w={500}>Do people want it?</T>
      <T x={140} y={300} size={19}>Feasibility</T><T x={140} y={322} size={13} w={500}>Can it be done?</T>
      <T x={420} y={300} size={19}>Viability</T><T x={420} y={322} size={13} w={500}>Can it last?</T>
      <circle cx="280" cy="228" r="30" fill={INK} /><T x={280} y={226} size={11} fill="var(--paper)" mono>START</T><T x={280} y={240} size={11} fill="var(--paper)" mono>HERE ↑</T>
      <T x={470} y={60} size={20} hand anchor="middle">always begin with people</T>
    </svg>
  )
}

function EmpathyMap() {
  return (
    <svg viewBox="0 0 560 380" role="img" aria-label="Empathy map with four quadrants: Say, Think, Do, Feel, around a person at the centre.">
      <rect x="20" y="20" width="520" height="340" rx="12" fill="var(--surface)" stroke={INK} strokeWidth="2.5" />
      <rect x="20" y="20" width="260" height="170" fill={S.coral} /><rect x="280" y="20" width="260" height="170" fill={S.sky} />
      <rect x="20" y="190" width="260" height="170" fill={S.mint} /><rect x="280" y="190" width="260" height="170" fill={S.sun} />
      <rect x="20" y="20" width="520" height="340" rx="12" fill="none" stroke={INK} strokeWidth="2.5" />
      <line x1="280" y1="20" x2="280" y2="360" stroke={INK} strokeWidth="2.5" /><line x1="20" y1="190" x2="540" y2="190" stroke={INK} strokeWidth="2.5" />
      <T x={40} y={52} size={20} anchor="start">SAY</T><T x={40} y={74} size={12} w={500} anchor="start">quotes and defining words</T>
      <T x={520} y={52} size={20} anchor="end">THINK</T><T x={520} y={74} size={12} w={500} anchor="end">beliefs, what’s on their mind</T>
      <T x={40} y={330} size={20} anchor="start">DO</T><T x={40} y={348} size={12} w={500} anchor="start">actions and behaviours</T>
      <T x={520} y={330} size={20} anchor="end">FEEL</T><T x={520} y={348} size={12} w={500} anchor="end">emotions</T>
      <circle cx="280" cy="190" r="46" fill="var(--surface)" stroke={INK} strokeWidth="2.5" />
      <circle cx="280" cy="178" r="13" fill="none" stroke={INK} strokeWidth="2.5" /><path d="M256 214c4-16 44-16 48 0" fill="none" stroke={INK} strokeWidth="2.5" />
      <T x={150} y={130} size={22} hand>“I just grab whatever.”</T><T x={410} y={130} size={22} hand>if I sit, something goes wrong</T>
      <T x={150} y={262} size={22} hand>eats two bites, standing</T><T x={410} y={262} size={22} hand>guilty when resting</T>
      <T x={150} y={376} size={11} w={500} mono>OBSERVED ← left side</T><T x={410} y={376} size={11} w={500} mono>right side → INFERRED</T>
    </svg>
  )
}

function Ladder() {
  const rungs = [['to feel like a good nurse', 'WHY?'], ['to not let patients down', 'WHY?'], ['to get back to the ward fast', 'WHY?'], ['needs to eat quickly', 'START'], ['food she can eat one-handed', 'HOW?'], ['a hot bowl ready at 3am', 'HOW?']]
  return (
    <svg viewBox="0 0 560 400" role="img" aria-label="A why-how ladder. Asking why climbs toward abstract needs; asking how steps down to concrete actions.">
      <line x1="150" y1="20" x2="150" y2="380" stroke={INK} strokeWidth="5" /><line x1="430" y1="20" x2="430" y2="380" stroke={INK} strokeWidth="5" />
      {rungs.map(([t, l], i) => (
        <g key={i}>
          <rect x="150" y={38 + i * 58} width="280" height="40" fill={i === 3 ? C.sun : i < 3 ? S.sky : S.mint} stroke={INK} strokeWidth="2.5" />
          <T x={290} y={63 + i * 58} size={15}>{t}</T>
          <T x={i < 3 ? 130 : 450} y={63 + i * 58} size={11} w={500} mono anchor={i < 3 ? 'end' : 'start'}>{l}</T>
        </g>
      ))}
      <path d="M60 240V70m0 0l-10 14m10-14l10 14" stroke={INK} strokeWidth="2.5" fill="none" /><T x={60} y={262} size={12} mono w={500}>ABSTRACT</T>
      <path d="M510 180v170m0 0l-10-14m10 14l10-14" stroke={INK} strokeWidth="2.5" fill="none" /><T x={510} y={168} size={12} mono w={500}>CONCRETE</T>
    </svg>
  )
}

function Pov() {
  return (
    <svg viewBox="0 0 720 250" role="img" aria-label="Anatomy of a point of view statement: user, plus need, plus insight.">
      <rect x="20" y="40" width="210" height="120" rx="10" fill={S.coral} stroke={INK} strokeWidth="2.5" />
      <rect x="255" y="40" width="210" height="120" rx="10" fill={S.sky} stroke={INK} strokeWidth="2.5" />
      <rect x="490" y="40" width="210" height="120" rx="10" fill={S.sun} stroke={INK} strokeWidth="2.5" />
      <T x={125} y={72} size={12} mono w={500}>USER</T><T x={360} y={72} size={12} mono w={500}>NEED</T><T x={595} y={72} size={12} mono w={500}>INSIGHT</T>
      <T x={125} y={104} size={15}>a specific person,</T><T x={125} y={124} size={15}>vividly described</T>
      <T x={360} y={104} size={15}>a verb: something</T><T x={360} y={124} size={15}>they are trying to do</T>
      <T x={595} y={104} size={15}>the surprising “because”</T><T x={595} y={124} size={15}>you learned from them</T>
      <T x={242} y={108} size={26}>+</T><T x={478} y={108} size={26}>+</T>
      <T x={360} y={205} size={26} hand>“____ needs a way to ____ because ____.”</T>
      <T x={360} y={236} size={12} w={500} mono>NOT A DEMOGRAPHIC · NOT A SOLUTION · NOT OBVIOUS</T>
    </svg>
  )
}

function HmwScope() {
  return (
    <svg viewBox="0 0 720 230" role="img" aria-label="Three How Might We questions: one too narrow, one too broad, one just right.">
      {[['TOO NARROW', 'HMW make a cone that', 'catches ice-cream drips?', S.coral, 'the answer is already inside it'], ['JUST RIGHT', 'HMW make ice cream', 'more portable for kids?', C.sun, 'room for many answers'], ['TOO BROAD', 'HMW redesign', 'dessert?', S.sky, 'where would you even start?']].map(([l, a, b, f, n], i) => (
        <g key={i} transform={`translate(${20 + i * 235},0)`}>
          <rect x="0" y="30" width="210" height="120" rx="10" fill={f} stroke={INK} strokeWidth={i === 1 ? 4 : 2.5} />
          <T x={105} y={58} size={12} mono w={500}>{l}</T><T x={105} y={92} size={15}>{a}</T><T x={105} y={113} size={15}>{b}</T>
          <T x={105} y={185} size={21} hand>{n}</T>
        </g>
      ))}
      <T x={360} y={222} size={11} mono w={500}>EXAMPLE ADAPTED FROM THE D.SCHOOL’S “HOW MIGHT WE” METHOD CARD</T>
    </svg>
  )
}

function Fidelity() {
  const steps = [['Sketch', 'minutes'], ['Paper prototype', 'an hour'], ['Role-play / storyboard', 'an hour'], ['Mock-up / fake door', 'a day'], ['Working pilot', 'weeks']]
  return (
    <svg viewBox="0 0 760 240" role="img" aria-label="A ladder of prototype fidelity from sketch to working pilot. Start as low as will answer your question.">
      {steps.map(([t, d], i) => (
        <g key={i}>
          <rect x={20 + i * 146} y={150 - i * 26} width="136" height={60 + i * 26} fill={i === 0 ? C.mint : S.mint} stroke={INK} strokeWidth="2.5" />
          <T x={88 + i * 146} y={178 - i * 26} size={13.5}>{t}</T><T x={88 + i * 146} y={198 - i * 26} size={11} w={500} mono>{d}</T>
        </g>
      ))}
      <path d="M30 228h700m0 0l-12-7m12 7l-12 7" stroke={INK} strokeWidth="2.5" fill="none" />
      <T x={380} y={30} size={22} hand>start at the lowest step that can answer your question</T>
      <T x={30} y={222} size={11} mono w={500} anchor="start">CHEAP · FAST · EASY TO THROW AWAY</T><T x={716} y={222} size={11} mono w={500} anchor="end">COSTLY · SLOW · HARD TO LET GO</T>
    </svg>
  )
}

function Grid4({ labels, title, fills }) {
  return (
    <svg viewBox="0 0 560 350" role="img" aria-label={title}>
      {labels.map(([sym, name, hint], i) => {
        const x = 20 + (i % 2) * 260, y = 20 + Math.floor(i / 2) * 155
        return (
          <g key={i}>
            <rect x={x} y={y} width="260" height="155" fill={fills[i]} stroke={INK} strokeWidth="2.5" />
            <T x={x + 22} y={y + 46} size={34} anchor="start">{sym}</T>
            <T x={x + 62} y={y + 40} size={17} anchor="start">{name}</T>
            <T x={x + 22} y={y + 78} size={13} w={500} anchor="start">{hint}</T>
          </g>
        )
      })}
    </svg>
  )
}

function Loop() {
  const xs = [90, 235, 380, 525, 670]
  const y = 104
  const names = ['Empathize', 'Define', 'Ideate', 'Prototype', 'Test']
  const cols = ['coral', 'sky', 'sun', 'mint', 'navy']
  const back = ['new questions', 'new problem', 'new idea', 'tweak it']
  return (
    <svg viewBox="0 0 760 300" role="img" aria-label="The five modes with arrows looping backwards: testing sends you back to prototype, ideate, define or empathize.">
      {xs.slice(0, 4).map((x, i) => <path key={i} d={`M${x + 52} ${y}h38m0 0l-9-6m9 6l-9 6`} stroke={INK} strokeWidth="2.5" fill="none" />)}
      {xs.slice(0, 4).map((x, i) => {
        const d = 205 + (3 - i) * 34
        return (
          <g key={`b${i}`}>
            <path d={`M${670 - (3 - i) * 7} ${y + 54}C${670 - (3 - i) * 7} ${d}, ${x} ${d}, ${x} ${y + 62}`} stroke={INK} strokeWidth="2.5" fill="none" strokeDasharray="6 6" />
            <path d={`M${x} ${y + 60}l-7 11m7-11l7 11`} stroke={INK} strokeWidth="2.5" fill="none" />
            <T x={x} y={30} size={21} hand>{back[i]}</T>
          </g>
        )
      })}
      <T x={670} y={30} size={12} mono w={500}>WHAT YOU LEARN ↓</T>
      {xs.map((x, i) => (
        <g key={i}>
          <polygon points={`${x},${y - 56} ${x + 50},${y - 28} ${x + 50},${y + 28} ${x},${y + 56} ${x - 50},${y + 28} ${x - 50},${y - 28}`} fill={C[cols[i]]} stroke={INK} strokeWidth="2.5" />
          <T x={x} y={y + 5} size={14} fill={i === 4 ? '#fff' : '#1a1a2e'}>{names[i]}</T>
        </g>
      ))}
    </svg>
  )
}

function Journey() {
  const pts = [[60, 120], [150, 100], [240, 150], [330, 205], [420, 190], [510, 110], [600, 70], [690, 130]]
  const labs = ['leaves home', 'handover', 'first rounds', '3am: hungry', 'vending machine', 'quiet hour', 'sunrise', 'drive home']
  return (
    <svg viewBox="0 0 760 280" role="img" aria-label="A journey map: steps along the bottom and an emotional line that rises and dips. The lowest point is circled as the opportunity.">
      <line x1="40" y1="140" x2="730" y2="140" stroke={INK} strokeDasharray="4 6" />
      <T x={36} y={66} size={20} anchor="start">☺</T><T x={36} y={220} size={20} anchor="start">☹</T>
      <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={C.sky} strokeWidth="5" strokeLinejoin="round" />
      {pts.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="8" fill="var(--surface)" stroke={INK} strokeWidth="2.5" />
          <T x={x} y={260} size={11.5} w={500}>{labs[i]}</T>
        </g>
      ))}
      <circle cx="330" cy="205" r="26" fill="none" stroke={C.coral} strokeWidth="4" />
      <T x={330} y={34} size={21} hand>the lowest point is usually the opportunity</T>
      <path d="M330 44v128" stroke={C.coral} strokeWidth="2" strokeDasharray="4 5" />
    </svg>
  )
}

function Dashboard() {
  const g = [['Health', 0.55, 'coral'], ['Work', 0.8, 'sky'], ['Play', 0.25, 'sun'], ['Love', 0.7, 'mint']]
  return (
    <svg viewBox="0 0 720 210" role="img" aria-label="Four gauges labelled Health, Work, Play and Love, each filled to a different level.">
      {g.map(([n, v, c], i) => {
        const cx = 95 + i * 177, cy = 130, r = 68, a = Math.PI * (1 - v)
        return (
          <g key={n}>
            <path d={`M${cx - r} ${cy}A${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill={S[c]} stroke={INK} strokeWidth="2.5" />
            <path d={`M${cx - r} ${cy}A${r} ${r} 0 0 1 ${cx + r * Math.cos(a)} ${cy - r * Math.sin(a)}L${cx} ${cy}Z`} fill={C[c]} stroke={INK} strokeWidth="2.5" />
            <line x1={cx} y1={cy} x2={cx + (r - 10) * Math.cos(a)} y2={cy - (r - 10) * Math.sin(a)} stroke={INK} strokeWidth="4" strokeLinecap="round" />
            <circle cx={cx} cy={cy} r="7" fill={INK} />
            <T x={cx} y={cy + 34} size={18}>{n}</T>
            <T x={cx - r} y={cy + 16} size={10} mono w={500}>0</T><T x={cx + r} y={cy + 16} size={10} mono w={500}>FULL</T>
          </g>
        )
      })}
      <T x={360} y={32} size={22} hand>no gauge has a “right” setting, and they are never all full</T>
    </svg>
  )
}

function Odyssey() {
  const lives = [['LIFE ONE', 'the thing you do, going well', 'sky'], ['LIFE TWO', 'if life one vanished tomorrow', 'sun'], ['LIFE THREE', 'if money and image didn’t matter', 'mint']]
  return (
    <svg viewBox="0 0 720 280" role="img" aria-label="Three parallel five-year timelines: three different possible lives.">
      {lives.map(([n, d, c], i) => (
        <g key={n} transform={`translate(0,${20 + i * 86})`}>
          <rect x="20" y="0" width="680" height="70" rx="10" fill={S[c]} stroke={INK} strokeWidth="2.5" />
          <T x={36} y={28} size={12} mono w={500} anchor="start">{n}</T><T x={36} y={52} size={20} hand anchor="start">{d}</T>
          {[1, 2, 3, 4, 5].map((y) => (
            <g key={y}><circle cx={330 + y * 62} cy="34" r="15" fill={C[c]} stroke={INK} strokeWidth="2.5" /><T x={330 + y * 62} y={39} size={12} fill="#1a1a2e">{y}</T></g>
          ))}
          <line x1="345" y1="34" x2="690" y2="34" stroke={INK} strokeWidth="2" strokeDasharray="3 5" opacity="0.4" />
        </g>
      ))}
      <T x={540} y={276} size={11} mono w={500}>YEARS 1–5</T>
    </svg>
  )
}

function Abilities() {
  const names = ['Navigate\nambiguity', 'Learn from\nothers', 'Synthesize\ninformation', 'Experiment\nrapidly', 'Move between\nconcrete + abstract', 'Build + craft\nintentionally', 'Communicate\ndeliberately', 'Design your\ndesign work']
  const cols = ['plum', 'coral', 'sky', 'sun', 'mint', 'navy', 'coral', 'sky']
  return (
    <svg viewBox="0 0 600 520" role="img" aria-label="The eight design abilities arranged in a ring.">
      {names.map((n, i) => {
        const a = (i / 8) * Math.PI * 2 - Math.PI / 2, x = 300 + 190 * Math.cos(a), y = 260 + 190 * Math.sin(a)
        const [l1, l2] = n.split('\n')
        return (
          <g key={i}>
            <line x1="300" y1="260" x2={x} y2={y} stroke={INK} strokeWidth="2" strokeDasharray="4 5" />
            <circle cx={x} cy={y} r="62" fill={S[cols[i]]} stroke={INK} strokeWidth="2.5" />
            <T x={x} y={y - 3} size={12.5}>{l1}</T><T x={x} y={y + 14} size={12.5}>{l2}</T>
          </g>
        )
      })}
      <circle cx="300" cy="260" r="58" fill={C.sun} stroke={INK} strokeWidth="2.5" /><T x={300} y={256} size={15} fill="#1a1a2e">Design</T><T x={300} y={274} size={15} fill="#1a1a2e">abilities</T>
    </svg>
  )
}

function Timeline() {
  const ev = [['1957', 'John Arnold brings “creative', 'engineering” to Stanford'], ['1969', 'Herbert Simon:', 'design as a way of thinking'], ['1972', 'Robert McKim:', 'Experiences in Visual Thinking'], ['1973', 'Rittel & Webber name', '“wicked problems”'], ['1987', 'Peter Rowe’s book', 'Design Thinking'], ['1991', 'IDEO forms', 'from three firms'], ['2005', 'Stanford d.school', 'opens'], ['2008', 'Tim Brown’s HBR article', 'takes it mainstream']]
  return (
    <svg viewBox="0 0 800 330" role="img" aria-label="Timeline of design thinking from 1957 to 2008.">
      <line x1="30" y1="165" x2="770" y2="165" stroke={INK} strokeWidth="4" />
      {ev.map(([y, a, b], i) => {
        const x = 70 + i * 94, up = i % 2 === 0
        return (
          <g key={y}>
            <line x1={x} y1={165} x2={x} y2={up ? 100 : 230} stroke={INK} strokeWidth="2" />
            <circle cx={x} cy="165" r="9" fill={[C.plum, C.coral, C.sky, C.sun, C.mint, C.coral, C.sun, C.sky][i]} stroke={INK} strokeWidth="2.5" />
            <T x={x} y={up ? 52 : 252} size={18}>{y}</T>
            <T x={x} y={up ? 72 : 272} size={10.5} w={500}>{a}</T><T x={x} y={up ? 87 : 287} size={10.5} w={500}>{b}</T>
          </g>
        )
      })}
    </svg>
  )
}

function Rings() {
  return (
    <svg viewBox="0 0 560 330" role="img" aria-label="Three concentric rings: 10 people, 100 people, 1,000 people.">
      <circle cx="200" cy="165" r="150" fill={S.sky} stroke={INK} strokeWidth="2.5" /><circle cx="200" cy="165" r="98" fill={S.sun} stroke={INK} strokeWidth="2.5" /><circle cx="200" cy="165" r="46" fill={C.coral} stroke={INK} strokeWidth="2.5" />
      <T x={200} y={171} size={18} fill="#1a1a2e">10</T><T x={200} y={96} size={16}>100</T><T x={200} y={42} size={16}>1,000</T>
      <T x={380} y={110} size={14} anchor="start">Ring 1 · people you can talk to</T><T x={380} y={130} size={12} w={500} anchor="start">Does it deliver the value at all?</T>
      <T x={380} y={170} size={14} anchor="start">Ring 2 · early adopters</T><T x={380} y={190} size={12} w={500} anchor="start">Do strangers get it without you?</T>
      <T x={380} y={230} size={14} anchor="start">Ring 3 · the wider world</T><T x={380} y={250} size={12} w={500} anchor="start">Does it hold up at scale?</T>
    </svg>
  )
}

function AssumptionMap() {
  return (
    <svg viewBox="0 0 560 380" role="img" aria-label="A two-by-two: importance on the vertical axis, certainty on the horizontal. Test the assumptions that are important and uncertain first.">
      <rect x="70" y="20" width="230" height="150" fill={C.coral} stroke={INK} strokeWidth="2.5" /><rect x="300" y="20" width="230" height="150" fill={S.mint} stroke={INK} strokeWidth="2.5" />
      <rect x="70" y="170" width="230" height="150" fill={S.sun} stroke={INK} strokeWidth="2.5" /><rect x="300" y="170" width="230" height="150" fill="var(--surface)" stroke={INK} strokeWidth="2.5" />
      <T x={185} y={88} size={18} fill="#1a1a2e">TEST THESE FIRST</T><T x={185} y={110} size={13} w={500} fill="#1a1a2e">important + unproven</T>
      <T x={415} y={88} size={16}>Keep an eye on</T><T x={415} y={110} size={13} w={500}>important + known</T>
      <T x={185} y={240} size={16}>Later</T><T x={185} y={262} size={13} w={500}>minor + unproven</T>
      <T x={415} y={240} size={16}>Ignore</T><T x={415} y={262} size={13} w={500}>minor + known</T>
      <T x={300} y={350} size={12} mono w={500}>HOW SURE ARE YOU?  not at all → very</T>
      <text x="40" y="170" fontSize="12" textAnchor="middle" fill={INK} transform="rotate(-90 40 170)" style={{ fontFamily: 'var(--f-mono)', letterSpacing: '0.08em' }}>IF WRONG, HOW BAD?  → fatal</text>
    </svg>
  )
}

function IdeaCurve() {
  return (
    <svg viewBox="0 0 720 280" role="img" aria-label="A curve of ideas over time: the first ideas are obvious, then there is a dip, and the original ideas arrive late.">
      <path d="M40 230h650M40 230V30" stroke={INK} strokeWidth="2.5" fill="none" />
      <path d="M50 210C120 110 170 90 220 130s70 70 120 60 110-150 320-160" fill="none" stroke={C.sun} strokeWidth="6" strokeLinecap="round" />
      <rect x="50" y="232" width="190" height="26" fill={S.coral} stroke={INK} strokeWidth="2" /><rect x="240" y="232" width="140" height="26" fill={S.sky} stroke={INK} strokeWidth="2" /><rect x="380" y="232" width="310" height="26" fill={S.mint} stroke={INK} strokeWidth="2" />
      <T x={145} y={250} size={11} mono w={500}>THE OBVIOUS ONES</T><T x={310} y={250} size={11} mono w={500}>THE DIP</T><T x={535} y={250} size={11} mono w={500}>THE ONES NOBODY ELSE HAS</T>
      <T x={300} y={212} size={21} hand>“I’m out of ideas”</T><T x={560} y={100} size={21} hand>keep going: this is where it gets good</T>
      <text x="22" y="130" fontSize="11" textAnchor="middle" fill={INK} transform="rotate(-90 22 130)" style={{ fontFamily: 'var(--f-mono)', letterSpacing: '0.08em' }}>ORIGINALITY</text>
    </svg>
  )
}

function SayDo() {
  return (
    <svg viewBox="0 0 720 220" role="img" aria-label="Two speech bubbles: what people say, and what people do. The gap between them is where insight lives.">
      <rect x="30" y="40" width="250" height="110" rx="16" fill={S.sky} stroke={INK} strokeWidth="2.5" /><path d="M90 150l-14 34 44-34" fill={S.sky} stroke={INK} strokeWidth="2.5" />
      <rect x="440" y="40" width="250" height="110" rx="16" fill={S.coral} stroke={INK} strokeWidth="2.5" /><path d="M630 150l14 34-44-34" fill={S.coral} stroke={INK} strokeWidth="2.5" />
      <T x={155} y={72} size={12} mono w={500}>WHAT PEOPLE SAY</T><T x={155} y={110} size={24} hand>“I always eat healthily.”</T>
      <T x={565} y={72} size={12} mono w={500}>WHAT PEOPLE DO</T><T x={565} y={110} size={24} hand>crisps from the machine, 3am</T>
      <path d="M290 95h140m0 0l-11-7m11 7l-11 7M290 95l11-7m-11 7l11 7" stroke={INK} strokeWidth="2.5" fill="none" />
      <T x={360} y={80} size={14}>the gap</T><T x={360} y={128} size={20} hand>insight lives here</T>
    </svg>
  )
}

const FIGS = {
  'diverge-converge': DivergeConverge,
  dfv: Dfv,
  'empathy-map': EmpathyMap,
  ladder: Ladder,
  pov: Pov,
  'hmw-scope': HmwScope,
  fidelity: Fidelity,
  'feedback-grid': () => <Grid4 title="Feedback capture grid: worked, could be improved, questions, ideas." fills={[S.mint, S.coral, S.sky, S.sun]} labels={[['+', 'Worked', 'What they liked; what went smoothly'], ['△', 'Could be improved', 'Constructive criticism, confusion'], ['?', 'Questions', 'What they asked; what you wonder'], ['!', 'Ideas', 'New ideas the test sparked']]} />,
  loop: Loop,
  journey: Journey,
  dashboard: Dashboard,
  odyssey: Odyssey,
  abilities: Abilities,
  timeline: Timeline,
  rings: Rings,
  'assumption-map': AssumptionMap,
  'idea-curve': IdeaCurve,
  'say-do': SayDo,
}

export const FIG_NAMES = Object.keys(FIGS)

export function Fig({ name, caption }) {
  if (name === 'process') return <figure><ProcessHexes />{caption && <figcaption>{caption}</figcaption>}</figure>
  const F = FIGS[name]
  if (!F) return <p className="callout watch">Missing figure: {name}</p>
  return (
    <figure>
      <div className="diagram"><F /></div>
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}
