import { useRef, useState } from 'react'
import { Link } from '../lib/router.jsx'
import { actions, getState, useStore } from '../lib/store.jsx'
import { STAGES, findStage } from '../data/curriculum.js'
import { EXERCISES, exercisesOf } from '../data/exercises.js'
import Exercise, { exerciseStatus } from '../components/Exercise.jsx'
import { download, workbookMarkdown } from '../lib/export.js'

export const PDF_URL = './workbook/open-studio-workbook.pdf'

function Tools() {
  const fileRef = useRef(null)
  const [msg, setMsg] = useState('')
  const onImport = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const obj = JSON.parse(await file.text())
      if (!obj || typeof obj.answers !== 'object') throw new Error('bad file')
      if (window.confirm('Replace everything in this browser with the contents of that file?')) {
        actions.importAll(obj)
        setMsg('Imported.')
      }
    } catch {
      setMsg('That file is not an Open Studio backup.')
    }
    e.target.value = ''
  }
  return (
    <div className="card flat no-print">
      <h3>Take it with you</h3>
      <p className="small">Your answers live only in this browser: nothing is sent anywhere. Download a copy now and then.</p>
      <div className="row">
        <a className="btn sun" href={PDF_URL} download>⬇ Blank workbook (PDF)</a>
        <Link className="btn" to="/workbook/print">Print my filled-in workbook</Link>
        <button type="button" className="btn" onClick={() => download('my-design-thinking-workbook.md', workbookMarkdown(getState()), 'text/markdown')}>Export as text (.md)</button>
        <button type="button" className="btn" onClick={() => download('open-studio-backup.json', JSON.stringify(getState(), null, 1), 'application/json')}>Back up (.json)</button>
        <button type="button" className="btn" onClick={() => fileRef.current?.click()}>Restore a backup</button>
        <input ref={fileRef} type="file" accept="application/json,.json" className="sr" aria-label="Restore a backup file" onChange={onImport} />
        <button type="button" className="btn ghost" onClick={() => { if (window.confirm('Erase all workbook answers and course progress in this browser? This cannot be undone.')) { actions.resetAll(); setMsg('Everything cleared.') } }}>Erase everything</button>
      </div>
      {msg && <p className="small mb0" role="status" style={{ marginTop: 10 }}>{msg}</p>}
    </div>
  )
}

export default function Workbook({ stage: stageSlug }) {
  const answers = useStore((s) => s.answers)
  const done = useStore((s) => s.done)
  const stage = stageSlug ? findStage(stageSlug) : null
  const totalDone = EXERCISES.filter((e) => done[e.id]).length
  const challenge = answers['design-brief']?.hmw || answers['challenge-picker']?.pick

  return (
    <>
      <div className={`page-head c-${stage ? stage.color : 'sun'}`}>
        <div className="wrap">
          <span className="eyebrow">The workbook · {EXERCISES.length} exercises · {totalDone} done</span>
          <h1>{stage ? `${stage.n} · ${stage.title}` : 'Your workbook'}</h1>
          <p>
            {stage ? stage.blurb : 'Every exercise in the course, in one place. Fill it in here, or download the PDF and work on paper. It follows one challenge, yours, from first hunch to tested idea.'}
          </p>
          {challenge && <p className="hand" style={{ marginTop: 14 }}>My challenge: {challenge}</p>}
        </div>
      </div>

      <div className="wrap section tight">
        <nav className="filters no-print" aria-label="Workbook sections">
          <Link to="/workbook" className="chip" aria-current={!stage ? 'page' : undefined} style={!stage ? { background: 'var(--ink)', color: 'var(--paper)' } : undefined}>Overview</Link>
          {STAGES.map((s) => {
            const exs = exercisesOf(s.slug)
            const d = exs.filter((e) => done[e.id]).length
            const on = stage?.slug === s.slug
            return (
              <Link key={s.slug} to={`/workbook/${s.slug}`} className={`chip c-${s.color}`} style={on ? { background: 'var(--accent)', color: 'var(--on-accent)' } : undefined}>
                {s.n} {s.verb} {d}/{exs.length}
              </Link>
            )
          })}
        </nav>

        {!stage && (
          <>
            <Tools />
            <div className="grid g2 mt2">
              {STAGES.map((s) => {
                const exs = exercisesOf(s.slug)
                return (
                  <div className={`card c-${s.color}`} key={s.slug}>
                    <div className="card-top" />
                    <span className="eyebrow">Stage {s.n}{s.track ? ' · optional track' : ''}</span>
                    <h3><Link to={`/workbook/${s.slug}`}>{s.title}</Link></h3>
                    <ul className="lesson-list" style={{ margin: '10px -22px -22px' }}>
                      {exs.map((e) => {
                        const st = exerciseStatus(e, answers, done)
                        return (
                          <li key={e.id}>
                            <Link to={`/workbook/${s.slug}`} onClick={() => setTimeout(() => document.getElementById(`ex-${e.id}`)?.scrollIntoView(), 60)}>
                              <span className={`check${st.done ? ' on' : ''}`}>✓</span>
                              <span><span className="t">{e.title}</span><span className="s">{e.why}</span></span>
                              <span className="chip min">{st.done ? 'done' : st.started ? 'started' : e.time}</span>
                            </Link>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                )
              })}
            </div>
          </>
        )}

        {stage && (
          <div className={`c-${stage.color}`} style={{ maxWidth: 860 }}>
            <p className="small muted no-print">
              These exercises are taught in <Link to={`/course/${stage.slug}`}>Stage {stage.n} of the course</Link>. New to a tool? Read its lesson first.
            </p>
            {exercisesOf(stage.slug).map((e) => <Exercise key={e.id} id={e.id} context="workbook" />)}
            <div className="row spread no-print mt2">
              {stage.n > 0 ? <Link className="btn" to={`/workbook/${STAGES[stage.n - 1].slug}`}>← {STAGES[stage.n - 1].title}</Link> : <span />}
              {stage.n < STAGES.length - 1 && <Link className="btn primary" to={`/workbook/${STAGES[stage.n + 1].slug}`}>{STAGES[stage.n + 1].title} →</Link>}
            </div>
          </div>
        )}
      </div>
    </>
  )
}
