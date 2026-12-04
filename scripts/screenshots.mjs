// Screenshots every route in src/routes.json at desktop, tablet and mobile widths.
// Usage: node scripts/screenshots.mjs [baseUrl]
// Default baseUrl is the local preview (run `npm run build && npm run preview` first).
import { chromium } from 'playwright'
import { readFileSync, mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const base = (process.argv[2] || 'http://localhost:4173').replace(/\/$/, '')
const routes = JSON.parse(readFileSync(new URL('../src/routes.json', import.meta.url)))
const widths = { desktop: [1280, 800], tablet: [768, 1024], mobile: [375, 812] }
const outDir = new URL('../docs/screenshots/', import.meta.url)
mkdirSync(outDir, { recursive: true })

const browser = await chromium.launch()
for (const [label, [width, height]] of Object.entries(widths)) {
  const page = await browser.newPage({ viewport: { width, height } })
  for (const { path, name } of routes) {
    await page.goto(base + path, { waitUntil: 'networkidle' })
    const file = `${name}-${label}.png`
    await page.screenshot({ path: fileURLToPath(new URL(file, outDir)), fullPage: true })
    console.log('saved docs/screenshots/' + file)
  }
  await page.close()
}
await browser.close()
