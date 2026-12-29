import { Link } from '../lib/router.jsx'
import { useStore } from '../lib/store.jsx'
import { ALL_LESSONS, LEVELS, STAGES, TOTAL_MINUTES, progressOf } from '../data/curriculum.js'
import { EXERCISES } from '../data/exercises.js'

export function nextLesson(lessons) {
  return ALL_LESSONS.find((l) => !lessons[l.id]) || ALL_LESSONS[ALL_LESSONS.length - 1]
}

export default function Course() {
  const lessons = useStore((s) => s.lessons)
  const prog = progressOf(lessons)
  const next = nextLesson(lessons)
  return (
    <>
      <div className="page-head c-sun">
        <div className="wrap">
          <span className="eyebrow">The course · {STAGES.length} stages · {ALL_LESSONS.length} lessons · {EXERCISES.length} exercises · about {Math.round(TOTAL_MINUTES / 60)} hours of lessons</span>
          <h1>From zero to Ph.D.</h1>
          <p>
            Work top to bottom. Stages 0–6 teach the full process on one challenge of your choice. Stages 7 and 8 point it at a business idea
            or your own life: do one or both. Stage 9 is mastery. Every lesson ends in something to do.
          </p>
          <div className="row mt">
            <Link className="btn primary" to={`/course/${next.id}`}>{prog.done === 0 ? 'Start lesson 1' : `Continue: ${next.title}`} →</Link>
            <Link className="btn" to="/workbook">Open my workbook</Link>
          </div>
        </div>
      </div>

      <div className="wrap section tight">
        <div className="card flat" style={{ marginBottom: 34 }}>
          <div className="row spread">
            <div>
              <span className="eyebrow">Your level</span>
              <h3 style={{ margin: '2px 0 2px' }}>{prog.level.name}</h3>
              <p className="small muted mb0">{prog.level.note}</p>
            </div>
            <div style={{ flex: 1, minWidth: 240, maxWidth: 520 }}>
              <div className="meter c-coral"><i style={{ width: `${prog.pct * 100}%` }} /></div>
              <div className="row spread small muted" style={{ marginTop: 6, gap: 4 }}>
                {LEVELS.map((l) => <span key={l.name} style={{ fontWeight: l.name === prog.level.name ? 700 : 400, color: l.name === prog.level.name ? 'var(--ink)' : undefined }}>{l.name}</span>)}
              </div>
              <p className="small muted mb0" style={{ marginTop: 4 }}>{prog.done} of {prog.total} lessons complete</p>
            </div>
          </div>
        </div>

        {STAGES.map((s) => {
          const done = s.lessons.filter((l) => lessons[`${s.slug}/${l.slug}`]).length
          return (
            <section className={`stage c-${s.color}`} key={s.slug} id={s.slug}>
              <div className="stage-num" aria-hidden="true">{s.n}</div>
              <div className="stage-body">
                <div className="stage-top">
                  <span className="eyebrow">Stage {s.n} · {s.level}{s.track ? ' · optional track' : ''} · {done}/{s.lessons.length} done</span>
                  <h2>{s.title}</h2>
                  <p>{s.blurb}</p>
                </div>
                <ol className="lesson-list">
                  {s.lessons.map((l) => {
                    const id = `${s.slug}/${l.slug}`
                    return (
                      <li key={l.slug}>
                        <Link to={`/course/${id}`}>
                          <span className={`check${lessons[id] ? ' on' : ''}`} aria-label={lessons[id] ? 'Completed' : 'Not completed'}>✓</span>
                          <span><span className="t">{l.title}</span><span className="s">{l.sum}</span></span>
                          <span className="chip min">{l.min} min{l.ex?.length ? ` · ${l.ex.length} to do` : ''}</span>
                        </Link>
                      </li>
                    )
                  })}
                </ol>
              </div>
            </section>
          )
        })}

        <div className="banner mt2">
          <div>
            <h3 className="mb0">Finished the capstone?</h3>
            <p className="mb0">Print your certificate. You issue it to yourself, which is rather the point.</p>
          </div>
          <Link className="btn ink" to="/certificate">Certificate →</Link>
        </div>
      </div>
    </>
  )
}
