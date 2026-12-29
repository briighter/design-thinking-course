import { Link } from '../lib/router.jsx'
import { actions, useStore } from '../lib/store.jsx'
import { progressOf } from '../data/curriculum.js'
import { EXERCISES, EX_BY_ID } from '../data/exercises.js'
import { Logo } from '../components/Layout.jsx'

export default function Certificate() {
  const name = useStore((s) => s.profile.name)
  const lessons = useStore((s) => s.lessons)
  const done = useStore((s) => s.done)
  const answers = useStore((s) => s.answers)
  const prog = progressOf(lessons)
  const exDone = EXERCISES.filter((e) => done[e.id]).length
  const reqs = EX_BY_ID.capstone.fields.find((f) => f.id === 'check').items
  const checks = answers.capstone?.check || {}
  const met = reqs.filter((_, i) => checks[i]).length
  const ready = met === reqs.length
  const challenge = answers.capstone?.challenge || answers['design-brief']?.hmw || ''
  const date = new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })

  return (
    <div className="wrap section tight">
      <div className="no-print narrow" style={{ marginBottom: 28 }}>
        <span className="eyebrow">Graduation</span>
        <h1>Your Ph.D.</h1>
        <p className="lead">It stands for <strong>Practised, Human-centred Doer</strong>. Nobody can award it to you. You earn it by having done the work, and you already know whether you have.</p>
        <div className="grid g3">
          <div className="card flat"><div className="stat">{prog.done}/{prog.total}</div><p className="small mb0">lessons completed</p></div>
          <div className="card flat"><div className="stat">{exDone}/{EXERCISES.length}</div><p className="small mb0">exercises marked done</p></div>
          <div className="card flat"><div className="stat">{met}/{reqs.length}</div><p className="small mb0">graduation requirements ticked in <Link to="/course/mastery/capstone">the capstone</Link></p></div>
        </div>
        {!ready && (
          <p className="callout tip" style={{ marginTop: 20 }}>
            The five requirements live in the capstone exercise: talk to three real people, write a point of view, generate thirty ideas, build and test
            something, and change your mind because of a test. You can print the certificate any time; it only means something once those are true.
          </p>
        )}
        <div className="field mt">
          <label htmlFor="cert-name">Your name, as it should appear</label>
          <input id="cert-name" className="input" style={{ maxWidth: 420 }} value={name} placeholder="Your name" onChange={(e) => actions.setProfile({ name: e.target.value })} />
        </div>
        <button type="button" className="btn primary" onClick={() => window.print()}>Print / save as PDF</button>
      </div>

      <div className="cert">
        <div style={{ width: 64, margin: '0 auto 10px' }}><Logo /></div>
        <p className="eyebrow">Open Studio · the free design thinking school</p>
        <h1 style={{ margin: '14px 0 6px' }}>Doctor of Doing</h1>
        <p className="eyebrow">Ph.D. · Practised, Human-centred Doer</p>
        <p style={{ margin: '26px 0 6px' }}>This certifies that</p>
        <div className="name">{name || '\u00a0'}</div>
        <p style={{ maxWidth: 620, margin: '22px auto 0' }}>
          went out and talked to real people, reframed the problem, generated more ideas than seemed reasonable, built something rough,
          put it in someone’s hands, and changed their mind because of what happened.
        </p>
        {challenge && <p className="hand" style={{ marginTop: 16 }}>Thesis: {challenge}</p>}
        <div className="row" style={{ justifyContent: 'space-around', marginTop: 36, alignItems: 'flex-end' }}>
          <div><div className="hand">{date}</div><div className="eyebrow" style={{ borderTop: '2px solid var(--line)', paddingTop: 6, minWidth: 180 }}>Date</div></div>
          <div><div className="hand">{name || '\u00a0'}</div><div className="eyebrow" style={{ borderTop: '2px solid var(--line)', paddingTop: 6, minWidth: 180 }}>Awarded by (yourself)</div></div>
        </div>
        <p className="small muted" style={{ marginTop: 28, marginBottom: 0 }}>
          A self-awarded certificate of completion from an independent, unofficial course. Not an academic degree and not issued by Stanford University, the d.school or IDEO.
        </p>
      </div>
    </div>
  )
}
