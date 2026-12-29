import { useEffect, useState } from 'react'
import { Link } from '../lib/router.jsx'
import { actions, useStore } from '../lib/store.jsx'
import { progressOf } from '../data/curriculum.js'

export function Logo() {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true">
      <path d="M32 4l24.2 14v28L32 60 7.8 46V18z" fill="var(--sun)" stroke="var(--line)" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="32" cy="32" r="10" fill="var(--coral)" stroke="var(--line)" strokeWidth="3" />
    </svg>
  )
}

const LINKS = [['/course', 'Course'], ['/workbook', 'Workbook'], ['/toolkit', 'Toolkit'], ['/cases', 'Case studies'], ['/gym', 'Creative gym'], ['/library', 'Library']]

export function Nav({ path }) {
  const [open, setOpen] = useState(false)
  const theme = useStore((s) => s.theme)
  const lessons = useStore((s) => s.lessons)
  const prog = progressOf(lessons)
  useEffect(() => { setOpen(false) }, [path])
  useEffect(() => { document.documentElement.dataset.theme = theme }, [theme])
  return (
    <header className="nav">
      <div className="wrap nav-in">
        <Link to="/" className="brand"><Logo />Open Studio</Link>
        <button type="button" className="icon-btn menu-btn" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M4 7h16M4 12h16M4 17h16" /></svg>
        </button>
        <nav className={`nav-links${open ? ' open' : ''}`} aria-label="Main">
          {LINKS.map(([to, label]) => (
            <Link key={to} to={to} aria-current={path === to || path.startsWith(`${to}/`) ? 'page' : undefined}>{label}</Link>
          ))}
          <button type="button" className="icon-btn" aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} onClick={() => actions.setTheme(theme === 'dark' ? 'light' : 'dark')}>
            {theme === 'dark' ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="12" cy="12" r="4.5" /><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8" /></svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round"><path d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z" /></svg>
            )}
          </button>
        </nav>
      </div>
      <div className="progress-line" role="progressbar" aria-label="Course progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(prog.pct * 100)}>
        <i style={{ width: `${prog.pct * 100}%` }} />
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="footer no-print">
      <div className="wrap">
        <div className="grid g4">
          <div>
            <div className="brand" style={{ color: 'var(--paper)' }}><Logo />Open Studio</div>
            <p style={{ marginTop: 10, opacity: 0.85 }}>A free, self-paced design thinking school. Learn it by doing it.</p>
          </div>
          <div>
            <h4>Learn</h4>
            <ul>
              <li><Link to="/course">The course</Link></li>
              <li><Link to="/course/start/crash-course">One-hour crash course</Link></li>
              <li><Link to="/toolkit">Method toolkit</Link></li>
              <li><Link to="/cases">Case studies</Link></li>
            </ul>
          </div>
          <div>
            <h4>Do</h4>
            <ul>
              <li><Link to="/workbook">Online workbook</Link></li>
              <li><a href="./workbook/open-studio-workbook.pdf" download>Download the workbook (PDF)</a></li>
              <li><Link to="/gym">Creative gym</Link></li>
              <li><Link to="/certificate">Certificate</Link></li>
            </ul>
          </div>
          <div>
            <h4>About</h4>
            <ul>
              <li><Link to="/library">Library and sources</Link></li>
              <li><Link to="/about">How this course was designed</Link></li>
              <li><Link to="/library/credits">Photo credits</Link></li>
            </ul>
          </div>
        </div>
        <p className="fine">
          Open Studio is an independent, unofficial learning project. It is not affiliated with, endorsed by, or a substitute for a credential from
          Stanford University, the Hasso Plattner Institute of Design (d.school), or IDEO. It teaches publicly documented methods and links to the
          original sources. Method descriptions adapted from d.school materials are shared under the same Creative Commons BY-NC-SA terms; see the Library.
        </p>
      </div>
    </footer>
  )
}
