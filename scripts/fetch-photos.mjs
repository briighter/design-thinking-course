// Downloads every photograph in src/data/photos.json into public/photos/ and records it in
// src/data/photos.local.json, so the site serves its own copies instead of hot-linking Wikimedia Commons.
// Usage: node scripts/fetch-photos.mjs   (needs network access to upload.wikimedia.org)
// Files that fail to download are left out; the site falls back to the remote URL for those.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { extname } from 'node:path'

const run = promisify(execFile)
const photos = JSON.parse(await readFile('src/data/photos.json', 'utf8'))
await mkdir('public/photos', { recursive: true })
const local = {}
for (const [id, p] of Object.entries(photos)) {
  const ext = (extname(new URL(p.src).pathname) || '.jpg').toLowerCase()
  const out = `public/photos/${id}${ext}`
  try {
    // curl honours the proxy and CA settings of the environment it runs in.
    await run('curl', ['-fsSL', '--max-time', '60', '-A', 'open-studio-course-build/2.0 (static site image fetch)', '-o', out, p.src])
    const head = (await readFile(out)).subarray(0, 4).toString('hex')
    if (!/^(ffd8|8950)/.test(head)) throw new Error('not an image')
    local[id] = `photos/${id}${ext}`
    console.log(`✓ ${id}`)
  } catch (e) {
    console.log(`✗ ${id}: ${String(e.message).split('\n')[0]}`)
  }
  await new Promise((r) => setTimeout(r, 400))
}
await writeFile('src/data/photos.local.json', `${JSON.stringify(local, null, 1)}\n`)
console.log(`${Object.keys(local).length}/${Object.keys(photos).length} photos stored locally`)
