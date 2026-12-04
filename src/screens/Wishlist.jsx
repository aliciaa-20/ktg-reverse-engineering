import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import EmptyState, { ExploreButton } from '../components/EmptyState.jsx'
import ProductCard from '../components/ProductCard.jsx'
import { useShop } from '../store/ShopContext.jsx'
import { findProduct } from '../data/products.js'

// Wishlist (/wishlist): signed out asks to sign in; signed in lists the saved products.
export default function Wishlist() {
  const { user, wishlist } = useShop()
  const items = wishlist.map(findProduct).filter(Boolean)

  if (!user) {
    return (
      <EmptyState icon={Heart} title="Sign in to view your Wishlist" text="Save your favorite devices and access them anywhere.">
        <Link to="/login?next=/wishlist" className="inline-block rounded-full bg-ink px-6 py-2.5 text-sm font-semibold text-white transition-transform active:scale-95">
          Sign In
        </Link>
      </EmptyState>
    )
  }

  // TODO(spec): signed-in wishlist layout not seen; uses the catalogue grid
  if (!items.length) {
    return (
      <EmptyState icon={Heart} title="Your Wishlist is Empty" text="Tap the heart on any device to save it here.">
        <ExploreButton />
      </EmptyState>
    )
  }

  return (
    <section className="-mt-16 min-h-screen bg-white px-5 pt-28 pb-24 text-ink md:px-8 md:pt-36">
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">My Wishlist ({items.length})</h1>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((p) => (
          <ProductCard key={p.id} product={p} solid />
        ))}
      </div>
    </section>
  )
}
