// Renders docs/REPORT.md to docs/REPORT.pdf (images resolve relative to docs/).
import { chromium } from 'playwright'
import { marked } from 'marked'
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const docs = new URL('../docs/', import.meta.url)
const md = readFileSync(new URL('REPORT.md', docs), 'utf8')
const html = `<!doctype html><html><head><meta charset="utf-8">
<style>
  body { font-family: Segoe UI, Arial, sans-serif; font-size: 11pt; line-height: 1.5; color: #111; margin: 0; }
  h1 { font-size: 20pt; margin-bottom: 4pt; } h2 { font-size: 14pt; margin-top: 18pt; border-bottom: 1px solid #ccc; }
  table { border-collapse: collapse; width: 100%; } td, th { border: 1px solid #ccc; padding: 4pt 6pt; text-align: left; }
  img { max-width: 100%; border: 1px solid #ddd; margin: 6pt 0; } code { background: #f3f3f3; padding: 0 3pt; }
</style></head><body>${marked.parse(md)}</body></html>`

const browser = await chromium.launch()
const page = await browser.newPage()
const tmp = new URL('.report.html', docs) // lives in docs/ so relative image paths resolve
writeFileSync(tmp, html)
await page.goto(tmp.href, { waitUntil: 'load' })
await page.pdf({ path: fileURLToPath(new URL('REPORT.pdf', docs)), format: 'A4', margin: { top: '18mm', bottom: '18mm', left: '16mm', right: '16mm' } })
await browser.close()
rmSync(tmp)
console.log('saved docs/REPORT.pdf')
