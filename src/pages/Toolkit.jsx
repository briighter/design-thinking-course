import { useMemo, useState } from 'react'
import { Link } from '../lib/router.jsx'
import { METHODS, METHODS_BY_ID } from '../data/methods.js'
import { EX_BY_ID } from '../data/exercises.js'
import { findLesson } from '../data/curriculum.js'

const MODES = [
  ['frame', 'Frame', 'plum'], ['empathize', 'Empathize', 'coral'], ['define', 'Define', 'sky'], ['ideate', 'Ideate', 'sun'],
  ['prototype', 'Prototype', 'mint'], ['test', 'Test', 'navy'], ['life', 'Life design', 'mint'],
]
const META = Object.fromEntries(MODES.map(([k, label, color]) => [k, { label, color }]))

function Detail({ m }) {
  const meta = META[m.mode] || META.frame
  const lesson = m.lesson ? findLesson(m.lesson) : null
  const ex = m.ex ? EX_BY_ID[m.ex] : null
  const related = METHODS.filter((x) => x.mode === m.mode && x.id !== m.id).slice(0, 6)
  return (
    <>
      <div className={`page-head c-${meta.color}`}>
        <div className="narrow">
          <div className="row"><Link to="/toolkit" className="chip">← Toolkit</Link><span className="chip fill">{meta.label}</span><span className="chip">{m.time}</span></div>
          <h1 style={{ marginTop: 12 }}>{m.name}</h1>
          <p>{m.sum}</p>
        </div>
      </div>
      <div className={`narrow section tight prose c-${meta.color}`} style={{ maxWidth: 820 }}>
        <h2 className="mt0">Why use it</h2>
        <p>{m.why}</p>
        <h2>How to do it</h2>
        <ol>{m.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
        {m.tips?.length > 0 && (
          <aside className="callout tip">
            <span className="label">Tips</span>
            <ul>{m.tips.map((t, i) => <li key={i}>{t}</li>)}</ul>
          </aside>
        )}
        <div className="row mt">
          {lesson && <Link className="btn primary" to={`/course/${lesson.id}`}>Lesson: {lesson.title} →</Link>}
          {ex && <Link className="btn" to={`/workbook/${ex.stage}`}>Workbook: {ex.title}</Link>}
        </div>
        <p className="small muted mt">Source: {m.source}. Adapted and rewritten for self-study.</p>
        {related.length > 0 && (
          <>
            <h3>More {meta.label.toLowerCase()} tools</h3>
            <div className="tag-row">{related.map((r) => <Link key={r.id} className="chip soft" to={`/toolkit/${r.id}`}>{r.name}</Link>)}</div>
          </>
        )}
      </div>
    </>
  )
}

export default function Toolkit({ id }) {
  const [mode, setMode] = useState('all')
  const [q, setQ] = useState('')
  const list = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return METHODS.filter((m) => (mode === 'all' || m.mode === mode) && (!needle || `${m.name} ${m.sum} ${m.why}`.toLowerCase().includes(needle)))
  }, [mode, q])

  if (id) {
    const m = METHODS_BY_ID[id]
    if (m) return <Detail m={m} />
  }
  return (
    <>
      <div className="page-head c-sky">
        <div className="wrap">
          <span className="eyebrow">The toolkit · {METHODS.length} methods</span>
          <h1>Every tool, on one wall</h1>
          <p>The d.school hands its students a deck of method cards. This is ours: each tool on one page, with when to reach for it and how to run it. Use it as a reference once you know the process.</p>
        </div>
      </div>
      <div className="wrap section tight">
        <div className="filters">
          <input className="input search" type="search" placeholder="Search tools: interview, storyboard, feedback…" aria-label="Search the toolkit" value={q} onChange={(e) => setQ(e.target.value)} />
          <button type="button" className="chip" aria-pressed={mode === 'all'} onClick={() => setMode('all')}>All</button>
          {MODES.map(([k, label]) => (
            <button type="button" key={k} className="chip" aria-pressed={mode === k} onClick={() => setMode(k)}>{label}</button>
          ))}
        </div>
        <p className="small muted" role="status">{list.length} tool{list.length === 1 ? '' : 's'}</p>
        <div className="grid g3">
          {list.map((m) => {
            const meta = META[m.mode] || META.frame
            return (
              <Link key={m.id} to={`/toolkit/${m.id}`} className={`card method-card c-${meta.color}`}>
                <div className="card-top" />
                <div className="row spread"><span className="eyebrow on">{meta.label}</span><span className="eyebrow">{m.time}</span></div>
                <h3 style={{ marginTop: 6 }}>{m.name}</h3>
                <p className="small">{m.sum}</p>
              </Link>
            )
          })}
        </div>
        {list.length === 0 && <p className="hand center mt2">Nothing matches. Try a different word.</p>}
      </div>
    </>
  )
}
