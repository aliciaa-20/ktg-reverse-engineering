import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { byTag } from '../data/products.js'
import SectionLabel from './SectionLabel.jsx'
import ProductCard from './ProductCard.jsx'
import Magnet from './Magnet.jsx'

const tabs = [
  { key: 'editors', label: "Editor's picks", cta: "See all editor's picks" },
  { key: 'trending', label: 'Trending', cta: 'See all trending' },
  { key: 'new', label: 'Just landed', cta: 'See all just landed' },
]

export default function TheEdit() {
  const [tab, setTab] = useState(tabs[0])
  const items = byTag(tab.key).slice(0, 4)

  return (
    <section className="bg-paper px-5 py-20 text-ink md:px-8 md:py-28">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <SectionLabel>The edit</SectionLabel>
          <h2 className="mt-4 text-4xl font-semibold tracking-tightest md:text-6xl">
            What people are <span className="font-drama font-normal tracking-normal italic">actually</span> buying
          </h2>
        </div>
        <div role="tablist" className="flex w-fit gap-1 rounded-full bg-black/5 p-1">
          {tabs.map((t) => (
            <button
              key={t.key}
              role="tab"
              aria-selected={tab.key === t.key}
              onClick={() => setTab(t)}
              className={`rounded-full px-4 py-2 text-sm transition-[color,background-color,transform] duration-200 active:scale-[0.97] active:duration-100 ${
                tab.key === t.key ? 'bg-ink text-white' : 'text-ink-muted hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div key={tab.key} className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((p, i) => (
          <div key={p.id} className="animate-[fadeUp_500ms_var(--ease-smooth)_both]" style={{ animationDelay: `${i * 60}ms` }}>
            <ProductCard product={p} />
          </div>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <Magnet>
          <Link
            to={tab.key === 'new' ? '/shop?newArrival=true' : '/shop'}
            className="flex items-center gap-3 rounded-full border border-black/10 bg-white py-1.5 pr-1.5 pl-5 text-sm font-medium transition-transform duration-100 active:scale-[0.97]"
          >
            {tab.cta}
            <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-white">
              <ArrowUpRight size={15} />
            </span>
          </Link>
        </Magnet>
      </div>
    </section>
  )
}
