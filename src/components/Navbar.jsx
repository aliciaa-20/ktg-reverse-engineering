import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react'
import { useShop } from '../store/ShopContext.jsx'
import Logo from './Logo.jsx'
import ShopMenu from './ShopMenu.jsx'
import Magnet from './Magnet.jsx'

const links = [
  { to: '/shop?newArrival=true', label: 'New In' },
  { to: '/pc-builder', label: 'PC Builder' },
  { to: '/offers', label: 'Offers' },
]

// light = navbar turns white while the Shop mega menu is open
const makeLinkClass = (light) => ({ isActive }) =>
  `text-[13px] transition-colors ${
    light ? (isActive ? 'text-ink' : 'text-ink/60 hover:text-ink') : isActive ? 'text-text' : 'text-muted hover:text-text'
  }`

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
  const [shopOpen, setShopOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const { pathname } = useLocation()
  // light (white) bar when the Shop menu is open, once the page is scrolled, or on the light inner pages
  const light = shopOpen || scrolled || pathname !== '/'
  const linkClass = makeLinkClass(light)
  const searchRef = useRef(null)

  useEffect(() => {
    // hide while scrolling down, reappear (light) as soon as the user scrolls up
    let lastY = window.scrollY
    let raf = 0
    const onScroll = () => {
      if (raf) return
      raf = requestAnimationFrame(() => {
        raf = 0
        const y = window.scrollY
        setScrolled(y > 20)
        if (Math.abs(y - lastY) > 4) setHidden(y > lastY && y > 120)
        lastY = y
      })
    }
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
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,border-color,color,transform] duration-300 ease-[var(--ease-smooth)] ${
        hidden && !shopOpen && !open ? '-translate-y-full' : 'translate-y-0'
      } ${
        shopOpen
          ? 'border-b border-black/5 bg-white text-ink'
          : light
            ? 'border-b border-black/5 bg-white/85 text-ink backdrop-blur-md'
            : 'border-b border-transparent text-text'
      }`}
    >
      <nav className="flex h-16 items-center justify-between gap-6 px-5 md:px-8">
        <div className="flex items-center gap-8">
          <Logo light={light} />
          <div className="hidden items-center gap-6 md:flex">
            <ShopMenu open={shopOpen} setOpen={setShopOpen} linkClass={linkClass} />
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <label
            className={`hidden w-80 items-center gap-2 rounded-full border px-4 py-2 lg:flex ${
              light ? 'border-black/10 bg-paper' : 'border-line bg-white/[0.04]'
            }`}
          >
            <Search size={15} className="text-muted" />
            <input
              ref={searchRef}
              type="search"
              placeholder="Search devices, brands..."
              className="flex-1 bg-transparent text-[13px] text-current outline-none placeholder:text-muted"
            />
            <kbd className="rounded-md border border-line px-1.5 font-mono text-[10px] text-muted">/</kbd>
          </label>
          <button aria-label="Wishlist" className="relative p-2 transition-transform duration-100 active:scale-90">
            <Heart size={18} />
            <Badge n={wishlist.length} />
          </button>
          <button aria-label="Bag" className="relative p-2 transition-transform duration-100 active:scale-90">
            <ShoppingBag size={18} />
            <Badge n={bag.length} />
          </button>
          <Magnet padding={40} strength={7} className="ml-1 hidden sm:inline-block">
            <button className={`rounded-full px-4 py-1.5 text-[13px] font-medium ${light ? 'bg-ink text-white' : 'bg-text text-bg'} transition-transform active:scale-95`}>
              Sign in
            </button>
          </Magnet>
          <button aria-label="Menu" className="p-2 transition-transform duration-100 active:scale-90 md:hidden" onClick={() => setOpen((o) => !o)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu (inferred) */}
      {open && (
        <div className="origin-top animate-[menu-down_250ms_var(--ease-smooth)_both] border-t border-line bg-bg px-6 py-5 md:hidden">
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
