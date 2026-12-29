import { EX_BY_ID } from '../data/exercises.js'
import { findStage } from '../data/curriculum.js'
import { actions, isFilled, useStore } from '../lib/store.jsx'
import { Link } from '../lib/router.jsx'
import { Field, Timer } from './Fields.jsx'

export function exerciseStatus(ex, answers, done) {
  const a = answers[ex.id] || {}
  const filled = ex.fields.filter((f) => isFilled(a[f.id])).length
  return { filled, total: ex.fields.length, done: !!done[ex.id], started: filled > 0 }
}

// One exercise, used inline in lessons (<Do id="…"/>) and in the workbook.
export default function Exercise({ id, context = 'lesson' }) {
  const ex = EX_BY_ID[id]
  const answers = useStore((s) => s.answers)
  const done = useStore((s) => s.done)
  if (!ex) return <p className="callout watch">Missing exercise: {id}</p>
  const stage = findStage(ex.stage)
  const st = exerciseStatus(ex, answers, done)
  return (
    <section className={`ex c-${stage.color}`} id={`ex-${ex.id}`} aria-label={`Exercise: ${ex.title}`}>
      <header className="ex-head">
        <div>
          <span className="eyebrow">Do it · {ex.time}{ex.paper ? ' · paper + pen' : ''}</span>
          <h3>{ex.title}</h3>
        </div>
        {st.done && <span className="chip">✓ Done</span>}
      </header>
      <div className="ex-body">
        <p><strong>Why:</strong> {ex.why}</p>
        <ol className="ex-steps">{ex.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
        {ex.link && <p className="no-print"><Link className="btn sm sun" to={ex.link.to}>{ex.link.label} →</Link></p>}
        {ex.example && (
          <details className="ex-example">
            <summary>See an example</summary>
            {ex.example.biz && <p><span className="chip">Business</span> {ex.example.biz}</p>}
            {ex.example.life && <p><span className="chip">Life</span> {ex.example.life}</p>}
          </details>
        )}
        {ex.timer && <Timer minutes={ex.timer} />}
        {ex.fields.map((f) => <Field key={f.id} exId={ex.id} field={f} />)}
      </div>
      <footer className="ex-foot no-print">
        <span className="saved">Saved in this browser · {st.filled}/{st.total} parts started</span>
        <div className="row">
          {context === 'lesson' && <Link className="btn sm ghost" to={`/workbook/${ex.stage}`}>Open in workbook</Link>}
          <button type="button" className={`btn sm ${st.done ? '' : 'primary'}`} onClick={() => actions.setDone(ex.id, !st.done)}>
            {st.done ? 'Mark as not done' : 'Mark as done ✓'}
          </button>
        </div>
      </footer>
    </section>
  )
}
