import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Search, Heart, ShoppingBag, Menu, X, ChevronDown } from 'lucide-react'
import { useShop } from '../store/ShopContext.jsx'
import { categories } from '../data/products.js'
import Logo from './Logo.jsx'

const links = [
  { to: '/new-in', label: 'New In' },
  { to: '/pc-builder', label: 'PC Builder' },
  { to: '/offers', label: 'Offers' },
]

const linkClass = ({ isActive }) =>
  `text-[13px] transition-colors ${isActive ? 'text-text' : 'text-muted hover:text-text'}`

function ShopMenu() {
  const [open, setOpen] = useState(false)
  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <NavLink to="/shop" className={(s) => `${linkClass(s)} flex items-center gap-1`}>
        Shop <ChevronDown size={13} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </NavLink>
      <div
        className={`absolute top-full left-0 pt-3 transition-[opacity,transform] duration-200 ease-[var(--ease-smooth)] ${
          open ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-1 opacity-0'
        }`}
      >
        <ul className="w-52 rounded-2xl border border-line bg-surface/95 p-2 shadow-2xl backdrop-blur-xl">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link to={`/shop/${c.slug}`} className="block rounded-xl px-3 py-2 text-sm text-muted hover:bg-white/5 hover:text-text">
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Badge({ n }) {
  if (!n) return null
  return (
    <span className="absolute -top-0.5 -right-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] font-semibold text-white">
      {n}
    </span>
  )
}

export default function Navbar() {
  const { bag, wishlist } = useShop()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const searchRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    // "/" focuses the search, as the kbd hint suggests
    const onKey = (e) => {
      if (e.key === '/' && document.activeElement !== searchRef.current) {
        e.preventDefault()
        searchRef.current?.focus()
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color] duration-300 ${
        scrolled ? 'border-b border-line bg-bg/70 backdrop-blur-xl' : 'border-b border-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-6 px-6">
        <div className="flex items-center gap-8">
          <Logo />
          <div className="hidden items-center gap-6 md:flex">
            <ShopMenu />
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <label className="hidden w-80 items-center gap-2 rounded-full border border-line bg-white/[0.04] px-4 py-2 lg:flex">
            <Search size={15} className="text-muted" />
            <input
              ref={searchRef}
              type="search"
              placeholder="Search devices, brands..."
              className="flex-1 bg-transparent text-[13px] text-text outline-none placeholder:text-muted"
            />
            <kbd className="rounded-md border border-line px-1.5 font-mono text-[10px] text-muted">/</kbd>
          </label>
          <button aria-label="Wishlist" className="relative p-2 text-text">
            <Heart size={18} />
            <Badge n={wishlist.length} />
          </button>
          <button aria-label="Bag" className="relative p-2 text-text">
            <ShoppingBag size={18} />
            <Badge n={bag.length} />
          </button>
          <button className="ml-1 hidden rounded-full bg-text px-4 py-1.5 text-[13px] font-medium text-bg transition-transform hover:scale-[1.03] active:scale-95 sm:inline-block">
            Sign in
          </button>
          <button aria-label="Menu" className="p-2 md:hidden" onClick={() => setOpen((o) => !o)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu (inferred) */}
      {open && (
        <div className="border-t border-line bg-bg px-6 py-5 md:hidden">
          <ul className="flex flex-col gap-4">
            {[{ to: '/shop', label: 'Shop' }, ...links].map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} onClick={() => setOpen(false)} className="text-lg">
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
