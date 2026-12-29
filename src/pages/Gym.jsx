import { useEffect, useRef, useState } from 'react'
import { Link } from '../lib/router.jsx'
import { actions, useStore } from '../lib/store.jsx'
import { Timer } from '../components/Fields.jsx'

const DARES = [
  'Ask someone “why?” three times in a row today, kindly, and write down where you ended up.',
  'Draw your morning routine as six stick-figure frames. No words.',
  'Show a piece of unfinished work to someone before lunch. Ask: “What’s confusing?”',
  'Find one workaround in your home: something taped, propped, labelled or bodged. What need does it reveal?',
  'Talk to a stranger about how they chose their coffee, their bag or their phone case. Ask about the last time.',
  'List 20 uses for a paperclip in two minutes. Then list five more.',
  'Redesign the worst form you filled in this month. Sketch it in five minutes.',
  'Spend ten minutes somewhere familiar pretending you have never been there. Write five things a visitor would find strange.',
  'Build a prototype of anything from what’s in your recycling bin. Seven minutes.',
  'Take a problem you have and write the worst possible solution. Then flip it.',
  'Do something today the way a beginner would: ask the “stupid” question out loud.',
  'Photograph five signs that someone had to add because the design failed. (“PUSH”, “This tap is hot”…)',
  'Write a “How might we…” question about something that annoyed you today.',
  'Sketch the same idea three ways: for a child, for your grandmother, for an astronaut.',
  'Ask a friend to show you how they use an app you both have. Say nothing. Just watch.',
  'Write down one assumption you hold about your job, and one cheap way to test it this week.',
  'Combine two unrelated things on your desk into a new product. Name it. Pitch it in one sentence.',
  'Give someone feedback using only “I like…”, “I wish…”, “What if…”.',
  'Explain your current project to someone using only drawings.',
  'Walk a different route and collect three things you would redesign.',
  'Take the last thing you bought. Map the whole journey from “I need this” to using it. Where was the low point?',
  'Write ten headlines from the future about your challenge being solved. Make three of them ridiculous.',
  'Find the oldest object you use every day. Why has nobody improved it? Or have they?',
  'Ask someone much older or much younger than you how they would solve your problem.',
  'Spend five minutes drawing circles, squares and lines. That is all drawing is.',
  'Make a paper version of a screen you wish existed. Hand it to someone and ask them to tap it.',
  'Do a tiny role-play: act out being your own customer. What did your body notice that your head hadn’t?',
  'Say “yes, and…” to the next three ideas you hear, however odd.',
  'Write your fear about a creative project on paper. Under it, write the smallest step that would still scare you a little. Do that.',
  'Teach someone one tool from this course in under two minutes.',
]

const OBJECTS = ['a brick', 'a paperclip', 'an umbrella', 'a shoe', 'a spoon', 'a cardboard box', 'a sock', 'a bucket', 'a newspaper', 'a tyre', 'a rubber band', 'a ladder', 'a wine cork', 'a blanket', 'a mug', 'a broom', 'a shower curtain', 'a bicycle wheel', 'a clothes peg', 'an empty jar']
const CONSTRAINTS = ['It has to be free.', 'It must work with no electricity.', 'A five-year-old must be able to use it.', 'It has to be done by tomorrow morning.', 'It costs a million and money is no object.', 'It must be invisible.', 'It has to make people laugh.', 'Only two people in the world will use it. Make it perfect for them.', 'It is run entirely by volunteers.', 'It must fit in a pocket.', 'It is illegal NOT to do it.', 'It has to work for 10,000 people at once.', 'It can only use things already in the room.', 'A theme park designed it.', 'A hospital designed it.', 'A street-food vendor designed it.', 'It has to feel like a game.', 'It is the opposite of what exists today.', 'It needs no instructions at all.', 'It must be delightful for someone who hates this whole category.']
const pickRandom = (arr, not) => {
  let x = arr[Math.floor(Math.random() * arr.length)]
  if (arr.length > 1) while (x === not) x = arr[Math.floor(Math.random() * arr.length)]
  return x
}

function Circles() {
  const ref = useRef(null)
  const drawing = useRef(false)
  const last = useRef(null)
  const W = 1200, H = 1010

  const reset = () => {
    const ctx = ref.current.getContext('2d')
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, W, H)
    ctx.strokeStyle = '#b9b4a5'
    ctx.lineWidth = 3
    for (let r = 0; r < 5; r++) for (let c = 0; c < 6; c++) {
      ctx.beginPath()
      ctx.arc(110 + c * 196, 110 + r * 198, 78, 0, Math.PI * 2)
      ctx.stroke()
    }
  }
  useEffect(reset, [])

  const pos = (e) => {
    const r = ref.current.getBoundingClientRect()
    return [((e.clientX - r.left) / r.width) * W, ((e.clientY - r.top) / r.height) * H]
  }
  const down = (e) => { drawing.current = true; last.current = pos(e); ref.current.setPointerCapture(e.pointerId) }
  const move = (e) => {
    if (!drawing.current) return
    const ctx = ref.current.getContext('2d')
    const p = pos(e)
    ctx.strokeStyle = '#1a1a2e'
    ctx.lineWidth = 5
    ctx.lineCap = 'round'
    ctx.beginPath()
    ctx.moveTo(...last.current)
    ctx.lineTo(...p)
    ctx.stroke()
    last.current = p
  }
  const up = () => { drawing.current = false }
  const save = () => {
    const a = document.createElement('a')
    a.href = ref.current.toDataURL('image/png')
    a.download = 'thirty-circles.png'
    a.click()
  }
  return (
    <div>
      <div className="row" style={{ marginBottom: 10 }}>
        <Timer minutes={3} />
        <button type="button" className="btn sm" style={{ marginBottom: 16 }} onClick={reset}>Clear</button>
        <button type="button" className="btn sm" style={{ marginBottom: 16 }} onClick={save}>Save as image</button>
      </div>
      <canvas ref={ref} width={W} height={H} className="circles-canvas" aria-label="Thirty empty circles to draw in" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />
    </div>
  )
}

export default function Gym() {
  const reps = useStore((s) => s.gym?.reps || 0)
  const [dare, setDare] = useState(() => DARES[new Date().getDate() % DARES.length])
  const [obj, setObj] = useState(() => pickRandom(OBJECTS))
  const [uses, setUses] = useState('')
  const [con, setCon] = useState(() => pickRandom(CONSTRAINTS))
  const count = uses.split('\n').filter((l) => l.trim()).length

  return (
    <>
      <div className="page-head c-sun">
        <div className="wrap">
          <span className="eyebrow">Creative gym · {reps} rep{reps === 1 ? '' : 's'} logged</span>
          <h1>Creative confidence is a muscle</h1>
          <p>Nobody gets confident by reading about it. Psychologist Albert Bandura called the cure <em>guided mastery</em>: a string of small successes, each a little braver than the last. These are your small successes. Five minutes. No one is watching.</p>
        </div>
      </div>

      <div className="wrap section tight">
        <section className="grid g2" style={{ alignItems: 'center' }}>
          <div>
            <span className="eyebrow on c-coral">Today’s dare</span>
            <h2>One small brave thing</h2>
            <p>Do it today. Not perfectly. Then log the rep.</p>
            <div className="row">
              <button type="button" className="btn primary" onClick={() => actions.gymRep()}>I did it ✓</button>
              <button type="button" className="btn" onClick={() => setDare(pickRandom(DARES, dare))}>Give me another</button>
            </div>
          </div>
          <div className="dare" aria-live="polite">{dare}</div>
        </section>

        <section className="mt2" id="circles">
          <span className="eyebrow on c-sky">Warm-up 1 · three minutes</span>
          <h2>Thirty circles</h2>
          <p style={{ maxWidth: '46em' }}>
            Turn as many circles as you can into recognisable things in three minutes: a clock, a coin, a face. The exercise comes from Stanford’s Bob McKim and is a staple at IDEO.
            Go for <strong>quantity</strong> (how many?) and <strong>variety</strong> (how different?). Afterwards, ask yourself which rules you obeyed that nobody gave you.
            Draw with a mouse, finger or stylus, or do it on paper.
          </p>
          <Circles />
          <p className="small muted" style={{ marginTop: 10 }}>Then record what you noticed in the <Link to="/workbook/start">Thirty circles exercise</Link>.</p>
        </section>

        <section className="grid g2 mt2">
          <div className="card c-mint">
            <div className="card-top" />
            <span className="eyebrow on">Warm-up 2 · two minutes</span>
            <h3>Alternative uses</h3>
            <p>List every use you can think of for <strong className="underline-hand">{obj}</strong>. One per line. Odd is good.</p>
            <Timer minutes={2} />
            <textarea className="textarea" rows={7} value={uses} aria-label={`Uses for ${obj}`} placeholder={'doorstop\npaperweight\n…'} onChange={(e) => setUses(e.target.value)} />
            <div className="row spread" style={{ marginTop: 10 }}>
              <span className="chip">{count} idea{count === 1 ? '' : 's'}</span>
              <div className="row">
                <button type="button" className="btn sm" onClick={() => { setObj(pickRandom(OBJECTS, obj)); setUses('') }}>New object</button>
                <button type="button" className="btn sm primary" onClick={() => actions.gymRep()}>Log rep ✓</button>
              </div>
            </div>
            <p className="small muted" style={{ marginTop: 10 }}>A classic divergent-thinking task from J. P. Guilford’s research. More than 10? Good. More than 20? You stopped censoring yourself.</p>
          </div>
          <div className="card c-plum">
            <div className="card-top" />
            <span className="eyebrow on">Idea shaker</span>
            <h3>Constraint cards</h3>
            <p>Stuck in a brainstorm? Draw a card and force three ideas that obey it.</p>
            <div className="sticky" style={{ fontSize: '1.8rem', minHeight: 140, display: 'grid', placeItems: 'center', textAlign: 'center', margin: '8px 0 18px' }} aria-live="polite">{con}</div>
            <button type="button" className="btn" onClick={() => setCon(pickRandom(CONSTRAINTS, con))}>Draw another card</button>
            <p className="small muted" style={{ marginTop: 14 }}>Constraints sound like the enemy of creativity. They are usually the fastest way out of the obvious. See <Link to="/course/ideate/techniques">Ways to shake ideas loose</Link>.</p>
          </div>
        </section>

        <section className="banner mt2">
          <div>
            <h3 className="mb0">Want a plan?</h3>
            <p className="mb0">The 30-day practice plan turns these into a habit.</p>
          </div>
          <Link className="btn ink" to="/course/mastery/daily-practice">Make it a practice →</Link>
        </section>
      </div>
    </>
  )
}
