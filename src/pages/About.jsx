import { Link } from '../lib/router.jsx'
import { ALL_LESSONS } from '../data/curriculum.js'
import { EXERCISES } from '../data/exercises.js'

const FEEDBACK = 'https://github.com/briighter/design-thinking-course/issues/new?title=I%20like%20%2F%20I%20wish%20%2F%20What%20if&body=I%20like%E2%80%A6%0A%0AI%20wish%E2%80%A6%0A%0AWhat%20if%E2%80%A6'

export default function About() {
  return (
    <>
      <div className="page-head c-mint">
        <div className="narrow">
          <span className="eyebrow">About · a case study in eating your own cooking</span>
          <h1>We design-thought the design thinking course</h1>
          <p>It would be odd to teach this method with a course built any other way. Here is how the five modes shaped what you are looking at, including the parts that are still weak.</p>
        </div>
      </div>

      <div className="narrow section tight prose" style={{ maxWidth: 820 }}>
        <section className="c-coral">
          <span className="chip fill">1 · Empathize</span>
          <h2 style={{ marginTop: 10 }}>Who is this for, and what do they need?</h2>
          <p>
            The brief came from one person, in their own words. They wanted something that could stand in for going to the d.school: start knowing nothing,
            finish able to use design thinking on a business idea, on “what to do with my life”, or on anything else. They wanted a workbook they could download or fill in
            online, real pictures and films, real case studies, and to come out more creative, more confident, and seeing the world differently.
          </p>
          <p>Reading that the way the course teaches you to read an interview, a few things stand out:</p>
          <div className="stickies">
            <div className="sticky">“as if you did go”: the gap isn’t information, it’s the <b>experience</b></div>
            <div className="sticky">business idea AND life: one method, <b>very different</b> problems</div>
            <div className="sticky">“feeling like you could do anything”: the real goal is <b>confidence</b></div>
            <div className="sticky">“the real process is out there”: wants it <b>faithful and sourced</b></div>
            <div className="sticky">studying <b>alone</b>: no team, no coach, no studio wall</div>
          </div>
          <p>
            <strong>Honest limitation:</strong> one brief is thin empathy work. We supplemented it with what d.school teachers have published about how beginners
            struggle (they skip empathy, fall in love with first ideas, and polish prototypes), but nobody has watched real learners use this site yet. That is what the feedback link below is for.
          </p>
        </section>

        <section className="c-sky">
          <span className="chip fill">2 · Define</span>
          <h2 style={{ marginTop: 10 }}>The point of view</h2>
          <blockquote>
            <p>A curious self-starter who will never sit in a d.school studio needs a way to practise the whole process on a problem they own, because confidence comes from doing, and at home there is nobody to push them into doing it.</p>
          </blockquote>
          <p>That reframes the job. The problem is not “explain design thinking” (the internet is full of explanations). It is “get someone working alone to actually go and talk to a stranger”. Which gave us these questions:</p>
          <ul>
            <li>How might we stand in for the <strong>coach</strong> who says “stop reading, go and do it”?</li>
            <li>How might we stand in for the <strong>studio wall</strong> where work piles up and stays visible?</li>
            <li>How might we make one course work for a <strong>business idea and a life decision</strong>?</li>
            <li>How might we build <strong>confidence</strong>, not just knowledge?</li>
            <li>How might we stay <strong>faithful to the source</strong> without pretending to be it?</li>
          </ul>
        </section>

        <section className="c-sun">
          <span className="chip fill">3 · Ideate</span>
          <h2 style={{ marginTop: 10 }}>Ideas we kept, and ideas we dropped</h2>
          <table>
            <thead><tr><th>Question</th><th>What we built</th><th>What we dropped, and why</th></tr></thead>
            <tbody>
              <tr><td>The coach</td><td>Every lesson ends in an exercise, embedded in the page, with a timer, steps and a worked example.</td><td>Hours of lecture video: it would recreate the thing the d.school deliberately avoids.</td></tr>
              <tr><td>The studio wall</td><td>A workbook that collects everything you make, a sticky-note board, a printable version.</td><td>Accounts and cloud sync: more friction and less privacy than a self-study tool needs.</td></tr>
              <tr><td>Business and life</td><td>One core process, two optional tracks, and two characters (Maya and Dev) worked through every exercise.</td><td>Two separate courses: the point is that it is one method.</td></tr>
              <tr><td>Confidence</td><td>A starting-line check you repeat at the end, a creative gym, a daily dare, levels that reward doing.</td><td>Points and streaks: they reward clicking, not courage.</td></tr>
              <tr><td>Faithful, not fake</td><td>A sources page, method credits, “check the story” notes on every case, a lesson on the critiques.</td><td>Borrowing the d.school’s name or look.</td></tr>
            </tbody>
          </table>
        </section>

        <section className="c-mint">
          <span className="chip fill">4 · Prototype</span>
          <h2 style={{ marginTop: 10 }}>What you are using is version one</h2>
          <p>
            {ALL_LESSONS.length} lessons, {EXERCISES.length} exercises, a toolkit, case studies, a gym and a workbook you can print. It is a static website with no server:
            your work never leaves your browser. The exercises are plain data, which is why the same definition can appear in a lesson, in the online workbook and in the PDF.
          </p>
          <p>Things we know are rough: the photographs are limited to what is freely licensed (there is no open photo of a pirate-ship MRI scanner, so we say so rather than fake one); sketching still happens on paper; and you have to find your own interviewees.</p>
        </section>

        <section className="c-navy">
          <span className="chip fill">5 · Test</span>
          <h2 style={{ marginTop: 10 }}>Now it is your turn to test us</h2>
          <p>
            Before release we checked that every page loads, every exercise saves and prints, and every source is listed. What we have not done is the test that matters:
            watching real people try to learn from it. So, in the format the course teaches:
          </p>
          <div className="compare" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
            <div><span className="tag">I like…</span><p>what worked for you</p></div>
            <div><span className="tag">I wish…</span><p>what got in your way</p></div>
            <div><span className="tag">What if…</span><p>what we should try</p></div>
          </div>
          <div className="row">
            <a className="btn primary" href={FEEDBACK} target="_blank" rel="noreferrer">Leave feedback ↗</a>
            <Link className="btn" to="/library/sources">See the sources</Link>
          </div>
        </section>

        <hr />
        <h2>The small print</h2>
        <p>
          Open Studio is an independent, unofficial learning project. It is not affiliated with or endorsed by Stanford University, the Hasso Plattner Institute of Design
          (the d.school) or IDEO, and completing it confers no academic credential. “d.school” and “IDEO” are names of their respective owners and are used here only to
          credit sources. Methods adapted from the d.school’s Bootleg and Process Guide are shared under the same Creative Commons BY-NC-SA terms. The life-design tools are
          summarised from Bill Burnett and Dave Evans’ <em>Designing Your Life</em>; buy the book and use their own worksheets. Photographs are credited on the <Link to="/library/credits">credits page</Link>.
        </p>
      </div>
    </>
  )
}
