import { Link } from '../lib/router.jsx'
import { useStore } from '../lib/store.jsx'
import { ALL_LESSONS, STAGES, progressOf } from '../data/curriculum.js'
import { EXERCISES } from '../data/exercises.js'
import { METHODS } from '../data/methods.js'
import { CASES } from '../data/cases.js'
import { ProcessHexes } from '../components/Diagrams.jsx'
import { Photo, Video } from '../components/Media.jsx'
import { nextLesson } from './Course.jsx'
import { PDF_URL } from './Workbook.jsx'

const FAQ = [
  ['Is this the Stanford d.school?', 'No. Open Studio is an independent, unofficial project. It teaches the process and tools the d.school has published openly (its Process Guide and Bootleg method cards are Creative Commons licensed), adds the stories and research behind them, and links to every original source in the Library. You will not get a Stanford credential. You will get the method.'],
  ['Can a website really replace going there?', 'Not the people, the building or the coaches. What it can do is give you the same process, the same tools, real practice on a real challenge, and honest feedback loops. The part no course can do for you, on campus or off, is the doing: talking to strangers, building rough things, testing them. Every lesson pushes you to do exactly that.'],
  ['I’m not creative, and I can’t draw.', 'Most people who say that stopped drawing at about ten, when someone laughed. Stick figures and boxes are all you need. Creative confidence is built the way any confidence is: small wins, repeated. That is what the Creative Gym is for.'],
  ['Do I need a team?', 'No, but you need other people: to interview, and to test with. The course tells you exactly how to ask them. If you can recruit one friend to go through it with you, do; a partner makes brainstorming and testing much better.'],
  ['How long does it take?', `The ${ALL_LESSONS.length} lessons take about ten hours to read and watch. The real time is the fieldwork. One stage a week is a good pace: six weeks for the core process. Or do the one-hour crash course today.`],
  ['What does it cost? Where does my work go?', 'Nothing, and nowhere. There is no account and no tracking. Everything you type is stored only in your own browser. You can export it, print it, or erase it from the workbook page.'],
]

export default function Home() {
  const lessons = useStore((s) => s.lessons)
  const prog = progressOf(lessons)
  const next = nextLesson(lessons)
  const started = prog.done > 0

  return (
    <>
      <section className="hero dots">
        <div className="wrap hero-in">
          <div>
            <span className="eyebrow">A free, do-it-yourself design school</span>
            <h1 style={{ marginTop: 12 }}>Learn design thinking the way the d.school teaches it: <em>by doing it.</em></h1>
            <p className="lead">
              Start knowing nothing. Finish able to take any problem (a business idea, your next career move, whatever the world throws at you)
              from a vague hunch to something you have built and tested with real people. With <span className="underline-hand">a free workbook</span> to walk you through it.
            </p>
            <div className="row" style={{ marginTop: 22 }}>
              <Link className="btn primary" to={`/course/${next.id}`}>{started ? `Continue: ${next.title}` : 'Start the course'} →</Link>
              <Link className="btn sun" to="/course/start/crash-course">Try it in one hour</Link>
              <a className="btn" href={PDF_URL} download>⬇ Workbook PDF</a>
            </div>
            {started && <p className="small muted" style={{ marginTop: 12 }}>You are a <strong>{prog.level.name}</strong>: {prog.done} of {prog.total} lessons done.</p>}
            <div className="row" style={{ gap: 28, marginTop: 30 }}>
              {[[STAGES.length, 'stages'], [ALL_LESSONS.length, 'lessons'], [EXERCISES.length, 'exercises'], [METHODS.length, 'tools'], [CASES.length, 'case studies']].map(([n, l]) => (
                <div key={l}><div className="stat">{n}</div><div className="eyebrow">{l}</div></div>
              ))}
            </div>
          </div>
          <div style={{ position: 'relative' }}>
            <div style={{ transform: 'rotate(1.5deg)' }}>
              <Photo id="stickies-wall" ratio="4 / 3" caption="What thinking looks like when you get it out of your head: a wall of sticky notes." />
            </div>
            <div className="sticky" style={{ position: 'absolute', left: -18, bottom: 64, width: 170, transform: 'rotate(-5deg)' }}>Who is this really for?</div>
            <div className="sticky" style={{ position: 'absolute', right: -8, top: -18, width: 160, background: '#a9e3d1', transform: 'rotate(4deg)' }}>Build it badly. Today.</div>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="grid g4">
          {[
            ['coral', 'A process for anything', 'Five modes you can run in an hour or a year, on a product, a service, a career or a Sunday-night feeling.'],
            ['sky', 'A full toolkit', `${METHODS.length} methods, from empathy interviews to Wizard-of-Oz prototypes, each explained so you can use it alone.`],
            ['sun', 'Creative confidence', 'The quiet belief that you can make something new and survive showing it to people. Built in small, safe reps.'],
            ['mint', 'Something real', 'Not a certificate of attendance. A challenge of your own, researched, reframed, prototyped and tested.'],
          ].map(([c, t, d]) => (
            <div key={t} className={`card c-${c}`}><div className="card-top" /><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
      </section>

      <section className="section band">
        <div className="wrap">
          <div className="center" style={{ maxWidth: 760, margin: '0 auto 26px' }}>
            <span className="eyebrow">The process · from the d.school’s Process Guide</span>
            <h2>Five modes. Not steps: modes.</h2>
            <p>You will loop through them, skip back, and run them out of order. Tap each one.</p>
          </div>
          <ProcessHexes />
        </div>
      </section>

      <section className="section wrap">
        <div className="grid g2" style={{ alignItems: 'center', gap: 44 }}>
          <div>
            <span className="eyebrow">How it works</span>
            <h2>Learn it. Do it. Reflect.</h2>
            <p>The d.school hands students a real problem on day one. So does this. Every lesson has three beats:</p>
            <ol className="prose" style={{ paddingLeft: '1.2em' }}>
              <li><strong>Learn.</strong> A short read with a real story, a diagram, and a film from the people who shaped the field.</li>
              <li><strong>Do.</strong> A workbook exercise, right in the page, on <em>your</em> challenge. With worked examples when you are stuck.</li>
              <li><strong>Reflect.</strong> A quick check at the end of each stage that you could explain it to a friend.</li>
            </ol>
            <div className="row mt">
              <Link className="btn ink" to="/course">See the whole course</Link>
              <Link className="btn" to="/about">How this course was designed</Link>
            </div>
          </div>
          <Video id="kelley-confidence" />
        </div>
      </section>

      <section className="section band">
        <div className="wrap">
          <span className="eyebrow">Pick your challenge</span>
          <h2>Point it at whatever you care about</h2>
          <div className="grid g3 mt">
            <div className="card c-coral">
              <div className="card-top" />
              <h3>A business idea</h3>
              <p>Find a real need before you build anything. Then turn a tested idea into a one-page business and cheap experiments.</p>
              <p className="hand">“Is there a business in feeding night-shift nurses?”</p>
              <Link className="btn sm" to="/course/business">Stage 7 · Business →</Link>
            </div>
            <div className="card c-mint">
              <div className="card-top" />
              <h3>Your life</h3>
              <p>What to do next, designed rather than agonised over: a dashboard, a compass, three possible lives, and small prototypes of each.</p>
              <p className="hand">“Eight years an accountant. Now what?”</p>
              <Link className="btn sm" to="/course/life">Stage 8 · Life →</Link>
            </div>
            <div className="card c-navy">
              <div className="card-top" />
              <h3>Anything else</h3>
              <p>A stuck team, a school run, a clinic queue, a community project. If people are involved and the answer isn’t obvious, it fits.</p>
              <p className="hand">“Why does nobody come to our meetings?”</p>
              <Link className="btn sm" to="/course/mastery">Stage 9 · Mastery →</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section wrap">
        <div className="row spread" style={{ alignItems: 'flex-end', marginBottom: 20 }}>
          <div>
            <span className="eyebrow">The path</span>
            <h2 className="mb0">From novice to Ph.D.</h2>
          </div>
          <Link className="btn" to="/course">Open the course map →</Link>
        </div>
        <div className="grid g2">
          {STAGES.map((s) => (
            <Link key={s.slug} to={`/course/${s.slug}`} className={`card flat c-${s.color}`} style={{ display: 'grid', gridTemplateColumns: '52px 1fr', gap: 16, alignItems: 'center', padding: 16 }}>
              <span className="stage-num" style={{ width: 52, height: 52, fontSize: '1.3rem' }}>{s.n}</span>
              <span>
                <span className="eyebrow">{s.level} · {s.lessons.length} lessons</span>
                <strong style={{ display: 'block', fontFamily: 'var(--f-display)', fontSize: '1.2rem' }}>{s.title}</strong>
                <span className="small" style={{ display: 'block', lineHeight: 1.4 }}>{s.blurb}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {CASES.length > 0 && (
        <section className="section band">
          <div className="wrap">
            <div className="row spread" style={{ alignItems: 'flex-end', marginBottom: 20 }}>
              <div>
                <span className="eyebrow">Real projects</span>
                <h2 className="mb0">Stories you can check</h2>
              </div>
              <Link className="btn" to="/cases">All {CASES.length} case studies →</Link>
            </div>
            <div className="grid g3">
              {CASES.slice(0, 3).map((c) => (
                <Link key={c.id} to={`/cases/${c.id}`} className={`card c-${c.color}`}>
                  <div className="card-top" />
                  <span className="eyebrow on">{c.org} · {c.year}</span>
                  <h3 style={{ marginTop: 4 }}>{c.title}</h3>
                  <p>{c.hook}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section wrap">
        <div className="grid g2" style={{ gap: 28 }}>
          <div className="card c-sun" style={{ background: 'var(--sun-soft)' }}>
            <span className="eyebrow">The workbook</span>
            <h2>{EXERCISES.length} exercises. One challenge. Yours.</h2>
            <p>Fill it in online (it saves in your browser, no account) or download the PDF and work with a pen. Same exercises either way, each with a worked example.</p>
            <div className="row">
              <Link className="btn primary" to="/workbook">Open the online workbook</Link>
              <a className="btn" href={PDF_URL} download>⬇ Download the PDF</a>
            </div>
          </div>
          <div className="card c-coral" style={{ background: 'var(--coral-soft)' }}>
            <span className="eyebrow">The creative gym</span>
            <h2>Five minutes a day to stop saying “I’m not creative”.</h2>
            <p>Thirty circles, alternative uses, a daily dare. Tiny reps that build the nerve to make things and show them.</p>
            <Link className="btn ink" to="/gym">Do a rep now</Link>
          </div>
        </div>
      </section>

      <section className="section band">
        <div className="narrow">
          <span className="eyebrow">Fair questions</span>
          <h2>Before you start</h2>
          {FAQ.map(([q, a]) => (
            <details key={q} className="card flat" style={{ marginBottom: 10, padding: '14px 18px' }}>
              <summary style={{ cursor: 'pointer', fontWeight: 700, color: 'var(--ink)', fontSize: '1.05rem' }}>{q}</summary>
              <p style={{ marginTop: 10 }}>{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section wrap center">
        <p className="hand" style={{ fontSize: '2rem' }}>You already have everything you need.</p>
        <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.2rem)' }}>A problem. A pen. Someone to talk to.</h2>
        <div className="row" style={{ justifyContent: 'center', marginTop: 18 }}>
          <Link className="btn primary" to={`/course/${next.id}`}>{started ? 'Continue the course' : 'Start lesson one'} →</Link>
          <Link className="btn" to="/course/start/crash-course">Or do the whole thing in an hour</Link>
        </div>
      </section>
    </>
  )
}
