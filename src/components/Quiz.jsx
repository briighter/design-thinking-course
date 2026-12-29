import { useState } from 'react'
import { QUIZZES } from '../data/quizzes.js'
import { actions, useStore } from '../lib/store.jsx'

export default function Quiz({ id }) {
  const quiz = QUIZZES[id]
  const saved = useStore((s) => s.quiz[id])
  const [picked, setPicked] = useState({})
  if (!quiz) return null
  const answered = Object.keys(picked).length
  const score = quiz.filter((q, i) => picked[i] === q.a).length
  const pick = (qi, oi) => {
    if (picked[qi] != null) return
    const next = { ...picked, [qi]: oi }
    setPicked(next)
    if (Object.keys(next).length === quiz.length) {
      actions.setQuiz(id, quiz.filter((q, i) => next[i] === q.a).length, quiz.length)
    }
  }
  return (
    <section className="quiz no-print" aria-label="Check your understanding">
      <header className="quiz-head">
        <h3>Check your understanding</h3>
        <span className="chip">{answered === quiz.length ? `${score} / ${quiz.length}` : saved ? `Best so far: ${saved.score} / ${saved.total}` : `${quiz.length} questions`}</span>
      </header>
      {quiz.map((q, qi) => (
        <div className="quiz-q" key={qi}>
          <p className="q">{qi + 1}. {q.q}</p>
          <div className="quiz-opts">
            {q.o.map((o, oi) => {
              const done = picked[qi] != null
              const cls = done ? (oi === q.a ? 'right' : oi === picked[qi] ? 'wrong' : '') : ''
              return <button type="button" key={oi} className={cls} disabled={done} onClick={() => pick(qi, oi)}>{o}</button>
            })}
          </div>
          {picked[qi] != null && <p className="quiz-why"><strong>{picked[qi] === q.a ? 'Yes.' : 'Not quite.'}</strong> {q.why}</p>}
        </div>
      ))}
      {answered === quiz.length && (
        <div className="quiz-q">
          <button type="button" className="btn sm" onClick={() => setPicked({})}>Try again</button>
        </div>
      )}
    </section>
  )
}
