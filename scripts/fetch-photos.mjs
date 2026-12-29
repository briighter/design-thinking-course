// Downloads every photograph in src/data/photos.json into public/photos/ and records it in
// src/data/photos.local.json, so the site serves its own copies instead of hot-linking Wikimedia Commons.
// Usage: node scripts/fetch-photos.mjs   (needs network access to upload.wikimedia.org)
// Safe to re-run: files already downloaded are kept. Wikimedia rate-limits anonymous downloads (HTTP 429),
// so the script goes slowly and retries. Files that still fail are left out; the site falls back to the
// remote URL for those.
import { mkdir, readFile, writeFile, rm } from 'node:fs/promises'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { extname } from 'node:path'

const run = promisify(execFile)
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const photos = JSON.parse(await readFile('src/data/photos.json', 'utf8'))
const UA = 'open-studio-course-build/2.0 (static site image fetch)'
const isImage = async (file) => {
  try {
    return /^(ffd8|8950)/.test((await readFile(file)).subarray(0, 4).toString('hex'))
  } catch {
    return false
  }
}

await mkdir('public/photos', { recursive: true })
const local = {}
for (const [id, p] of Object.entries(photos)) {
  const ext = (extname(new URL(p.src).pathname) || '.jpg').toLowerCase()
  const out = `public/photos/${id}${ext}`
  if (await isImage(out)) {
    local[id] = `photos/${id}${ext}`
    console.log(`· ${id} (already here)`)
    continue
  }
  // Commons only renders thumbnails at fixed widths, and throttles ones that are not already cached.
  // Try the preferred width first, then the neighbouring standard widths.
  const urls = /\/thumb\//.test(p.src) ? [1280, 960, 1920].map((w) => p.src.replace(/\/\d+px-([^/]+)$/, `/${w}px-$1`)) : [p.src]
  let status = ''
  for (let attempt = 0; attempt < 9; attempt++) {
    const url = urls[attempt % urls.length]
    // curl honours the proxy and CA settings of the environment it runs in.
    const { stdout } = await run('curl', ['-sL', '--max-time', '90', '-A', UA, '-o', out, '-w', '%{http_code}', url]).catch((e) => ({ stdout: `curl ${e.code}` }))
    status = stdout
    if (status === '200' && (await isImage(out))) break
    await rm(out, { force: true })
    await sleep(status === '429' ? 11000 : 3000)
  }
  if (await isImage(out)) {
    local[id] = `photos/${id}${ext}`
    console.log(`✓ ${id}`)
  } else {
    console.log(`✗ ${id}: HTTP ${status}`)
  }
  await writeFile('src/data/photos.local.json', `${JSON.stringify(local, null, 1)}\n`)
  await sleep(4000)
}
await writeFile('src/data/photos.local.json', `${JSON.stringify(local, null, 1)}\n`)
console.log(`${Object.keys(local).length}/${Object.keys(photos).length} photos stored locally`)
