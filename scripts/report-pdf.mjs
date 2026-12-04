// Renders docs/REPORT.md to docs/REPORT.pdf (images resolve relative to docs/).
import { chromium } from 'playwright'
import { marked } from 'marked'
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const docs = new URL('../docs/', import.meta.url)
const md = readFileSync(new URL('REPORT.md', docs), 'utf8')
const html = `<!doctype html><html><head><meta charset="utf-8">
<style>
  @page { size: A4; }
  body { font-family: Segoe UI, Arial, sans-serif; font-size: 10.5pt; line-height: 1.5; color: #15151a; margin: 0; }
  h1 { font-size: 24pt; margin: 0 0 4pt; letter-spacing: -0.02em; }
  h2 { font-size: 15pt; margin-top: 20pt; padding-bottom: 3pt; border-bottom: 2px solid #5e61ff; break-after: avoid; }
  h2:not(:first-of-type) { break-before: page; }
  h3 { font-size: 12pt; margin: 12pt 0 4pt; break-after: avoid; }
  p, li { orphans: 3; widows: 3; }
  a { color: #5e61ff; }
  table { border-collapse: collapse; width: 100%; margin: 6pt 0; font-size: 9.5pt; break-inside: auto; }
  tr { break-inside: avoid; }
  td, th { border: 1px solid #d8d8e0; padding: 4pt 6pt; text-align: left; vertical-align: top; }
  th { background: #f1f1f7; }
  img { max-width: 100%; max-height: 105mm; display: block; margin: 6pt auto; border: 1px solid #ddd; border-radius: 4pt; break-inside: avoid; }
  p > img[width] { display: inline-block; max-height: 120mm; margin: 0 0.5%; }
  code { background: #f1f1f5; padding: 0 3pt; border-radius: 2pt; font-size: 9pt; }
  pre { background: #0b0b0f; color: #e8e8f0; padding: 8pt 10pt; border-radius: 6pt; font-size: 8.5pt; break-inside: avoid; }
  pre code { background: none; padding: 0; }
  blockquote { margin: 12pt 0; padding: 10pt 14pt; background: linear-gradient(90deg, #eef0ff, #f6f4ff 60%, #fff7e3); border-left: 4pt solid #5e61ff; border-radius: 6pt; break-inside: avoid; }
  blockquote h3 { margin-top: 0; color: #2b2d9e; }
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
