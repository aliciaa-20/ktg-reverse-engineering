import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ShoppingBag, Minus, Plus, Trash2, Cpu, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react'
import EmptyState, { ExploreButton } from '../components/EmptyState.jsx'
import { useShop } from '../store/ShopContext.jsx'
import { findProduct, formatPrice } from '../data/products.js'
import { deals } from '../data/deals.js'

// Cart (/cart): one row per bag line (product + colour + variant, or a PC build) and the order summary.
// Bundle saving = the PC Builder build adjustments; GST is 18% of the amount after savings.
const GST = 0.18

// a bag line resolved to what the row shows
const resolveLine = (l) => {
  if (l.custom) return { ...l, name: l.custom.name, desc: l.custom.desc, price: l.custom.price, saving: l.custom.saving ?? 0 }
  const p = findProduct(l.id)
  return p && { ...l, name: p.name, image: p.image, price: p.price, saving: 0, href: `/products/${p.id}` }
}

function Hold() {
  // TODO(spec): what a product "hold" is and how long it lasts; Hold again keeps it for 15 minutes
  const [held, setHeld] = useState(false)
  return held ? (
    <p className="mt-1 text-xs font-medium text-success">Held for 15 min</p>
  ) : (
    <p className="mt-1 flex gap-2 text-xs font-medium text-danger">
      Hold ended
      <button onClick={() => setHeld(true)} className="underline underline-offset-2 hover:no-underline">
        Hold again
      </button>
    </p>
  )
}

function Line({ line }) {
  const { setQty, removeFromBag } = useShop()
  const thumb = line.image ? (
    <img src={line.image} alt="" className="h-full w-full object-cover" />
  ) : (
    <Cpu size={30} className="text-accent" />
  )

  return (
    <li className="flex flex-col gap-4 rounded-2xl border border-black/5 bg-paper/60 p-4 sm:flex-row sm:items-center md:p-5">
      <div className="flex min-w-0 flex-1 gap-4">
        <div className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-xl bg-white">{thumb}</div>
        <div className="min-w-0">
          {line.href ? (
            <Link to={line.href} className="font-semibold hover:text-accent">{line.name}</Link>
          ) : (
            <p className="font-semibold">{line.name}</p>
          )}
          <div className="mt-1.5 flex flex-wrap gap-1.5 text-[11px] text-ink/55">
            {line.color && <span className="rounded-md bg-black/[0.04] px-2 py-0.5">Color: {line.color}</span>}
            {line.variant && <span className="rounded-md bg-black/[0.04] px-2 py-0.5">Variant: {line.variant}</span>}
            {line.desc && <span className="rounded-md bg-black/[0.04] px-2 py-0.5">{line.desc}</span>}
          </div>
          <p className="mt-2 text-lg font-bold tracking-tight">{formatPrice(line.price)}</p>
          <Hold />
        </div>
      </div>
      <div className="flex items-center gap-4 self-end sm:self-center">
        <div className="flex items-center rounded-lg border border-black/10 bg-white">
          <button onClick={() => setQty(line.key, line.qty - 1)} disabled={line.qty === 1} aria-label={`Decrease ${line.name}`} className="grid h-9 w-9 place-items-center text-ink/70 transition-transform duration-100 hover:text-ink active:scale-90 disabled:opacity-30">
            <Minus size={14} />
          </button>
          <span className="w-7 text-center text-sm font-medium" aria-live="polite">{line.qty}</span>
          <button onClick={() => setQty(line.key, line.qty + 1)} aria-label={`Increase ${line.name}`} className="grid h-9 w-9 place-items-center text-ink/70 transition-transform duration-100 hover:text-ink active:scale-90">
            <Plus size={14} />
          </button>
        </div>
        <button onClick={() => removeFromBag(line.key)} aria-label={`Remove ${line.name}`} className="grid h-9 w-9 place-items-center rounded-lg text-danger transition-[background-color,transform] duration-100 hover:bg-danger/10 active:scale-90">
          <Trash2 size={17} />
        </button>
      </div>
    </li>
  )
}

function Row({ label, value, className = '' }) {
  return (
    <div className={`flex justify-between py-1.5 text-sm ${className}`}>
      <dt>{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  )
}

function Summary({ lines }) {
  const { user, clearBag } = useShop()
  const navigate = useNavigate()
  const [code, setCode] = useState('')
  const [promo, setPromo] = useState(null)
  const [msg, setMsg] = useState('')

  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0)
  const bundle = lines.reduce((s, l) => s + l.saving * l.qty, 0)
  const promoOff = !promo || subtotal < promo.min ? 0 : promo.percent ? Math.round(((subtotal - bundle) * promo.percent) / 100) : promo.flat
  const taxable = subtotal - bundle - promoOff
  const tax = Math.round(taxable * GST)
  const total = taxable + tax

  const apply = (e) => {
    e.preventDefault()
    const deal = deals.find((d) => d.code === code.trim().toUpperCase())
    if (!deal) return setMsg('That code is not valid.')
    if (subtotal < deal.min) return setMsg(`${deal.code} needs a minimum order of ${deal.minOrder}.`)
    setPromo(deal)
    setMsg(`${deal.code} applied.`)
  }

  const checkout = () => {
    if (!user) return navigate('/login?next=/cart')
    clearBag()
    navigate('/cart?placed=1')
  }

  return (
    <aside className="h-fit rounded-[1.75rem] border border-black/5 bg-paper/60 p-6 md:p-8 lg:sticky lg:top-24">
      <h2 className="border-b border-black/5 pb-5 text-xl font-bold tracking-tight">Order Summary</h2>

      <form onSubmit={apply} className="border-b border-black/5 py-5">
        <label htmlFor="promo" className="font-mono text-[11px] font-semibold tracking-[0.12em] text-ink/70 uppercase">Promo code</label>
        <div className="mt-2.5 flex gap-2">
          <input
            id="promo"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="E.G. NEXORA10"
            className="h-11 min-w-0 flex-1 rounded-xl border border-black/10 bg-white px-3.5 text-sm uppercase placeholder:text-ink/35 focus:border-accent focus:outline-none"
          />
          <button className="rounded-xl bg-ink px-5 text-sm font-semibold text-white active:scale-95">Apply</button>
        </div>
        {msg && <p className={`mt-2 text-xs ${promo && msg.endsWith('applied.') ? 'text-success' : 'text-danger'}`}>{msg}</p>}
      </form>

      <dl className="border-b border-black/5 py-4 text-ink/70">
        <Row label="Subtotal" value={formatPrice(subtotal)} />
        {bundle > 0 && <Row label="Bundle saving" value={`-${formatPrice(bundle)}`} className="text-success" />}
        {promoOff > 0 && <Row label={`Promo (${promo.code})`} value={`-${formatPrice(promoOff)}`} className="text-success" />}
        <Row label="Shipping" value="Free" />
        <Row label="Tax (GST 18%)" value={formatPrice(tax)} />
      </dl>
      <div className="flex items-center justify-between py-5">
        <p className="font-semibold">Total Payable</p>
        <p className="text-2xl font-bold tracking-tight text-accent">{formatPrice(total)}</p>
      </div>

      <button
        onClick={checkout}
        className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-accent py-3.5 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_var(--color-accent)] transition hover:brightness-110 active:scale-[0.98]"
      >
        Proceed to Checkout <ArrowRight size={16} />
      </button>
      <p className="mt-4 flex items-center justify-center gap-1.5 text-xs text-ink/50">
        <ShieldCheck size={14} className="text-accent" /> 256-bit Secure Simulated Checkout
      </p>
    </aside>
  )
}

export default function Cart() {
  const { bag } = useShop()
  const lines = bag.map(resolveLine).filter(Boolean)
  const [params] = useSearchParams()
  const placed = params.has('placed')

  if (!lines.length) {
    return placed ? (
      <EmptyState icon={CheckCircle2} iconClass="bg-accent/10" title="Order Placed" text="Thanks for shopping with NEXORA. This is a simulated checkout, so nothing was charged.">
        <ExploreButton />
      </EmptyState>
    ) : (
      <EmptyState icon={ShoppingBag} iconClass="bg-black/[0.06]" title="Your Cart is Empty" text="Explore our wide range of premium electronics and find the gear that powers your world.">
        <ExploreButton />
      </EmptyState>
    )
  }

  return (
    <section className="-mt-16 min-h-screen bg-white px-5 pt-28 pb-24 text-ink md:px-8 md:pt-36">
      <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
        Shopping Cart ({lines.length} {lines.length === 1 ? 'item' : 'items'})
      </h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_26rem]">
        <ul className="flex flex-col gap-4">
          {lines.map((l) => (
            <Line key={l.key} line={l} />
          ))}
        </ul>
        <Summary lines={lines} />
      </div>
    </section>
  )
}
