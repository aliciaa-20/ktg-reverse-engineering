import { useState } from 'react'
import { Tag, Copy, Check } from 'lucide-react'
import { deals } from '../data/deals.js'

function DealCard({ deal }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(deal.code)
    } catch {
      /* clipboard blocked: still show feedback */
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <article className="flex flex-col rounded-card border border-black/5 bg-white/70 p-6 shadow-[0_12px_40px_-16px_rgba(20,22,60,0.18)] backdrop-blur-sm transition-[transform,box-shadow] duration-300 ease-[var(--ease-smooth)] hover:-translate-y-1 hover:shadow-[0_20px_50px_-18px_rgba(20,22,60,0.28)]">
      <span className="inline-flex w-fit items-center gap-1.5 rounded-md bg-accent/10 px-2.5 py-1 text-xs font-semibold text-accent">
        <Tag size={13} />
        Special Offer
      </span>
      <h2 className="mt-4 text-xl font-bold tracking-tight text-ink md:text-2xl">{deal.title}</h2>
      <p className="mt-3 text-sm text-ink/60">{deal.description}</p>
      <p className="mt-3 text-xs text-ink/50">Minimum Order: {deal.minOrder}</p>

      <div className="mt-6 flex items-center justify-between gap-4 border-t border-black/10 pt-5">
        <span className="rounded-lg bg-black/[0.04] px-3 py-1.5 font-mono text-sm tracking-wider text-ink">{deal.code}</span>
        <button
          onClick={copy}
          aria-label={`Copy code ${deal.code}`}
          className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-semibold text-white transition-transform duration-100 hover:brightness-110 active:scale-95"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
          {copied ? 'Copied!' : 'Copy Code'}
        </button>
      </div>
    </article>
  )
}

export default function Offers() {
  return (
    <section className="-mt-16 bg-gradient-to-b from-[#dfe1f2] to-[#eef0f8] px-5 pt-32 pb-28 md:pt-40 md:pb-36">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-4xl font-bold tracking-tight text-ink md:text-5xl">Deals &amp; Promotions</h1>
        <p className="mt-4 text-sm text-ink/60 md:text-base">
          Unlock promotional codes and store discounts on premium electronics.
        </p>
      </div>
      <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
        {deals.map((d) => (
          <DealCard key={d.code} deal={d} />
        ))}
      </div>
    </section>
  )
}
