import { useSyncExternalStore } from 'react'

// One small persisted store for everything the learner creates:
// workbook answers, finished lessons, quiz scores, profile and theme.
const KEY = 'openstudio:v1'

const blank = () => ({
  answers: {},   // { [exerciseId]: { [fieldId]: value } }
  done: {},      // { [exerciseId]: true }
  lessons: {},   // { ['stage/lesson']: true }
  quiz: {},      // { [quizId]: { score, total } }
  profile: { name: '', track: '' },
  gym: { reps: 0, last: '' },
  theme: 'light',
})

function load() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return { ...blank(), ...JSON.parse(raw) }
  } catch { /* storage unavailable: run in memory */ }
  const s = blank()
  try {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) s.theme = 'dark'
  } catch { /* ignore */ }
  return s
}

let state = load()
const listeners = new Set()
let timer = null

function persist() {
  clearTimeout(timer)
  timer = setTimeout(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* ignore */ }
  }, 250)
}

function set(next) {
  state = next
  persist()
  listeners.forEach((l) => l())
}

const subscribe = (l) => { listeners.add(l); return () => listeners.delete(l) }

export function useStore(selector = (s) => s) {
  return useSyncExternalStore(subscribe, () => selector(state))
}

export const getState = () => state

export const actions = {
  setAnswer(exId, fieldId, value) {
    set({ ...state, answers: { ...state.answers, [exId]: { ...(state.answers[exId] || {}), [fieldId]: value } } })
  },
  setDone(exId, v) {
    set({ ...state, done: { ...state.done, [exId]: v } })
  },
  setLesson(id, v) {
    set({ ...state, lessons: { ...state.lessons, [id]: v } })
  },
  setQuiz(id, score, total) {
    set({ ...state, quiz: { ...state.quiz, [id]: { score, total } } })
  },
  setProfile(patch) {
    set({ ...state, profile: { ...state.profile, ...patch } })
  },
  setTheme(theme) {
    set({ ...state, theme })
  },
  gymRep() {
    const today = new Date().toISOString().slice(0, 10)
    set({ ...state, gym: { reps: (state.gym?.reps || 0) + 1, last: today } })
  },
  importAll(obj) {
    set({ ...blank(), ...obj })
  },
  resetAll() {
    set({ ...blank(), theme: state.theme })
  },
}

// Has the learner typed anything meaningful into this exercise?
export function isFilled(v) {
  if (v == null) return false
  if (typeof v === 'string') return v.trim().length > 0
  if (typeof v === 'number') return true
  if (typeof v === 'boolean') return v
  if (Array.isArray(v)) return v.some(isFilled)
  if (typeof v === 'object') return Object.values(v).some(isFilled)
  return false
}
