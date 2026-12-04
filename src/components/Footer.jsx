import { Link } from 'react-router-dom'
import { categories } from '../data/products.js'

// TODO(spec): footer not described yet; preset default (dark, rounded top) for now.
export default function Footer() {
  return (
    <footer className="mt-24 rounded-t-[4rem] bg-dark px-6 pt-16 pb-10 text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="text-2xl font-extrabold text-white">Nexora</p>
          <p className="mt-3 max-w-xs text-sm text-white/60">Phones, laptops, audio and everything that charges them.</p>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-white/40">Shop</p>
          <ul className="mt-4 space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}><Link className="hover:text-white" to={`/shop/${c.slug}`}>{c.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-white/40">Explore</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link className="hover:text-white" to="/new-in">New in</Link></li>
            <li><Link className="hover:text-white" to="/pc-builder">PC builder</Link></li>
            <li><Link className="hover:text-white" to="/offers">Offers</Link></li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-6xl border-t border-white/10 pt-6 font-mono text-xs text-white/40">© 2026 Nexora</p>
    </footer>
  )
}
