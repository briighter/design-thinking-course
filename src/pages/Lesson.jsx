import { Suspense, lazy, useMemo, useState } from 'react'
import { MDXProvider } from '@mdx-js/react'
import { Link } from '../lib/router.jsx'
import { actions, useStore } from '../lib/store.jsx'
import { STAGES, neighbours } from '../data/curriculum.js'
import { mdxComponents } from '../components/mdx.jsx'
import Quiz from '../components/Quiz.jsx'

const files = import.meta.glob('../content/lessons/**/*.mdx')

function Sidebar({ current, open }) {
  const lessons = useStore((s) => s.lessons)
  return (
    <nav className={`side${open ? ' open' : ''}`} aria-label="Course outline">
      {STAGES.map((s) => (
        <details key={s.slug} open={s.slug === current.split('/')[0]} className={`c-${s.color}`}>
          <summary><span className="dot" />{s.n} · {s.title}</summary>
          <ol>
            {s.lessons.map((l) => {
              const id = `${s.slug}/${l.slug}`
              return (
                <li key={id}>
                  <Link to={`/course/${id}`} aria-current={id === current ? 'page' : undefined}>
                    <span className="tick">{lessons[id] ? '✓' : ''}</span>{l.title}
                  </Link>
                </li>
              )
            })}
          </ol>
        </details>
      ))}
    </nav>
  )
}

export default function Lesson({ stage, slug }) {
  const lesson = stage.lessons.find((l) => l.slug === slug)
  const id = `${stage.slug}/${slug}`
  const done = useStore((s) => !!s.lessons[id])
  const [open, setOpen] = useState(false)
  const Body = useMemo(() => {
    const loader = files[`../content/lessons/${stage.slug}/${slug}.mdx`]
    return loader ? lazy(loader) : null
  }, [stage.slug, slug])

  if (!lesson) {
    return <div className="narrow section"><h1>Lesson not found</h1><Link className="btn" to="/course">Back to the course</Link></div>
  }
  const { prev, next } = neighbours(id)
  const index = stage.lessons.indexOf(lesson)
  const isLast = index === stage.lessons.length - 1

  return (
    <div className={`wrap lesson-layout c-${stage.color}`}>
      <div>
        <button type="button" className="btn sm side-toggle" aria-expanded={open} onClick={() => setOpen((o) => !o)}>☰ Course outline</button>
        <Sidebar current={id} open={open} />
      </div>
      <article>
        <header className="lesson-head">
          <div className="row">
            <Link to="/course" className="chip">← Course</Link>
            <span className="chip fill">Stage {stage.n} · {stage.title}</span>
            <span className="chip">Lesson {index + 1} of {stage.lessons.length}</span>
            <span className="chip">{lesson.min} min</span>
          </div>
          <h1>{lesson.title}</h1>
          <p className="lead" style={{ maxWidth: '38em' }}>{lesson.sum}</p>
        </header>
        <div className="prose" key={id}>
          {Body ? (
            <MDXProvider components={mdxComponents}>
              <Suspense fallback={<p className="muted">Loading lesson…</p>}>
                <Body />
              </Suspense>
            </MDXProvider>
          ) : (
            <p className="callout watch">This lesson is still being written.</p>
          )}
          {isLast && stage.quiz && <Quiz id={stage.quiz} />}
        </div>
        <footer className="lesson-foot no-print">
          {prev ? <Link className="btn" to={`/course/${prev.id}`}>← {prev.title}</Link> : <span />}
          <div className="row">
            <button type="button" className={`btn ${done ? '' : 'sun'}`} onClick={() => actions.setLesson(id, !done)} aria-pressed={done}>
              {done ? '✓ Completed' : 'Mark lesson complete'}
            </button>
            {next ? (
              <Link className="btn primary" to={`/course/${next.id}`} onClick={() => actions.setLesson(id, true)}>Next: {next.title} →</Link>
            ) : (
              <Link className="btn primary" to="/certificate" onClick={() => actions.setLesson(id, true)}>Graduate →</Link>
            )}
          </div>
        </footer>
      </article>
    </div>
  )
}
