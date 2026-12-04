// Screenshots used inside docs/REPORT.md: each home section, every page, mobile views,
// plus the brand gradient and palette figures rendered from our tokens.
// Usage: npm run build && npx vite preview --port 4173, then node scripts/report-shots.mjs [baseUrl]
import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const base = (process.argv[2] || 'http://localhost:4173').replace(/\/$/, '')
const out = (f) => fileURLToPath(new URL(`../docs/report/${f}`, import.meta.url))
mkdirSync(new URL('../docs/report/', import.meta.url), { recursive: true })

const browser = await chromium.launch()
const desk = await browser.newPage({ viewport: { width: 1440, height: 900 } })
const settle = (ms = 1400) => desk.waitForTimeout(ms)

// scroll a section (found by its label text) into view and capture the viewport
async function section(text, file, offset = -90) {
  await desk.evaluate(
    ([t, o]) => {
      const el = [...document.querySelectorAll('section, footer')].find((s) => s.textContent.includes(t))
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY + o)
    },
    [text, offset],
  )
  await settle()
  await desk.screenshot({ path: out(file) })
  console.log('saved', file)
}

// Home
await desk.goto(base + '/', { waitUntil: 'networkidle' })
await settle(2000)
await desk.screenshot({ path: out('home-hero.png') })
await section('Why Nexora', 'home-why.png')
await section('Departments', 'home-departments.png')
await section('The Edit', 'home-edit.png')
await section('Built to be', 'home-spotlight.png', 250)
await section('NEXORA10', 'home-offer.png', -30)
await section('Authorised partners', 'home-partners.png', -60)
await desk.evaluate(() => window.scrollTo(0, document.body.scrollHeight))
await settle()
await desk.screenshot({ path: out('home-footer.png') })

// Inner pages (top of page)
const pages = [
  ['/shop', 'shop.png'],
  ['/shop?category=laptops', 'shop-category.png'],
  ['/shop?newArrival=true', 'new-in.png'],
  ['/products/galaxy-z-fold-6', 'product.png'],
  ['/pc-builder', 'pc-builder.png'],
  ['/offers', 'offers.png'],
  ['/login', 'login.png'],
  ['/register', 'register.png'],
]
for (const [path, file] of pages) {
  await desk.goto(base + path, { waitUntil: 'networkidle' })
  await settle(1500)
  await desk.screenshot({ path: out(file) })
  console.log('saved', file)
}

// Cart with an item in it
await desk.goto(base + '/products/galaxy-z-fold-6', { waitUntil: 'networkidle' })
try {
  await desk.getByRole('button', { name: /add to (cart|bag)/i }).first().click({ timeout: 3000 })
} catch {
  console.log('no add-to-cart button found; cart shot may be empty')
}
await desk.goto(base + '/cart', { waitUntil: 'networkidle' })
await settle()
await desk.screenshot({ path: out('cart.png') })
console.log('saved cart.png')

// Mobile
const mob = await browser.newPage({ viewport: { width: 375, height: 812 }, deviceScaleFactor: 2 })
for (const [path, file] of [['/', 'mobile-home.png'], ['/shop', 'mobile-shop.png'], ['/products/galaxy-z-fold-6', 'mobile-product.png']]) {
  await mob.goto(base + path, { waitUntil: 'networkidle' })
  await mob.waitForTimeout(1500)
  await mob.screenshot({ path: out(file) })
  console.log('saved', file)
}

// Figures rendered from the design tokens
const fig = await browser.newPage({ viewport: { width: 1200, height: 600 }, deviceScaleFactor: 2 })
const stops = [['#5E76FF', 0], ['#B3B5FF', 51], ['#FFC533', 100]]
await fig.setContent(`<html><body style="margin:0;font-family:Segoe UI,Arial,sans-serif;background:#fff">
<div id="g" style="width:1100px;padding:28px">
  <div style="height:150px;border-radius:14px;background:linear-gradient(90deg,${stops.map(([c, p]) => `${c} ${p}%`).join(',')})"></div>
  <div style="position:relative;height:46px;margin-top:10px">
    ${stops.map(([c, p]) => `<div style="position:absolute;left:calc(${p}% - ${p === 100 ? 56 : p === 0 ? 0 : 28}px);top:0;font:600 13px monospace;color:#333">▲ ${p}</div>`).join('')}
  </div>
  <div style="display:flex;gap:28px;align-items:center;margin-top:4px">
    ${stops.map(([c, p]) => `<div style="display:flex;align-items:center;gap:10px"><span style="width:34px;height:34px;border-radius:8px;background:${c};display:inline-block;border:1px solid #0001"></span><span style="font:600 15px monospace">${c}</span><span style="font:14px monospace;color:#666">stop ${p}%</span></div>`).join('')}
    <span style="margin-left:auto;font:600 14px monospace;color:#333">Linear · 90°</span>
  </div>
</div></body></html>`)
await fig.locator('#g').screenshot({ path: out('brand-gradient.png') })
console.log('saved brand-gradient.png')

const palette = [
  ['Background', '#07070A'], ['Light sections', '#F3F3F5'], ['Text on dark', '#F5F5F7'], ['Ink', '#0B0B0F'],
  ['Muted', '#8A8A96'], ['Accent', '#5E61FF'], ['Smartphones', '#5E61FF'], ['Laptops', '#4089FF'],
  ['Headphones', '#FFCC4A'], ['Smartwatches', '#6DBD73'], ['Tablets', '#D180BB'], ['Accessories', '#61DFFF'],
]
await fig.setContent(`<html><body style="margin:0;font-family:Segoe UI,Arial,sans-serif;background:#fff">
<div id="p" style="width:1100px;padding:24px;display:grid;grid-template-columns:repeat(6,1fr);gap:14px">
${palette.map(([n, c]) => `<div><div style="height:80px;border-radius:12px;background:${c};border:1px solid #0002"></div><div style="font:600 13px Segoe UI;margin-top:6px">${n}</div><div style="font:12px monospace;color:#555">${c}</div></div>`).join('')}
</div></body></html>`)
await fig.locator('#p').screenshot({ path: out('palette.png') })
console.log('saved palette.png')

await browser.close()
