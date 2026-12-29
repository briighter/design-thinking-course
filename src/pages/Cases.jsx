import { Link } from '../lib/router.jsx'
import { CASES, CASES_BY_ID } from '../data/cases.js'
import { Photo, Video, photoSrc } from '../components/Media.jsx'
import PHOTOS from '../data/photos.json'

const ARC = [['empathize', 'Empathize'], ['define', 'Define'], ['ideate', 'Ideate'], ['prototype', 'Prototype'], ['test', 'Test']]

function CaseDetail({ c }) {
  const i = CASES.indexOf(c)
  const next = CASES[(i + 1) % CASES.length]
  return (
    <>
      <div className={`page-head c-${c.color}`}>
        <div className="narrow">
          <div className="row"><Link to="/cases" className="chip">← Case studies</Link><span className="chip fill">{c.org}</span><span className="chip">{c.year}</span></div>
          <h1 style={{ marginTop: 12 }}>{c.title}</h1>
          <p>{c.hook}</p>
        </div>
      </div>
      <div className={`narrow section tight c-${c.color}`}>
        <div className="prose" style={{ maxWidth: 780 }}>
          {c.numbers?.length > 0 && (
            <div className="grid g3" style={{ marginBottom: 26 }}>
              {c.numbers.map((n, k) => (
                <div className="card flat soft" key={k}><div className="stat">{n.n}</div><p className="small mb0">{n.l}</p></div>
              ))}
            </div>
          )}
          {c.photo && <Photo id={c.photo} caption={c.photoCaption} />}
          {c.body.map((sec, k) => (
            <section key={k}>
              <h2>{sec.h}</h2>
              {sec.p.map((p, j) => <p key={j}>{p}</p>)}
            </section>
          ))}
          <h2>The process, mode by mode</h2>
        </div>
        <div className="arc">
          {ARC.map(([k, label]) => <div key={k}><b>{label}</b>{c.arc[k]}</div>)}
        </div>
        <div className="prose" style={{ maxWidth: 780 }}>
          {c.video && <Video id={c.video} />}
          <aside className="callout key">
            <span className="label">Take with you</span>
            <ul>{c.takeaways.map((t, k) => <li key={k}>{t}</li>)}</ul>
          </aside>
          {c.tryIt && (
            <aside className="callout tip"><span className="label">Try it on your challenge</span><p>{c.tryIt}</p></aside>
          )}
          {c.caution && (
            <aside className="callout watch"><span className="label">Check the story</span><p>{c.caution}</p></aside>
          )}
          <h3>Sources</h3>
          <ul>{c.sources.map((s, k) => <li key={k}>{s.u ? <a href={s.u} target="_blank" rel="noreferrer">{s.t}</a> : s.t}</li>)}</ul>
          <div className="lesson-foot">
            <Link className="btn" to="/cases">All case studies</Link>
            <Link className="btn primary" to={`/cases/${next.id}`}>Next: {next.title} →</Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default function Cases({ id }) {
  if (id && CASES_BY_ID[id]) return <CaseDetail c={CASES_BY_ID[id]} />
  return (
    <>
      <div className="page-head c-coral">
        <div className="wrap">
          <span className="eyebrow">Case studies · {CASES.length} real projects</span>
          <h1>What it looks like when it works</h1>
          <p>Real projects, told mode by mode, with the numbers attributed and the myths flagged. Each one ends with a prompt for your own challenge, and a note on which parts of the popular story to be careful with.</p>
        </div>
      </div>
      <div className="wrap section tight">
        <div className="grid g3">
          {CASES.map((c) => (
            <Link key={c.id} to={`/cases/${c.id}`} className={`card case-card c-${c.color}`}>
              <div className="ph">
                {c.photo && PHOTOS[c.photo] ? (
                  <img src={photoSrc(c.photo)} alt="" loading="lazy" onError={(e) => { e.currentTarget.style.display = 'none' }} />
                ) : null}
                <span className="hand" style={{ position: "absolute", padding: 16, textAlign: "center" }}>{c.org}</span>
              </div>
              <span className="eyebrow on">{c.org} · {c.year}</span>
              <h3 style={{ marginTop: 4 }}>{c.title}</h3>
              <p className="small">{c.hook}</p>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
