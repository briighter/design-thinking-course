import { EXERCISES } from '../data/exercises.js'
import { STAGES } from '../data/curriculum.js'
import { isFilled } from './store.jsx'

function fieldToMd(f, v) {
  if (!isFilled(v)) return ''
  const head = f.label ? `**${f.label}**\n\n` : ''
  switch (f.type) {
    case 'text':
    case 'area':
    case 'choice':
      return `${head}${v}\n`
    case 'list':
      return `${head}${v.map((x, i) => (x ? `${f.labels ? `- _${f.labels[i]}_ ` : `${i + 1}. `}${x}` : '')).filter(Boolean).join('\n')}\n`
    case 'table': {
      const rows = v.map((r, i) => f.cols.map((_, c) => (c === 0 && f.firstCol?.[i] ? f.firstCol[i] : (r?.[c] || '')).replace(/\n/g, ' ')))
        .filter((r, i) => (v[i] || []).some(isFilled))
      return `${head}| ${f.cols.join(' | ')} |\n|${f.cols.map(() => ' --- ').join('|')}|\n${rows.map((r) => `| ${r.join(' | ')} |`).join('\n')}\n`
    }
    case 'quad':
      return `${head}${f.cells.filter((c) => isFilled(v[c.id])).map((c) => `- **${c.label}:** ${v[c.id]}`).join('\n')}\n`
    case 'madlib':
      return `${head}> ${f.parts.map((p) => (typeof p === 'string' ? p : v[p.id] || '____')).join('')}\n`
    case 'scale':
      return `${head}${f.items.filter((it) => v[it.id] != null).map((it) => `- ${it.label}: ${v[it.id]}/${f.max ?? 10}`).join('\n')}\n`
    case 'check':
      return `${head}${f.items.map((it, i) => `- [${v[i] ? 'x' : ' '}] ${it}`).join('\n')}\n`
    case 'board':
      return `${head}${v.filter((n) => n.t).map((n) => `- ${n.t}`).join('\n')}\n`
    default:
      return ''
  }
}

export function workbookMarkdown(state) {
  const out = ['# My design thinking workbook', '', `_Open Studio · exported ${new Date().toISOString().slice(0, 10)}_`, '']
  for (const s of STAGES) {
    const parts = []
    for (const ex of EXERCISES.filter((e) => e.stage === s.slug)) {
      const a = state.answers[ex.id] || {}
      const body = ex.fields.map((f) => fieldToMd(f, a[f.id])).filter(Boolean)
      if (body.length) parts.push(`### ${ex.title}${state.done[ex.id] ? ' ✓' : ''}\n\n${body.join('\n')}`)
    }
    if (parts.length) out.push(`## ${s.n} · ${s.title}`, '', ...parts)
  }
  return out.join('\n')
}

export function download(name, text, type = 'text/plain') {
  const url = URL.createObjectURL(new Blob([text], { type }))
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 500)
}
