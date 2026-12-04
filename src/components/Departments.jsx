import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { categoryIcons as icons } from '../data/categoryIcons.js'
import { categories } from '../data/products.js'
import SectionLabel from './SectionLabel.jsx'
import { wheelItems } from '../data/heroWheel.js'

// each department's holo tint = its hero colour
const tint = Object.fromEntries(wheelItems.map((w) => [w.slug, w.color]))

// Bento: smartphones big on the left (2 rows); laptops + headphones stacked on its right;
// smartwatches, tablets, accessories as three equal cards below.
const layout = {
  smartphones: 'md:col-span-7 md:row-span-2 min-h-80',
  laptops: 'md:col-span-5 min-h-48',
  headphones: 'md:col-span-5 min-h-48',
  smartwatches: 'md:col-span-4 min-h-56',
  tablets: 'md:col-span-4 min-h-56',
  accessories: 'md:col-span-4 min-h-56',
}

const TILT = 5 // max degrees: a gentle holo tilt

// Holo card: subtle 3D tilt toward the pointer, rainbow foil + glare that follow it.
function onHoloMove(e) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  const x = (e.clientX - r.left) / r.width
  const y = (e.clientY - r.top) / r.height
  el.style.setProperty('--px', `${x * 100}%`)
  el.style.setProperty('--py', `${y * 100}%`)
  el.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * TILT}deg) rotateY(${(x - 0.5) * TILT}deg)`
}
function onHoloLeave(e) {
  e.currentTarget.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)'
}

function DepartmentCard({ c, index }) {
  const Icon = icons[c.slug]
  const big = c.slug === 'smartphones'
  return (
    <Link
      to={`/shop/${c.slug}`}
      data-cursor="explore"
      onPointerMove={onHoloMove}
      onPointerLeave={onHoloLeave}
      className={`group relative isolate flex flex-col justify-between overflow-hidden rounded-card bg-ink p-5 text-text transition-transform duration-300 ease-out [--px:50%] [--py:50%] ${layout[c.slug]}`}
    >
      <img
        src={c.image}
        alt=""
        className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-smooth)] group-hover:scale-105"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
      {/* holographic foil in the department's own colour */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 mix-blend-screen transition-opacity duration-300 group-hover:opacity-35"
        style={{
          backgroundImage: `linear-gradient(115deg, transparent 25%, ${tint[c.slug]}99 42%, rgb(255 255 255 / 0.35) 50%, ${tint[c.slug]}99 58%, transparent 75%)`,
          backgroundSize: '220% 220%',
          backgroundPosition: 'var(--px) var(--py)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: 'radial-gradient(circle at var(--px) var(--py), rgb(255 255 255 / 0.22), transparent 45%)' }}
      />

      <div className="flex items-start justify-between">
        <span className="grid h-8 w-8 place-items-center rounded-full bg-black/30 backdrop-blur-md">
          <Icon size={15} />
        </span>
        <span className="font-mono text-[10px] text-white/70">{String(index + 1).padStart(2, '0')}</span>
      </div>

      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[10px] tracking-[0.2em] text-white/70 uppercase">{c.count} devices</p>
          <h3 className={`mt-1 font-semibold tracking-tightest ${big ? 'text-4xl md:text-5xl' : 'text-2xl md:text-3xl'}`}>{c.name}</h3>
        </div>
        {big && (
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-ink transition-transform group-hover:rotate-45">
            <ArrowUpRight size={16} />
          </span>
        )}
      </div>
    </Link>
  )
}

export default function Departments() {
  return (
    <section className="bg-paper px-5 py-20 text-ink md:px-8 md:py-28">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <SectionLabel>The departments</SectionLabel>
          <h2 className="mt-4 text-4xl font-semibold tracking-tightest md:text-6xl">
            Six aisles. <span className="font-drama font-normal tracking-normal italic">Nothing</span> filler.
          </h2>
        </div>
        <p className="max-w-xs text-sm text-ink-muted">
          Pick a department to see every device we stock in it, with live prices and stock.
        </p>
      </div>

      <div className="mt-10 grid auto-rows-auto gap-4 md:grid-cols-12">
        {categories.map((c, i) => (
          <DepartmentCard key={c.slug} c={c} index={i} />
        ))}
      </div>
    </section>
  )
}
