// Content integrity check: every reference in lessons and data must resolve.
// Usage: npm run check
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { STAGES } from '../src/data/curriculum.js'
import { EXERCISES, EX_BY_ID } from '../src/data/exercises.js'
import { METHODS, METHODS_BY_ID } from '../src/data/methods.js'
import { CASES, CASES_BY_ID } from '../src/data/cases.js'
import { VIDEOS } from '../src/data/videos.js'

const PHOTOS = JSON.parse(readFileSync(new URL('../src/data/photos.json', import.meta.url)))
const FIGS = ['process', 'diverge-converge', 'dfv', 'empathy-map', 'ladder', 'pov', 'hmw-scope', 'fidelity', 'feedback-grid', 'loop', 'journey', 'dashboard', 'odyssey', 'abilities', 'timeline', 'rings', 'assumption-map', 'idea-curve', 'say-do']
const lessonIds = new Set(STAGES.flatMap((s) => s.lessons.map((l) => `${s.slug}/${l.slug}`)))
const errors = []
const err = (m) => errors.push(m)
let words = 0

for (const s of STAGES) {
  if (!existsSync(new URL(`../src/data/quiz/${s.quiz}.js`, import.meta.url))) err(`missing quiz file for stage ${s.slug}`)
  for (const l of s.lessons) {
    const path = new URL(`../src/content/lessons/${s.slug}/${l.slug}.mdx`, import.meta.url)
    if (!existsSync(path)) { err(`missing lesson ${s.slug}/${l.slug}`); continue }
    const src = readFileSync(path, 'utf8')
    words += src.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length
    const refs = (tag, attr = 'id') => [...src.matchAll(new RegExp(`<${tag}\\s[^>]*?${attr}="([^"]+)"`, 'g'))].map((m) => m[1])
    for (const id of refs('Do')) if (!EX_BY_ID[id]) err(`${s.slug}/${l.slug}: unknown exercise ${id}`)
    for (const id of l.ex || []) if (!refs('Do').includes(id)) err(`${s.slug}/${l.slug}: exercise ${id} is listed in curriculum but has no <Do>`)
    for (const id of refs('Photo')) if (!PHOTOS[id]) err(`${s.slug}/${l.slug}: unknown photo ${id}`)
    for (const id of refs('Video')) if (!VIDEOS[id]) err(`${s.slug}/${l.slug}: unknown video ${id}`)
    for (const id of refs('Method')) if (!METHODS_BY_ID[id]) err(`${s.slug}/${l.slug}: unknown method ${id}`)
    for (const id of refs('Case')) if (!CASES_BY_ID[id]) err(`${s.slug}/${l.slug}: unknown case ${id}`)
    for (const n of refs('Fig', 'name')) if (!FIGS.includes(n)) err(`${s.slug}/${l.slug}: unknown figure ${n}`)
    for (const m of src.matchAll(/\]\(#\/([^)\s]+)\)/g)) {
      const [a, b, c] = m[1].split('/')
      if (a === 'course' && b && c && !lessonIds.has(`${b}/${c}`)) err(`${s.slug}/${l.slug}: broken lesson link ${m[1]}`)
      if (a === 'course' && b && !c && !STAGES.some((x) => x.slug === b)) err(`${s.slug}/${l.slug}: broken stage link ${m[1]}`)
      if (a === 'toolkit' && b && !METHODS_BY_ID[b]) err(`${s.slug}/${l.slug}: broken toolkit link ${m[1]}`)
      if (a === 'cases' && b && !CASES_BY_ID[b]) err(`${s.slug}/${l.slug}: broken case link ${m[1]}`)
    }
  }
}
const used = new Set(STAGES.flatMap((s) => s.lessons.flatMap((l) => l.ex || [])))
for (const e of EXERCISES) if (!used.has(e.id)) err(`exercise ${e.id} is not taught in any lesson`)
for (const m of METHODS) {
  if (m.ex && !EX_BY_ID[m.ex]) err(`method ${m.id}: unknown exercise ${m.ex}`)
  if (m.lesson && !lessonIds.has(m.lesson)) err(`method ${m.id}: unknown lesson ${m.lesson}`)
}
for (const c of CASES) {
  if (c.photo && !PHOTOS[c.photo]) err(`case ${c.id}: unknown photo ${c.photo}`)
  if (c.video && !VIDEOS[c.video]) err(`case ${c.id}: unknown video ${c.video}`)
}
for (const f of readdirSync(new URL('../src/data/quiz/', import.meta.url))) {
  const q = (await import(`../src/data/quiz/${f}`)).default
  q.forEach((x, i) => { if (!(x.a >= 0 && x.a < x.o.length) || !x.why) err(`quiz ${f} question ${i + 1} is malformed`) })
}

console.log(`${lessonIds.size} lessons (${words} words) · ${EXERCISES.length} exercises · ${METHODS.length} methods · ${CASES.length} cases`)
if (errors.length) { console.error(errors.map((e) => `✗ ${e}`).join('\n')); process.exit(1) }
console.log('✓ all references resolve')
