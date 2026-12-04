import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Heart, Plus, Check, Star } from 'lucide-react'
import { useShop } from '../store/ShopContext.jsx'
import { formatPrice, isNew, optionsFor } from '../data/products.js'
import useTilt from '../lib/useTilt.js'

// Product tile: image with wishlist heart; brand, rating, name, price (+ struck MRP);
// black "+" button that widens to "Add" on hover and adds to the bag.
// Hover: the card lifts with a shadow, wobbles with the pointer, and crossfades
// to a second shot of the product with a slight zoom-out.
// solid = always-white card (catalogue grid); default is transparent until hover (home)
export default function ProductCard({ product: p, solid = false }) {
  const { wishlist, toggleWishlist, addToBag } = useShop()
  const [added, setAdded] = useState(false)
  const liked = wishlist.includes(p.id)
  // Holo Card tilt (no glare): a stronger tilt on an underdamped spring, so the card wobbles
  const tilt = useTilt({ max: 14, lift: 8, damping: 0.55 })

  const add = () => {
    // quick add uses the default colour and storage
    const { colors, storage } = optionsFor(p)
    addToBag(p.id, { color: colors[0], variant: storage?.[0] })
    setAdded(true)
    setTimeout(() => setAdded(false), 1200)
  }

  return (
    <article
      ref={tilt.ref}
      data-cursor="view"
      onPointerMove={tilt.onPointerMove}
      onPointerLeave={tilt.onPointerLeave}
      onPointerDown={tilt.onPointerDown}
      onPointerUp={tilt.onPointerUp}
      onPointerCancel={tilt.onPointerCancel}
      className={`group/card relative flex flex-col ${solid ? 'overflow-hidden rounded-[1.4rem] bg-paper' : '-m-3 rounded-[1.6rem] bg-transparent p-3 shadow-[0_0_0_rgb(0_0_0_/_0)]'} transition-[background-color,box-shadow] duration-300 hover:bg-white hover:shadow-[0_28px_48px_-18px_rgb(11_11_15_/_0.35)]`}
    >
      {/* the whole card opens the product page; the heart and add buttons sit above this link */}
      <Link to={`/products/${p.id}`} aria-label={`View ${p.name}`} className="absolute inset-0 z-[1] rounded-[inherit]" />
      {/* solid: the image fills the card edge to edge; the card's rounded corners clip it */}
      <div className={`relative aspect-[4/5] overflow-hidden bg-black/5 ${solid ? '' : 'rounded-[1.1rem]'}`}>
        <img
          src={p.image}
          alt={p.name}
          loading="lazy"
          className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-500 ease-[var(--ease-smooth)] ${
            p.image2 ? 'group-hover/card:opacity-0' : 'group-hover/card:scale-[1.03]'
          }`}
        />
        {p.image2 && (
          <img
            src={p.image2}
            alt=""
            loading="lazy"
            className="absolute inset-0 h-full w-full scale-110 object-cover opacity-0 transition-[opacity,transform] duration-500 ease-[var(--ease-smooth)] group-hover/card:scale-100 group-hover/card:opacity-100"
          />
        )}
        {solid && isNew(p) && (
          <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2 py-0.5 font-mono text-[9px] font-semibold tracking-[0.15em] text-ink shadow-sm">
            NEW
          </span>
        )}
        <button
          data-cursor=""
          aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
          aria-pressed={liked}
          onClick={() => toggleWishlist(p.id)}
          className="absolute top-3 right-3 z-10 grid h-8 w-8 place-items-center rounded-full bg-white/90 text-ink shadow-sm backdrop-blur transition-transform active:scale-90"
        >
          <Heart size={15} className={liked ? 'fill-red-500 text-red-500' : ''} />
        </button>
      </div>

      <div className={`mt-4 flex items-start justify-between gap-3 ${solid ? 'px-4' : 'px-2'}`}>
        <div className="min-w-0">
          <p className="font-mono text-[10px] tracking-[0.2em] text-ink-muted uppercase">{p.brand}</p>
          <h3 className="mt-1 truncate text-[15px] font-medium text-ink">{p.name}</h3>
        </div>
        <p className="flex shrink-0 items-center gap-1 text-xs text-ink-muted">
          <Star size={12} className="fill-amber-400 text-amber-400" /> {p.rating}
          <span className="text-ink-muted/70">({p.reviews})</span>
        </p>
      </div>

      <div className={`mt-3 flex items-end justify-between ${solid ? 'px-4 pb-4' : 'px-2 pb-2'}`}>
        <div>
          <p className="text-lg font-semibold tracking-tight text-ink">{formatPrice(p.price)}</p>
          {/* MRP line always reserved so prices and buttons align across cards */}
          <p className={`text-xs text-ink-muted line-through ${p.mrp > p.price ? '' : 'invisible'}`} aria-hidden={p.mrp <= p.price}>
            {formatPrice(p.mrp)}
          </p>
        </div>
        <button
          data-cursor=""
          onClick={add}
          aria-label={`Add ${p.name} to bag`}
          className="relative z-10 flex h-9 items-center overflow-hidden rounded-full bg-ink px-2.5 text-sm font-medium text-white transition-[padding] duration-300 group-hover/card:px-4 active:scale-95"
        >
          {added ? <Check size={16} /> : <Plus size={16} />}
          <span className="max-w-0 overflow-hidden whitespace-nowrap transition-[max-width,margin] duration-300 group-hover/card:ml-1.5 group-hover/card:max-w-12">
            {added ? 'Added' : 'Add'}
          </span>
        </button>
      </div>
    </article>
  )
}
