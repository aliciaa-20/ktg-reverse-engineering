import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react'
import { useShop } from '../store/ShopContext.jsx'

const links = [
  { to: '/shop', label: 'Shop' },
  { to: '/new-in', label: 'New in' },
  { to: '/pc-builder', label: 'PC builder' },
  { to: '/offers', label: 'Offers' },
]

function CountBadge({ n }) {
  if (!n) return null
  return (
    <span className="absolute -top-1 -right-1 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 font-mono text-[10px] text-white">
      {n}
    </span>
  )
}

export default function Navbar() {
  const { bag, wishlist } = useShop()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full px-5 py-2.5 transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? 'border border-border bg-bg/60 shadow-sm backdrop-blur-xl'
            : 'border border-transparent bg-bg/0'
        }`}
      >
        {/* Left: logo + links */}
        <div className="flex items-center gap-8">
          <Link to="/" className="text-xl font-extrabold tracking-tight text-dark">
            Nexora
          </Link>
          <ul className="hidden items-center gap-6 md:flex">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  className={({ isActive }) =>
                    `lift inline-block text-sm font-medium ${isActive ? 'text-accent' : 'text-text hover:text-dark'}`
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: search, wishlist, bag, sign in */}
        <div className="flex items-center gap-3">
          <label className="hidden items-center gap-2 rounded-full border border-border bg-surface/70 px-3 py-1.5 lg:flex">
            <Search size={16} className="text-muted" />
            <input
              type="search"
              placeholder="Search"
              className="w-40 bg-transparent text-sm outline-none placeholder:text-muted"
            />
          </label>
          <button aria-label="Wishlist" className="lift relative p-2 text-dark">
            <Heart size={20} />
            <CountBadge n={wishlist.length} />
          </button>
          <button aria-label="Bag" className="lift relative p-2 text-dark">
            <ShoppingBag size={20} />
            <CountBadge n={bag.length} />
          </button>
          <button className="btn-magnetic hidden rounded-full bg-dark px-5 py-2 text-sm font-semibold text-white sm:inline-block">
            <span className="btn-slide bg-accent" />
            Sign in
          </button>
          <button aria-label="Menu" className="p-2 md:hidden" onClick={() => setOpen((o) => !o)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu (inferred) */}
      {open && (
        <div className="mx-auto mt-2 max-w-6xl rounded-card border border-border bg-bg/95 p-5 backdrop-blur-xl md:hidden">
          <ul className="flex flex-col gap-4">
            {links.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} onClick={() => setOpen(false)} className="text-lg font-medium">
                  {l.label}
                </NavLink>
              </li>
            ))}
            <li>
              <button className="w-full rounded-full bg-dark py-2.5 font-semibold text-white">Sign in</button>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
