import { useEffect, useRef, useState } from 'react'
import { actions, useStore } from '../lib/store.jsx'

const NOTE_COLORS = ['#F7C325', '#FFB8A3', '#A8DDF5', '#A9E3D1', '#D9B8DA']

function useField(exId, field) {
  const value = useStore((s) => s.answers[exId]?.[field.id])
  const set = (v) => actions.setAnswer(exId, field.id, v)
  return [value, set]
}

function Label({ field }) {
  return (
    <>
      {field.label && <span className="flabel">{field.label}</span>}
      {field.hint && <p className="hint">{field.hint}</p>}
    </>
  )
}

function TextField({ exId, field }) {
  const [v, set] = useField(exId, field)
  return (
    <div className="field">
      <Label field={field} />
      <input className="input" type="text" value={v || ''} placeholder={field.ph || ''} aria-label={field.label} onChange={(e) => set(e.target.value)} />
    </div>
  )
}

function AreaField({ exId, field }) {
  const [v, set] = useField(exId, field)
  return (
    <div className="field">
      <Label field={field} />
      <textarea className="textarea" rows={field.rows || 3} value={v || ''} placeholder={field.ph || ''} aria-label={field.label} onChange={(e) => set(e.target.value)} />
    </div>
  )
}

function ListField({ exId, field }) {
  const [v, set] = useField(exId, field)
  const arr = Array.isArray(v) ? v : []
  const n = Math.max(field.n || 3, arr.length)
  const update = (i, val) => {
    const next = Array.from({ length: n }, (_, k) => arr[k] || '')
    next[i] = val
    set(next)
  }
  return (
    <div className="field">
      <Label field={field} />
      <div className="list-field">
        {Array.from({ length: n }, (_, i) => (
          <div className="li" key={i} style={field.labels ? { gridTemplateColumns: '1fr' } : undefined}>
            {field.labels ? <span className="eyebrow">{field.labels[i] || ''}</span> : <span className="n">{i + 1}</span>}
            <input className="input" type="text" value={arr[i] || ''} placeholder={field.ph || ''} aria-label={`${field.label} ${i + 1}`} onChange={(e) => update(i, e.target.value)} />
          </div>
        ))}
      </div>
      {!field.labels && (
        <button type="button" className="btn sm ghost no-print" onClick={() => set([...Array.from({ length: n }, (_, k) => arr[k] || ''), ...Array(field.more || 3).fill('')])}>
          + Add {field.more || 3} more
        </button>
      )}
    </div>
  )
}

function TableField({ exId, field }) {
  const [v, set] = useField(exId, field)
  const rows = Array.isArray(v) ? v : []
  const n = Math.max(field.rows || 3, rows.length)
  const update = (r, c, val) => {
    const next = Array.from({ length: n }, (_, k) => (rows[k] ? [...rows[k]] : []))
    next[r][c] = val
    set(next)
  }
  return (
    <div className="field">
      <Label field={field} />
      <div className="table-wrap">
        <table className="table-field">
          <thead>
            <tr>{field.cols.map((c) => <th key={c}>{c}</th>)}</tr>
          </thead>
          <tbody>
            {Array.from({ length: n }, (_, r) => (
              <tr key={r}>
                {field.cols.map((c, ci) => {
                  if (ci === 0 && field.firstCol && field.firstCol[r]) {
                    return <td key={ci} style={{ padding: '8px 10px', fontWeight: 650, fontSize: '0.9rem', background: 'var(--paper)' }}>{field.firstCol[r]}</td>
                  }
                  return (
                    <td key={ci}>
                      <textarea rows={1} value={rows[r]?.[ci] || ''} aria-label={`${c}, row ${r + 1}`} onChange={(e) => update(r, ci, e.target.value)} />
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!field.firstCol && (
        <button type="button" className="btn sm ghost no-print" onClick={() => set([...Array.from({ length: n }, (_, k) => rows[k] || []), []])}>
          + Add a row
        </button>
      )}
    </div>
  )
}

function QuadField({ exId, field }) {
  const [v, set] = useField(exId, field)
  const obj = v && typeof v === 'object' ? v : {}
  return (
    <div className="field">
      <Label field={field} />
      <div className="quad" style={{ gridTemplateColumns: `repeat(${field.cols || 2}, minmax(0, 1fr))` }}>
        {field.cells.map((c) => (
          <label className="cell" key={c.id}>
            <span>{c.label}</span>
            {c.hint && <small>{c.hint}</small>}
            <textarea value={obj[c.id] || ''} onChange={(e) => set({ ...obj, [c.id]: e.target.value })} />
          </label>
        ))}
      </div>
    </div>
  )
}

function MadlibField({ exId, field }) {
  const [v, set] = useField(exId, field)
  const obj = v && typeof v === 'object' ? v : {}
  return (
    <div className="field">
      <Label field={field} />
      <div className="madlib">
        {field.parts.map((p, i) =>
          typeof p === 'string' ? (
            <span key={i}>{p}</span>
          ) : (
            <input key={i} type="text" value={obj[p.id] || ''} placeholder={p.ph} aria-label={p.ph} size={Math.max((obj[p.id] || p.ph).length, 8)} onChange={(e) => set({ ...obj, [p.id]: e.target.value })} />
          ),
        )}
      </div>
    </div>
  )
}

function ScaleField({ exId, field }) {
  const [v, set] = useField(exId, field)
  const obj = v && typeof v === 'object' ? v : {}
  const max = field.max ?? 10
  return (
    <div className="field">
      <Label field={field} />
      {field.items.map((it) => (
        <div className="scale-row" key={it.id}>
          <span>{it.label}</span>
          <input type="range" min={field.min ?? 0} max={max} step="1" value={obj[it.id] ?? Math.round(max / 2)} aria-label={it.label} onChange={(e) => set({ ...obj, [it.id]: Number(e.target.value) })} style={{ opacity: obj[it.id] == null ? 0.45 : 1 }} />
          <output>{obj[it.id] ?? '–'}</output>
        </div>
      ))}
    </div>
  )
}

function CheckField({ exId, field }) {
  const [v, set] = useField(exId, field)
  const obj = v && typeof v === 'object' ? v : {}
  return (
    <div className="field">
      <Label field={field} />
      <div className="checklist">
        {field.items.map((it, i) => (
          <label key={i}>
            <input type="checkbox" checked={!!obj[i]} onChange={(e) => set({ ...obj, [i]: e.target.checked })} />
            <span>{it}</span>
          </label>
        ))}
      </div>
    </div>
  )
}

function ChoiceField({ exId, field }) {
  const [v, set] = useField(exId, field)
  return (
    <div className="field">
      <Label field={field} />
      <div className="tag-row" role="group" aria-label={field.label}>
        {field.options.map((o) => (
          <button type="button" key={o} className="chip" style={{ textTransform: 'none', letterSpacing: 0, fontFamily: 'var(--f-body)', fontSize: '0.9rem', padding: '7px 13px' }} aria-pressed={v === o} onClick={() => set(v === o ? '' : o)}>
            {o}
          </button>
        ))}
      </div>
    </div>
  )
}

function BoardField({ exId, field }) {
  const [v, set] = useField(exId, field)
  const notes = Array.isArray(v) ? v : []
  const [color, setColor] = useState(NOTE_COLORS[0])
  const add = () => set([...notes, { t: '', c: color }])
  return (
    <div className="field">
      <Label field={field} />
      <div className="row no-print" style={{ marginBottom: 10 }}>
        <button type="button" className="btn sm sun" onClick={add}>+ Add a note</button>
        <div className="swatches" role="group" aria-label="Note colour">
          {NOTE_COLORS.map((c) => (
            <button type="button" key={c} aria-label={`Colour ${c}`} aria-pressed={c === color} style={{ background: c, outline: c === color ? '3px solid var(--sky)' : 'none' }} onClick={() => setColor(c)} />
          ))}
        </div>
        <span className="saved">{notes.length} note{notes.length === 1 ? '' : 's'}</span>
      </div>
      <div className="board dots">
        {notes.length === 0 && <p className="muted small" style={{ margin: 'auto' }}>Your wall is empty. Add a note for every quote and observation.</p>}
        {notes.map((n, i) => (
          <div className="note" key={i} style={{ background: n.c, transform: `rotate(${((i * 37) % 5) - 2}deg)` }}>
            <textarea value={n.t} aria-label={`Note ${i + 1}`} autoFocus={n.t === '' && i === notes.length - 1} onChange={(e) => set(notes.map((x, k) => (k === i ? { ...x, t: e.target.value } : x)))} />
            <button type="button" aria-label="Remove note" onClick={() => set(notes.filter((_, k) => k !== i))}>×</button>
          </div>
        ))}
      </div>
    </div>
  )
}

const TYPES = { text: TextField, area: AreaField, list: ListField, table: TableField, quad: QuadField, madlib: MadlibField, scale: ScaleField, check: CheckField, choice: ChoiceField, board: BoardField }

export function Field({ exId, field }) {
  const C = TYPES[field.type]
  return C ? <C exId={exId} field={field} /> : null
}

export function Timer({ minutes }) {
  const [left, setLeft] = useState(minutes * 60)
  const [on, setOn] = useState(false)
  const ref = useRef(null)
  useEffect(() => {
    if (!on) return undefined
    ref.current = setInterval(() => setLeft((l) => (l <= 1 ? 0 : l - 1)), 1000)
    return () => clearInterval(ref.current)
  }, [on])
  useEffect(() => { if (left === 0) setOn(false) }, [left])
  const mm = String(Math.floor(left / 60)).padStart(2, '0')
  const ss = String(left % 60).padStart(2, '0')
  return (
    <div className={`timer no-print${left === 0 ? ' done' : ''}`} role="timer" aria-live="off">
      <span className="eyebrow">Timer</span>
      <span className="t">{left === 0 ? 'Time!' : `${mm}:${ss}`}</span>
      <button type="button" className="btn sm" onClick={() => setOn((o) => !o)} disabled={left === 0}>{on ? 'Pause' : left === minutes * 60 ? 'Start' : 'Resume'}</button>
      <button type="button" className="btn sm ghost" onClick={() => { setOn(false); setLeft(minutes * 60) }}>Reset</button>
    </div>
  )
}
