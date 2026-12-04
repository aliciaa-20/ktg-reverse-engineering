import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Copy, Check, ArrowRight } from 'lucide-react'
import SectionLabel from './SectionLabel.jsx'
import Magnet from './Magnet.jsx'

const CODE = 'NEXORA10'
// Countdown starts at the value seen on the reference (37d 03h 22m 32s) and ticks down.
const DEADLINE = Date.now() + (((37 * 24 + 3) * 60 + 22) * 60 + 32) * 1000

function useCountdown(deadline) {
  const [left, setLeft] = useState(() => Math.max(deadline - Date.now(), 0))
  useEffect(() => {
    const t = setInterval(() => setLeft(Math.max(deadline - Date.now(), 0)), 1000)
    return () => clearInterval(t)
  }, [deadline])
  const s = Math.floor(left / 1000)
  return [
    { label: 'Days', value: Math.floor(s / 86400) },
    { label: 'Hrs', value: Math.floor((s % 86400) / 3600) },
    { label: 'Min', value: Math.floor((s % 3600) / 60) },
    { label: 'Sec', value: s % 60 },
  ]
}

function CopyCode() {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(CODE)
    } catch {
      /* clipboard blocked: still show feedback */
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }
  return (
    <button
      onClick={copy}
      aria-label={`Copy code ${CODE}`}
      className="flex items-center gap-3 rounded-full border border-white/15 bg-white/5 py-1.5 pr-1.5 pl-4 font-mono text-sm tracking-[0.2em] text-white transition-transform duration-100 active:scale-[0.97]"
    >
      {CODE}
      <span className="grid h-7 w-7 place-items-center rounded-full bg-white/10">
        {copied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
      </span>
    </button>
  )
}

export default function LaunchOffer() {
  const parts = useCountdown(DEADLINE)

  return (
    <section className="bg-paper px-5 py-16 md:px-8 md:py-24">
      <div className="relative overflow-hidden rounded-[2rem] bg-ink px-6 py-10 text-white md:px-12 md:py-14">
        {/* soft accent glow */}
        <div aria-hidden="true" className="pointer-events-none absolute -top-32 -left-24 h-80 w-80 rounded-full bg-accent/25 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div>
            <SectionLabel tone="light">Nexora launch special</SectionLabel>
            <h2 className="mt-5 text-5xl leading-[0.95] font-semibold tracking-tightest md:text-7xl">
              10% off
              <span className="block font-drama font-normal tracking-normal text-[#b3b5ff] italic">your first device.</span>
            </h2>
            <p className="mt-5 text-sm text-white/60">Get 10% off on your first order. Minimum order ₹5,000.</p>
            <div className="mt-6 flex flex-wrap items-center gap-5">
              <CopyCode />
              <Magnet>
                <Link to="/shop" className="group flex items-center gap-2 text-sm font-medium text-white">
                  Start shopping
                  <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                </Link>
              </Magnet>
            </div>
          </div>

          <div>
            <p className="font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase">Offer closes in</p>
            <div className="mt-3 flex gap-3" role="timer" aria-live="off">
              {parts.map((p) => (
                <div key={p.label} className="min-w-16 rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-center">
                  <p className="text-3xl font-semibold tracking-tight tabular-nums md:text-4xl">{String(p.value).padStart(2, '0')}</p>
                  <p className="mt-1 font-mono text-[9px] tracking-[0.2em] text-white/50 uppercase">{p.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
