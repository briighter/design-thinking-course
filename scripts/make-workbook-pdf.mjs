// Renders the blank printable workbook (#/workbook/print?blank=1) to a PDF with headless Chromium.
// Usage: npm run build && npm run workbook:pdf   (then build again so dist/ picks up the new PDF)
// Needs Playwright with Chromium available (`npm i -D playwright && npx playwright install chromium`
// if it is not already on your machine).
import { createRequire } from 'node:module'
import { mkdir } from 'node:fs/promises'
import { preview } from 'vite'

const require = createRequire(import.meta.url)
const { chromium } = require('playwright')

const OUT = 'public/workbook/open-studio-workbook.pdf'
const server = await preview({ preview: { port: 4179, strictPort: false }, logLevel: 'silent' })
const url = server.resolvedUrls.local[0]
const browser = await chromium.launch()
try {
  const page = await browser.newPage()
  await page.goto(`${url}#/workbook/print?blank=1`, { waitUntil: 'networkidle' })
  await page.waitForSelector('.sheet .cover')
  await page.evaluate(() => document.fonts.ready)
  await mkdir('public/workbook', { recursive: true })
  await page.pdf({
    path: OUT,
    format: 'A4',
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate:
      '<div style="width:100%;font-size:8px;font-family:sans-serif;color:#666;padding:0 13mm;display:flex;justify-content:space-between;"><span>Open Studio · The Design Thinking Workbook · free to share, CC BY-NC-SA 4.0</span><span><span class="pageNumber"></span> / <span class="totalPages"></span></span></div>',
    margin: { top: '14mm', bottom: '16mm', left: '13mm', right: '13mm' },
  })
  console.log(`Wrote ${OUT}`)
} finally {
  await browser.close()
  await new Promise((r) => server.httpServer.close(r))
}
