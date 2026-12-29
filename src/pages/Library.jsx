import { Link } from '../lib/router.jsx'
import { GLOSSARY, SOURCES } from '../data/sources.js'
import { VIDEOS } from '../data/videos.js'
import PHOTOS from '../data/photos.json'
import { Video } from '../components/Media.jsx'

const TABS = [['watch', 'Watch'], ['sources', 'Read'], ['glossary', 'Glossary'], ['credits', 'Photo credits']]
const PLAYLISTS = [
  ['Start here (40 minutes)', ['kelley-confidence', 'wujec-marshmallow', 'deep-dive']],
  ['The big ideas', ['brown-think-big', 'brown-play', 'ideo-hcd', 'kelley-60min', 'seelig-creativity', 'wujec-toast']],
  ['Stories from the field', ['dietz-mri', 'chen-embrace', 'gebbia-trust', 'teller-failure', 'ideo-brainstorm']],
  ['Designing your life', ['burnett-life', 'odyssey-what', 'evans-prototyping', 'evans-life']],
  ['Go deeper', ['burnett-needfinding', 'crash-course', 'hill-collective', 'jen-critique']],
]

export default function Library({ tab = 'watch' }) {
  return (
    <>
      <div className="page-head c-plum">
        <div className="wrap">
          <span className="eyebrow">Library</span>
          <h1>Sources, films and further reading</h1>
          <p>Nothing in this course was made up. Here is where it all comes from, so you can go to the originals: the d.school’s own guides, the talks, the books, and the critics.</p>
        </div>
      </div>
      <div className="wrap section tight">
        <nav className="filters" aria-label="Library sections">
          {TABS.map(([k, label]) => (
            <Link key={k} to={`/library/${k}`} className="chip" style={tab === k ? { background: 'var(--ink)', color: 'var(--paper)' } : undefined} aria-current={tab === k ? 'page' : undefined}>{label}</Link>
          ))}
        </nav>

        {tab === 'watch' && PLAYLISTS.map(([title, ids]) => (
          <section key={title} style={{ marginBottom: 40 }}>
            <h2>{title}</h2>
            <div className="grid g3">
              {ids.filter((id) => VIDEOS[id]).map((id) => <Video key={id} id={id} />)}
            </div>
          </section>
        ))}

        {tab === 'sources' && SOURCES.map((g) => (
          <section key={g.group} style={{ marginBottom: 40, maxWidth: 880 }}>
            <h2>{g.group}</h2>
            {g.note && <p className="muted">{g.note}</p>}
            <ul className="linklist">
              {g.items.map((it) => (
                <li key={it.t}>
                  <span className="t">{it.u ? <a href={it.u} target="_blank" rel="noreferrer">{it.t} ↗</a> : it.t}</span>
                  <span className="d muted">{it.by}{it.y ? ` · ${it.y}` : ''}</span>
                  <span className="d">{it.d}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        {tab === 'glossary' && (
          <dl className="kv" style={{ maxWidth: 880, gridTemplateColumns: 'minmax(140px, 240px) 1fr' }}>
            {GLOSSARY.map(([term, def]) => (
              <div key={term} style={{ display: 'contents' }}>
                <dt style={{ fontFamily: 'var(--f-body)', fontSize: '1rem', textTransform: 'none', letterSpacing: 0, fontWeight: 700, color: 'var(--ink)', paddingTop: 0, borderTop: '1.5px solid var(--hair)', paddingBlock: 10 }}>{term}</dt>
                <dd style={{ borderTop: '1.5px solid var(--hair)', paddingBlock: 10 }}>{def}</dd>
              </div>
            ))}
          </dl>
        )}

        {tab === 'credits' && (
          <section style={{ maxWidth: 880 }}>
            <p>Every photograph in the course is freely licensed and comes from Wikimedia Commons. Diagrams and illustrations were drawn for this course. Thank you to the photographers.</p>
            <ul className="linklist">
              {Object.entries(PHOTOS).map(([id, p]) => (
                <li key={id}>
                  <span className="t"><a href={p.page} target="_blank" rel="noreferrer">{p.file} ↗</a></span>
                  <span className="d">{p.alt}</span>
                  <span className="d muted">{p.author} · <a href={p.licenseUrl} target="_blank" rel="noreferrer">{p.license}</a></span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  )
}
