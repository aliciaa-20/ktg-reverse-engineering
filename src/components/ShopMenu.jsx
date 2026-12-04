import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { ChevronDown, ArrowUpRight } from 'lucide-react'
import { categories } from '../data/products.js'
import { categoryIcons } from '../data/categoryIcons.js'
import { wheelItems } from '../data/heroWheel.js'

const wheelFor = (slug) => wheelItems.find((w) => w.slug === slug)
const descFor = (slug) => wheelFor(slug)?.desc
const colorFor = (slug) => wheelFor(slug)?.color ?? '#0b0b0f'

// Mega menu: category list on the left, preview card of the hovered category on the right.
export default function ShopMenu({ open, setOpen, linkClass }) {
  const [hovered, setHovered] = useState(0)
  const preview = categories[hovered]

  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <NavLink to="/shop" className={(s) => `${linkClass(s)} flex items-center gap-1`}>
        Shop <ChevronDown size={13} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </NavLink>

      <div
        // grows out of the "Shop" trigger (top-left origin); opens slower than it closes
        className={`absolute top-full -left-4 origin-top-left pt-4 transition-[opacity,transform] ease-[var(--ease-smooth)] ${
          open
            ? 'translate-y-0 scale-100 opacity-100 duration-250'
            : 'pointer-events-none -translate-y-1 scale-[0.96] opacity-0 duration-150'
        }`}
      >
        <div className="grid w-[40rem] grid-cols-[1fr_15rem] gap-2 rounded-card border border-black/5 bg-white p-2 text-ink shadow-2xl">
          <div className="p-3">
            <p className="font-mono text-[10px] tracking-[0.2em] text-ink-muted uppercase">Categories</p>
            <ul className="mt-3 space-y-1">
              {categories.map((c, i) => {
                const Icon = categoryIcons[c.slug]
                return (
                  <li key={c.slug}>
                    <Link
                      to={`/shop?category=${c.slug}`}
                      onMouseEnter={() => setHovered(i)}
                      onClick={() => setOpen(false)}
                      className={`flex items-start gap-3 rounded-xl p-2 transition-colors ${hovered === i ? 'bg-paper' : ''}`}
                    >
                      {/* each category keeps its own colour: tinted square, coloured icon */}
                      <span
                        className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg"
                        style={{ color: colorFor(c.slug), backgroundColor: `${colorFor(c.slug)}1f` }}
                      >
                        <Icon size={15} />
                      </span>
                      <span>
                        <span className="block text-sm font-medium">{c.name}</span>
                        <span className="block text-xs text-ink-muted">{descFor(c.slug)}</span>
                      </span>
                      <ArrowUpRight
                        size={14}
                        aria-hidden="true"
                        className={`mt-1 ml-auto shrink-0 text-ink-muted transition-opacity duration-200 ${hovered === i ? 'opacity-100' : 'opacity-0'}`}
                      />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>

          <Link
            to={`/shop?category=${preview.slug}`}
            onClick={() => setOpen(false)}
            className="group relative isolate flex flex-col justify-end overflow-hidden rounded-[1.25rem] bg-ink p-4 text-white"
          >
            <img key={preview.slug} src={preview.image} alt="" className="absolute inset-0 -z-10 h-full w-full animate-[fadeUp_400ms_var(--ease-smooth)_both] object-cover" />
            <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
            <p className="font-mono text-[10px] text-white/70">
              {String(hovered + 1).padStart(2, '0')} / {String(categories.length).padStart(2, '0')}
            </p>
            <p className="mt-1 text-2xl font-semibold tracking-tightest">{preview.name}</p>
            <p className="mt-1 flex items-center gap-1 text-xs text-white/70 group-hover:text-white">
              Browse collection <ArrowUpRight size={13} />
            </p>
          </Link>
        </div>
      </div>
    </div>
  )
}
