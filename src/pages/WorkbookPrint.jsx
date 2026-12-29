import { Link } from '../lib/router.jsx'
import { isFilled, useStore } from '../lib/store.jsx'
import { STAGES } from '../data/curriculum.js'
import { EXERCISES, exercisesOf } from '../data/exercises.js'
import { Logo } from '../components/Layout.jsx'

const Ruled = ({ n }) => <>{Array.from({ length: n }, (_, i) => <div className="ruled" key={i} />)}</>

function PField({ f, v, blank }) {
  const has = !blank && isFilled(v)
  const label = f.label && <div className="pl">{f.label}</div>
  const hint = (f.hint || (blank && f.ph)) && <div className="ph">{f.hint || f.ph}</div>
  switch (f.type) {
    case 'text':
      return <div className="pfield">{label}{hint}{has ? <div className="pval">{v}</div> : <Ruled n={1} />}</div>
    case 'area':
      return <div className="pfield">{label}{hint}{has ? <div className="pval">{v}</div> : <Ruled n={Math.min(f.rows || 3, 7)} />}</div>
    case 'choice':
      return (
        <div className="pfield">{label}
          {f.options.map((o) => <div key={o}>{has && v === o ? '☑' : '☐'} {o}</div>)}
        </div>
      )
    case 'check':
      return (
        <div className="pfield">{label}
          {f.items.map((o, i) => <div key={i}>{has && v[i] ? '☑' : '☐'} {o}</div>)}
        </div>
      )
    case 'list': {
      const n = Math.max(f.n || 3, has ? v.length : 0)
      return (
        <div className="pfield">{label}{hint}
          {Array.from({ length: n }, (_, i) => (
            <div key={i} style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
              <span className="eyebrow" style={{ minWidth: f.labels ? 0 : 18, paddingBottom: 3 }}>{f.labels ? f.labels[i] : i + 1}</span>
              {has && v[i] ? <div className="pval" style={{ flex: 1, border: 0, borderBottom: '1px solid var(--hair)', borderRadius: 0, padding: '2px 4px' }}>{v[i]}</div> : <div className="ruled" style={{ flex: 1 }} />}
            </div>
          ))}
        </div>
      )
    }
    case 'table': {
      const n = Math.max(f.rows || 3, has ? v.length : 0)
      return (
        <div className="pfield" style={{ breakInside: n > 8 ? 'auto' : 'avoid' }}>{label}{hint}
          <table className="ptable">
            <thead><tr>{f.cols.map((c) => <th key={c}>{c}</th>)}</tr></thead>
            <tbody>
              {Array.from({ length: n }, (_, r) => (
                <tr key={r}>
                  {f.cols.map((c, ci) => (
                    <td key={ci} style={ci === 0 && f.firstCol?.[r] ? { fontFamily: 'var(--f-body)', fontSize: '0.8rem', fontWeight: 650 } : undefined}>
                      {ci === 0 && f.firstCol?.[r] ? f.firstCol[r] : has ? v[r]?.[ci] || '' : ''}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )
    }
    case 'quad':
      return (
        <div className="pfield">{label}
          <div className="pquad" style={{ gridTemplateColumns: `repeat(${f.cols || 2}, 1fr)` }}>
            {f.cells.map((c) => (
              <div key={c.id} style={{ minHeight: f.cells.length > 4 ? 96 : 130 }}>
                <b>{c.label}</b>{c.hint && <small>{c.hint}</small>}
                {has && v[c.id] && <p>{v[c.id]}</p>}
              </div>
            ))}
          </div>
        </div>
      )
    case 'madlib':
      return (
        <div className="pfield">{label}
          <div style={{ fontFamily: 'var(--f-display)', fontSize: '1.05rem', lineHeight: 2.3 }}>
            {f.parts.map((p, i) =>
              typeof p === 'string' ? <span key={i}>{p}</span> : (
                <span key={i} style={{ display: 'inline-block', minWidth: 170, borderBottom: '1.5px solid var(--line)', textAlign: 'center', lineHeight: 1.2 }}>
                  {has && v[p.id] ? <span style={{ fontFamily: 'var(--f-hand)', fontSize: '1.3rem' }}>{v[p.id]}</span> : <span style={{ fontSize: '0.62rem', color: 'var(--muted)', fontFamily: 'var(--f-mono)', position: 'relative', top: 14 }}>{p.ph}</span>}
                </span>
              ),
            )}
          </div>
        </div>
      )
    case 'scale':
      return (
        <div className="pfield">{label}
          {f.items.map((it) => (
            <div className="pscale" key={it.id}>
              <span style={{ flex: '0 0 44%' }}>{it.label}</span>
              <span className="dots10">{Array.from({ length: (f.max ?? 10) + 1 }, (_, i) => <i key={i} className={has && v[it.id] != null && i <= v[it.id] && i > 0 ? 'on' : ''} />)}</span>
              <span className="eyebrow">{has && v[it.id] != null ? v[it.id] : `0–${f.max ?? 10}`}</span>
            </div>
          ))}
        </div>
      )
    case 'board': {
      const notes = has ? v.filter((n) => n.t) : []
      return (
        <div className="pfield">{label}{hint}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }}>
            {(notes.length ? notes : Array.from({ length: 12 }, () => ({ t: '', c: '#fdf3c9' }))).map((n, i) => (
              <div key={i} style={{ background: n.c, border: '1px solid var(--line)', minHeight: 84, padding: 6, fontFamily: 'var(--f-hand)', fontSize: '1.05rem', lineHeight: 1.1, color: '#111', breakInside: 'avoid' }}>{n.t}</div>
            ))}
          </div>
        </div>
      )
    }
    default:
      return null
  }
}

export default function WorkbookPrint({ blank }) {
  const answers = useStore((s) => s.answers)
  const name = useStore((s) => s.profile.name)
  return (
    <div className="sheet">
      <div className="banner no-print" style={{ margin: '22px 0' }}>
        <div>
          <strong>{blank ? 'Blank workbook' : 'Your filled-in workbook'}</strong>
          <p className="small mb0">Use your browser’s print dialog and choose “Save as PDF” to keep a copy. A4 or Letter both work.</p>
        </div>
        <div className="row">
          <button type="button" className="btn primary" onClick={() => window.print()}>Print / save as PDF</button>
          <Link className="btn" to={blank ? '/workbook/print' : '/workbook/print?blank=1'}>{blank ? 'Show my answers' : 'Show blank version'}</Link>
          <Link className="btn ghost" to="/workbook">Back</Link>
        </div>
      </div>

      <section className="cover">
        <div style={{ width: 72 }}><Logo /></div>
        <p className="eyebrow" style={{ marginTop: 26 }}>Open Studio · the free design thinking school</p>
        <h1>The Design Thinking Workbook</h1>
        <p className="lead">{EXERCISES.length} exercises that take one challenge, yours, from a hunch to a tested idea. Use it alongside the free course, or on its own.</p>
        <div style={{ marginTop: 34 }}>
          <div className="pl">This workbook belongs to</div>
          {!blank && name ? <div className="pval">{name}</div> : <Ruled n={1} />}
          <div className="pl" style={{ marginTop: 18 }}>The challenge I am working on</div>
          {!blank && (answers['design-brief']?.hmw || answers['challenge-picker']?.pick) ? <div className="pval">{answers['design-brief']?.hmw || answers['challenge-picker']?.pick}</div> : <Ruled n={2} />}
        </div>
        <div style={{ marginTop: 'auto', paddingTop: 40 }}>
          <p className="small"><strong>How to use it.</strong> Work front to back. Stages 0–6 are the core process. Stage 7 (business) and Stage 8 (life) are optional tracks; do whichever fits your challenge. Stage 9 is mastery. Write small, write fast, and use extra paper freely: the boxes are prompts, not limits.</p>
          <p className="small muted mb0">Methods adapted from the Stanford d.school’s Design Thinking Bootleg and Process Guide (CC BY-NC-SA), IDEO’s published methods, and Burnett &amp; Evans’ Designing Your Life. Open Studio is independent and unofficial. This workbook is free to copy and share for non-commercial use, with credit (CC BY-NC-SA 4.0).</p>
        </div>
      </section>

      {STAGES.map((s) => (
        <section key={s.slug} className={`c-${s.color}`}>
          <div className="sheet-stage">
            <span className="eyebrow" style={{ color: 'inherit' }}>Stage {s.n}{s.track ? ' · optional track' : ''}</span>
            <h2>{s.title}</h2>
            <p>{s.blurb}</p>
          </div>
          {exercisesOf(s.slug).map((ex) => (
            <article className={`pex${ex.fields.length > 5 ? ' long' : ''}`} key={ex.id}>
              <header className="pex-head">
                <h3>{ex.title}</h3>
                <span className="eyebrow">{ex.time}</span>
              </header>
              <div className="pex-body">
                <p style={{ margin: '0 0 6px' }}><strong>Why:</strong> {ex.why}</p>
                <ol>{ex.steps.map((st, i) => <li key={i}>{st}</li>)}</ol>
                {blank && ex.example && (
                  <p className="small" style={{ background: 'var(--accent-soft)', padding: '6px 9px', borderRadius: 6 }}>
                    <strong>Example.</strong> {ex.example.biz || ex.example.life}
                  </p>
                )}
                {ex.fields.map((f) => <PField key={f.id} f={f} v={(answers[ex.id] || {})[f.id]} blank={blank} />)}
              </div>
            </article>
          ))}
        </section>
      ))}
      <p className="center small muted" style={{ margin: '30px 0' }}>End of workbook. Now go and show somebody something unfinished.</p>
    </div>
  )
}
