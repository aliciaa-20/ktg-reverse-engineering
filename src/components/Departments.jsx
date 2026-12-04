import { Link } from 'react-router-dom'
import { ArrowUpRight, Smartphone, Laptop, Headphones, Watch, Tablet, Cable } from 'lucide-react'
import { categories } from '../data/products.js'

const icons = { smartphones: Smartphone, laptops: Laptop, headphones: Headphones, smartwatches: Watch, tablets: Tablet, accessories: Cable }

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

function DepartmentCard({ c, index }) {
  const Icon = icons[c.slug]
  const big = c.slug === 'smartphones'
  return (
    <Link
      to={`/shop/${c.slug}`}
      data-cursor="explore"
      className={`group relative isolate flex flex-col justify-between overflow-hidden rounded-card bg-ink p-5 text-text ${layout[c.slug]}`}
    >
      <img
        src={c.image}
        alt=""
        className="absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-smooth)] group-hover:scale-105"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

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
          <p className="flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-accent uppercase">
            <span className="h-px w-8 bg-accent" /> The departments
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tightest md:text-6xl">
            Six aisles. <span className="font-drama font-normal tracking-normal italic">Nothing</span> filler.
          </h2>
        </div>
        <p className="max-w-xs text-sm text-ink-muted md:text-right">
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
