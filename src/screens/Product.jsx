import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ChevronRight, Star, Heart, Check, ShoppingCart, Truck, ShieldCheck, RotateCcw, Image, Box, Minus, Plus } from 'lucide-react'
import ProductCard from '../components/ProductCard.jsx'
import { useShop } from '../store/ShopContext.jsx'
import useTilt from '../lib/useTilt.js'
import { products, findProduct, categoryName, formatPrice, optionsFor } from '../data/products.js'

// Product detail: /products/:id. Gallery (Photos / 3D view + thumbnails) beside the buy box,
// then a Specifications / Reviews tab card, then "You may also like" from the same category.

// TODO(spec): only the Z Fold 6 has real stock and specs; the rest use defaults
const PERKS = [
  { icon: Truck, label: 'Express Shipping' },
  { icon: ShieldCheck, label: '1 Year Warranty' },
  { icon: RotateCcw, label: 'Easy Returns' },
]

// "Mon, 7 Dec": three days from today
const deliveryDate = () => {
  const d = new Date()
  d.setDate(d.getDate() + 3)
  const day = d.toLocaleDateString('en-GB', { weekday: 'short' })
  return `${day}, ${d.getDate()} ${d.toLocaleDateString('en-GB', { month: 'short' })}`
}

const detailsFor = (p) => {
  if (p.details) return p.details
  if (!p.specs) return { Brand: p.brand, Category: categoryName(p.category) }
  const [Processor, Display, Memory] = p.specs
  return { Processor, Display, Memory }
}

function Divider() {
  return <hr className="my-6 border-black/5" />
}

function Label({ name, value }) {
  return (
    <p className="mb-2.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-ink/70 uppercase">
      {name}
      {value && <span className="text-accent">: {value}</span>}
    </p>
  )
}

function Gallery({ p }) {
  const shots = [p.image, p.image2].filter(Boolean)
  const [active, setActive] = useState(0)
  const [mode, setMode] = useState('photos')
  const tilt = useTilt({ max: 14 })
  const three = mode === '3d'

  return (
    <div>
      <div
        ref={three ? tilt.ref : undefined}
        onPointerMove={three ? tilt.onPointerMove : undefined}
        onPointerLeave={three ? tilt.onPointerLeave : undefined}
        className="relative aspect-square overflow-hidden rounded-[1.75rem] bg-black/5"
      >
        <img key={shots[active]} src={shots[active]} alt={p.name} className="h-full w-full animate-[fadeUp_400ms_var(--ease-smooth)_both] object-cover" />
        {/* TODO(spec): what the 3D view shows; for now the photo tilts with the pointer */}
        {three && (
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-ink">
            Move to rotate
          </span>
        )}
      </div>

      <div className="mt-4 flex gap-2">
        {[
          { key: 'photos', label: 'Photos', icon: Image },
          { key: '3d', label: '3D view', icon: Box },
        ].map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setMode(key)}
            aria-pressed={mode === key}
            className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-[color,background-color,transform] duration-150 active:scale-95 ${
              mode === key ? 'bg-ink text-white' : 'bg-white text-ink/70 hover:text-ink'
            }`}
          >
            <Icon size={13} /> {label}
          </button>
        ))}
      </div>

      <div className="mt-4 flex gap-3">
        {shots.map((src, i) => (
          <button
            key={src}
            onClick={() => {
              setActive(i)
              setMode('photos')
            }}
            aria-label={`Photo ${i + 1}`}
            className={`h-20 w-20 overflow-hidden rounded-xl border-2 transition-[border-color,opacity,transform] duration-150 active:scale-95 ${active === i ? 'border-ink' : 'border-transparent opacity-80 hover:opacity-100'}`}
          >
            <img src={src} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}

function BuyBox({ p }) {
  const { wishlist, toggleWishlist, addToBag } = useShop()
  const { colors, storage } = optionsFor(p)
  const navigate = useNavigate()
  const stock = p.stock ?? 10
  const [color, setColor] = useState(colors[0])
  const [size, setSize] = useState(storage?.[0])
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const liked = wishlist.includes(p.id)

  const add = () => {
    addToBag(p.id, { qty, color, variant: size })
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className="relative">
      <button
        onClick={() => toggleWishlist(p.id)}
        aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
        aria-pressed={liked}
        className="absolute top-0 right-0 grid h-11 w-11 place-items-center rounded-full border border-black/5 bg-white transition-transform active:scale-90"
      >
        <Heart size={18} className={liked ? 'fill-red-500 text-red-500' : ''} />
      </button>

      <p className="text-sm font-semibold tracking-[0.12em] text-accent uppercase">{p.brand}</p>
      <h1 className="mt-3 pr-12 text-4xl font-bold tracking-tighter text-ink md:text-5xl 2xl:text-6xl">{p.name}</h1>
      <div className="mt-4 flex items-center gap-3 text-sm text-ink/60">
        <span className="flex" aria-label={`${p.rating} out of 5 stars`}>
          {[1, 2, 3, 4, 5].map((n) => (
            <Star key={n} size={16} className={n <= Math.round(p.rating - 0.3) ? 'fill-amber-400 text-amber-400' : 'fill-black/10 text-transparent'} />
          ))}
        </span>
        <span className="font-medium text-ink">{p.rating}</span>
        <span>({p.reviews} customer reviews)</span>
      </div>

      <Divider />
      <div className="flex flex-wrap items-center gap-3">
        <p className="text-3xl font-bold tracking-tight text-ink md:text-4xl">{formatPrice(p.price)}</p>
        {p.mrp > p.price && <p className="text-lg text-ink/40 line-through">{formatPrice(p.mrp)}</p>}
        <span className="rounded-md bg-success/10 px-2 py-1 text-xs font-semibold text-success">+ 18% GST at checkout</span>
      </div>
      <Divider />

      <p className="text-[15px] text-ink/60">{p.description ?? `${p.name} from ${p.brand}.`}</p>

      <div className="mt-6">
        <Label name="Color" value={color} />
        <div className="flex flex-wrap gap-2">
          {colors.map((c) => (
            <button
              key={c}
              onClick={() => setColor(c)}
              aria-pressed={color === c}
              className={`rounded-lg border px-3.5 py-2 text-sm font-medium transition-[color,background-color,border-color,transform] duration-150 active:scale-95 ${
                color === c ? 'border-accent bg-accent/10 text-accent' : 'border-black/10 text-ink/80 hover:border-black/25'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {storage && (
        <div className="mt-6">
          <Label name="Storage" value={size} />
          <div className="flex flex-wrap gap-2">
            {storage.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                aria-pressed={size === s}
                className={`rounded-lg border px-3.5 py-2 text-sm font-semibold transition-[color,background-color,border-color,transform] duration-150 active:scale-95 ${
                  size === s ? 'border-accent bg-accent text-white' : 'border-black/10 text-ink/80 hover:border-black/25'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-10">
        <div>
          <Label name="Quantity" />
          <div className="flex items-center rounded-lg border border-black/10">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity" className="grid h-10 w-10 place-items-center text-ink/70 transition-transform duration-100 hover:text-ink active:scale-90">
              <Minus size={14} />
            </button>
            <span className="w-8 text-center text-sm font-medium" aria-live="polite">{qty}</span>
            <button onClick={() => setQty((q) => Math.min(stock, q + 1))} aria-label="Increase quantity" className="grid h-10 w-10 place-items-center text-ink/70 transition-transform duration-100 hover:text-ink active:scale-90">
              <Plus size={14} />
            </button>
          </div>
        </div>
        <div>
          <Label name="Availability" />
          <span className="inline-flex items-center gap-1.5 rounded-md bg-success/10 px-2.5 py-1.5 text-sm font-semibold text-success">
            <Check size={14} /> In Stock ({stock} units)
          </span>
          <p className="mt-2 text-sm text-ink/50">Delivery by {deliveryDate()}</p>
        </div>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        <button onClick={add} className="flex h-14 items-center justify-center gap-2 rounded-full bg-ink text-base font-semibold text-white transition-transform active:scale-[0.98]">
          {added ? <Check size={18} /> : <ShoppingCart size={18} />} {added ? 'Added to Cart' : 'Add to Cart'}
        </button>
        <button
          onClick={() => {
            addToBag(p.id, { qty, color, variant: size })
            navigate('/cart')
          }}
          className="h-14 rounded-full border border-black/15 text-base font-medium text-ink transition-colors hover:border-ink active:scale-[0.98]">
          Buy Now
        </button>
      </div>

      <Divider />
      <div className="grid grid-cols-3 gap-3">
        {PERKS.map(({ icon: Icon, label }) => (
          <div key={label} className="flex flex-col items-center gap-2 rounded-xl bg-white px-2 py-4 text-center text-xs font-medium text-ink/80">
            <Icon size={18} className="text-accent" />
            {label}
          </div>
        ))}
      </div>
    </div>
  )
}

function InfoTabs({ p }) {
  const [tab, setTab] = useState('specs')
  const rows = Object.entries(detailsFor(p)).filter(([, v]) => v)
  const tabs = [
    { key: 'specs', label: 'Technical Specifications' },
    { key: 'reviews', label: 'Customer Reviews (0)' },
  ]

  return (
    <div className="mt-10 rounded-[2rem] bg-paper p-6 md:p-10">
      <div role="tablist" className="flex gap-8 border-b border-black/5">
        {tabs.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={`-mb-px border-b-2 pb-3 text-sm font-medium transition-[color,border-color,transform] duration-150 active:scale-[0.97] md:text-base ${
              tab === t.key ? 'border-accent text-accent' : 'border-transparent text-ink/70 hover:text-ink'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'specs' ? (
        <div className="mt-8 max-w-2xl">
          <h2 className="text-lg font-semibold text-ink">Detailed Specifications</h2>
          <dl className="mt-4">
            {rows.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 border-b border-black/5 px-4 py-3 text-sm">
                <dt className="text-ink/60">{k}</dt>
                <dd className="text-ink/80">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : (
        <p className="mt-8 text-sm text-ink/60">No reviews yet. Be the first to review this product.</p>
      )}
    </div>
  )
}

export default function Product() {
  const { id } = useParams()
  const p = findProduct(id)

  if (!p) {
    return (
      <section className="-mt-16 min-h-screen bg-white px-5 pt-40 text-center text-ink">
        <h1 className="text-3xl font-bold tracking-tight">Product not found</h1>
        <Link to="/shop" className="mt-4 inline-block text-sm font-medium text-accent hover:underline">Back to the catalogue</Link>
      </section>
    )
  }

  const related = products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 3)

  return (
    <section key={p.id} className="-mt-16 min-h-screen bg-white px-5 pt-28 pb-24 text-ink md:px-8 md:pt-32">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-ink/50">
        <Link to="/" className="hover:text-ink">Home</Link>
        <ChevronRight size={12} />
        <Link to="/shop" className="hover:text-ink">Products</Link>
        <ChevronRight size={12} />
        <Link to={`/shop?category=${p.category}`} className="hover:text-ink">{categoryName(p.category)}</Link>
        <ChevronRight size={12} />
        <span className="font-medium text-ink">{p.name}</span>
      </nav>

      <div className="mt-6 grid gap-10 rounded-[2rem] bg-paper p-5 md:p-8 lg:grid-cols-[0.85fr_1fr] lg:gap-14">
        <Gallery p={p} />
        <BuyBox p={p} />
      </div>

      <InfoTabs p={p} />

      {related.length > 0 && (
        <div className="mt-20">
          <p className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.2em] text-accent uppercase">
            <span className="h-px w-5 bg-accent" /> Complete the set
          </p>
          <h2 className="mt-2 text-4xl font-bold tracking-tighter md:text-5xl">
            You may also <span className="font-drama font-normal italic">like</span>
          </h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {related.map((r) => (
              <ProductCard key={r.id} product={r} solid />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
