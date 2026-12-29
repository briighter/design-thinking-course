// One file per stage in ./quiz/<stage>.js, each `export default [{ q, o: [..4 options], a: indexOfCorrect, why }]`
const mods = import.meta.glob('./quiz/*.js', { eager: true })
export const QUIZZES = Object.fromEntries(
  Object.entries(mods).map(([path, m]) => [path.replace('./quiz/', '').replace('.js', ''), m.default]),
)
