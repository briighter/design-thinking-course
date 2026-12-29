import { useRoute } from './lib/router.jsx'
import { Footer, Nav } from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Course from './pages/Course.jsx'
import Lesson from './pages/Lesson.jsx'
import Workbook from './pages/Workbook.jsx'
import WorkbookPrint from './pages/WorkbookPrint.jsx'
import Toolkit from './pages/Toolkit.jsx'
import Cases from './pages/Cases.jsx'
import Gym from './pages/Gym.jsx'
import Library from './pages/Library.jsx'
import About from './pages/About.jsx'
import Certificate from './pages/Certificate.jsx'
import { findStage } from './data/curriculum.js'
import { Link } from './lib/router.jsx'

function NotFound() {
  return (
    <div className="narrow section center">
      <p className="hand">Nothing on this wall yet.</p>
      <h1>Page not found</h1>
      <p><Link className="btn primary" to="/">Back to the studio</Link></p>
    </div>
  )
}

function pick(route) {
  const [a, b, c] = route.segs
  if (!a) return <Home />
  if (a === 'course') {
    if (!b) return <Course />
    const stage = findStage(b)
    if (!stage) return <NotFound />
    return <Lesson stage={stage} slug={c || stage.lessons[0].slug} />
  }
  if (a === 'workbook') return b === 'print' ? <WorkbookPrint blank={route.query.blank === '1'} /> : <Workbook stage={b} />
  if (a === 'toolkit') return <Toolkit id={b} />
  if (a === 'cases') return <Cases id={b} />
  if (a === 'gym') return <Gym />
  if (a === 'library') return <Library tab={b} />
  if (a === 'about') return <About />
  if (a === 'certificate') return <Certificate />
  return <NotFound />
}

export default function App() {
  const route = useRoute()
  return (
    <>
      <Nav path={route.path} />
      <main id="main">{pick(route)}</main>
      <Footer />
    </>
  )
}
