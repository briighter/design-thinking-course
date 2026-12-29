import { useState } from 'react'
import { Link } from '../lib/router.jsx'
import { Fig } from './Diagrams.jsx'
import { Photo, Video } from './Media.jsx'
import Exercise from './Exercise.jsx'
import Quiz from './Quiz.jsx'
import { METHODS_BY_ID } from '../data/methods.js'
import { CASES_BY_ID } from '../data/cases.js'

// Components available inside every lesson .mdx file (no imports needed there).

const LABELS = { story: 'Story', tip: 'Tip', watch: 'Watch out', life: 'If your challenge is your life', biz: 'If your challenge is a business', try: 'Try it now', key: 'Take with you', note: 'Note' }

function Callout({ kind = 'note', title, children }) {
  return (
    <aside className={`callout ${kind}`}>
      <span className="label">{LABELS[kind] || kind}</span>
      {title && <h4>{title}</h4>}
      {children}
    </aside>
  )
}

function Lead({ children }) {
  return <div className="lead">{children}</div>
}

function Quote({ by, children }) {
  return (
    <figure className="pullquote">
      <q>{children}</q>
      {by && <cite>{by}</cite>}
    </figure>
  )
}

function Compare({ bad, good, badLabel = 'Weak', goodLabel = 'Strong' }) {
  return (
    <div className="compare">
      <div className="bad"><span className="tag">✕ {badLabel}</span><p>{bad}</p></div>
      <div className="good"><span className="tag">✓ {goodLabel}</span><p>{good}</p></div>
    </div>
  )
}

function Stickies({ items = [] }) {
  return <div className="stickies">{items.map((t, i) => <div className="sticky" key={i}>{t}</div>)}</div>
}

// Shows how a lesson applies on each track.
function Tracks({ biz, life, any }) {
  const tabs = [['A business idea', biz], ['Your life', life], ['Anything else', any]].filter(([, v]) => v)
  const [i, setI] = useState(0)
  return (
    <div className="tabs">
      <div className="tablist" role="tablist" aria-label="How this applies to your challenge">
        {tabs.map(([n], k) => <button type="button" role="tab" key={n} aria-selected={k === i} onClick={() => setI(k)}>{n}</button>)}
      </div>
      <div className="tabpanel" role="tabpanel"><p>{tabs[i][1]}</p></div>
    </div>
  )
}

function Method({ id, children }) {
  const m = METHODS_BY_ID[id]
  if (!m) return <span>{children || id}</span>
  return <Link to={`/toolkit/${id}`} className="chip soft" style={{ textTransform: 'none', letterSpacing: 0, fontFamily: 'var(--f-body)', fontSize: '0.86rem' }}>⚒ {children || m.name}</Link>
}

function Case({ id }) {
  const c = CASES_BY_ID[id]
  if (!c) return null
  return (
    <Link to={`/cases/${id}`} className={`card flat c-${c.color}`} style={{ margin: '1.6em 0', background: 'var(--accent-soft)' }}>
      <span className="eyebrow">Case study · {c.org}</span>
      <h3 style={{ marginTop: 4 }}>{c.title}</h3>
      <p>{c.hook} <strong>Read the case →</strong></p>
    </Link>
  )
}

function Do({ id }) {
  return <Exercise id={id} context="lesson" />
}

export const mdxComponents = { Callout, Lead, Quote, Compare, Stickies, Tracks, Method, Case, Do, Quiz, Fig, Photo, Video, Link,
  a: (p) => (p.href && p.href.startsWith('#/') ? <a {...p} /> : <a {...p} target="_blank" rel="noreferrer" />) }
