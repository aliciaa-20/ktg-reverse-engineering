import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Copy, Check, ArrowRight } from 'lucide-react'
import SectionLabel from './SectionLabel.jsx'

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

// Slot-machine digit: a 0-9 strip that rolls to the current value
function Digit({ d }) {
  return (
    <span className="relative inline-block h-[1.1em] w-[0.62em] overflow-hidden">
      <span
        className="absolute inset-x-0 top-0 flex flex-col transition-transform duration-700 ease-[cubic-bezier(0.34,1.15,0.64,1)]"
        style={{ transform: `translateY(${-d * 10}%)` }}
      >
        {Array.from({ length: 10 }, (_, n) => (
          <span key={n} className="block h-[1.1em] text-center leading-[1.1em]">{n}</span>
        ))}
      </span>
    </span>
  )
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
      <span className="grid h-7 w-7 place-items-center rounded-full bg-white text-ink">
        {copied ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
      </span>
    </button>
  )
}

export default function LaunchOffer() {
  const parts = useCountdown(DEADLINE)

  return (
    <section className="bg-paper px-5 py-16 md:px-8 md:py-24">
      <div
        className="relative overflow-hidden rounded-[2.25rem] px-6 py-14 text-white md:px-16 md:py-24"
        style={{ backgroundImage: 'linear-gradient(105deg, #050507 0%, #080a1c 40%, #121758 74%, #252b8c 100%)' }}
      >
        <div className="relative flex flex-col justify-between gap-12 md:flex-row md:items-stretch">
          <div>
            <SectionLabel tone="light">Nexora launch special</SectionLabel>
            <h2 className="mt-6 text-6xl leading-[0.92] font-semibold tracking-tightest md:text-8xl">
              10% off
              <span className="block font-drama font-normal tracking-normal text-[#c9caff] italic">your first device.</span>
            </h2>
            <p className="mt-6 text-sm text-white/65 md:text-base">Get 10% off on your first order. Minimum order ₹5,000.</p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <CopyCode />
              <Link to="/shop" className="group relative flex items-center gap-2 py-1 text-sm font-medium text-white">
                Start shopping
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                {/* underline draws in from the left on hover (same as the hero link) */}
                <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-[var(--ease-smooth)] group-hover:scale-x-100" />
              </Link>
            </div>
          </div>

          <div className="flex flex-col justify-center md:border-l md:border-white/10 md:pl-12">
            <p className="font-mono text-[10px] tracking-[0.2em] text-white/50 uppercase">Offer closes in</p>
            <div className="mt-5 flex gap-8 md:gap-12" role="timer" aria-live="off">
              {parts.map((p) => {
                const v = String(p.value).padStart(2, '0')
                return (
                  <div key={p.label} className="text-center">
                    <p className="flex text-5xl font-semibold tracking-tight tabular-nums md:text-7xl" aria-label={`${v} ${p.label}`}>
                      {[...v].map((ch, i) => (
                        <Digit key={i} d={Number(ch)} />
                      ))}
                    </p>
                    <p className="mt-3 font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase">{p.label}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
