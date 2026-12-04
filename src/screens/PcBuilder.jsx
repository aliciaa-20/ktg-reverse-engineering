import { lazy, Suspense, useMemo, useState } from 'react'
import { Check, AlertTriangle, ShoppingCart, Zap } from 'lucide-react'
import SectionLabel from '../components/SectionLabel.jsx'
import { useShop } from '../store/ShopContext.jsx'
import {
  steps,
  emptyBuild,
  isComplete,
  resolve,
  powerUse,
  conflict,
  STOCK_LEFT,
  BUILD_ADJUSTMENT_RATE,
} from '../data/pcParts.js'

// three.js is heavy: load it only on this page
const PcModel = lazy(() => import('../components/PcModel.jsx'))

const inr = (n) => `₹${n.toLocaleString('en-IN')}`

function StepList({ build, active, onPick, issues }) {
  const parts = resolve(build)
  return (
    <ol className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
      {steps.map((s) => {
        const isActive = s.id === active
        const bad = issues[s.id]
        return (
          <li key={s.id} className="shrink-0">
            <button
              onClick={() => onPick(s.id)}
              className={`flex w-full min-w-40 items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors ${
                isActive ? 'border-black/10 bg-black/[0.05]' : 'border-black/5 bg-white hover:bg-black/[0.03]'
              }`}
            >
              <span className="min-w-0">
                <span className="block text-xs font-semibold text-ink">{s.label}</span>
                <span className="block truncate text-[11px] text-ink/50">{parts[s.id]?.name ?? 'Not chosen'}</span>
              </span>
              {bad ? (
                <AlertTriangle size={14} className="shrink-0 text-danger" />
              ) : (
                parts[s.id] && <Check size={14} className="shrink-0 text-success" />
              )}
            </button>
          </li>
        )
      })}
    </ol>
  )
}

function PartCard({ part, selected, reason, onSelect }) {
  return (
    <button
      onClick={onSelect}
      aria-pressed={selected}
      className={`flex flex-col rounded-xl border bg-white p-4 text-left transition-[border-color,box-shadow,opacity] duration-200 hover:shadow-md ${
        selected ? 'border-accent shadow-sm' : 'border-black/5'
      } ${reason && !selected ? 'opacity-55' : ''}`}
    >
      <span className="text-[10px] font-bold tracking-wider text-accent uppercase">{part.brand}</span>
      <span className="mt-1 text-sm font-semibold text-ink">{part.name}</span>
      <span className="mt-3 flex flex-wrap gap-1.5">
        {part.chips.map((c) => (
          <span key={c} className="rounded-md border border-black/10 px-1.5 py-0.5 text-[10px] text-ink/60">
            {c}
          </span>
        ))}
      </span>
      {reason && <span className="mt-2 text-[11px] font-medium text-danger">{reason}</span>}
      <span className="mt-4 flex items-end justify-between">
        <span className="text-base font-bold text-ink">{inr(part.price)}</span>
        <span className="text-[10px] font-medium text-success">{STOCK_LEFT} left</span>
      </span>
    </button>
  )
}

function Summary({ build, issues, onReset }) {
  const { addToBag } = useShop()
  const [explode, setExplode] = useState(0)
  const [added, setAdded] = useState(false)
  const parts = resolve(build)
  const total = Object.values(parts).reduce((s, p) => s + (p?.price ?? 0), 0)
  // TODO(spec): is the adjustment shown before the build is complete?
  const adjustment = isComplete(build) ? Math.round(total * BUILD_ADJUSTMENT_RATE) : 0
  const problems = Object.entries(issues)
  const ok = isComplete(build) && problems.length === 0

  const addPc = () => {
    // the build adjustment shows up in the cart as "Bundle saving"
    addToBag(`pc-${Object.values(build).join('+')}`, {
      custom: { name: 'NEXORA Custom PC', desc: [parts.cpu?.name, parts.gpu?.name].filter(Boolean).join(' + '), price: total, saving: adjustment },
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <aside className="flex flex-col gap-4 rounded-2xl border border-black/5 bg-white p-4 lg:sticky lg:top-24">
      <Suspense fallback={<div className="h-56" />}>
        <PcModel parts={parts} explode={explode} />
      </Suspense>

      <label className="flex items-center gap-3 text-xs font-semibold text-ink">
        Open up
        <input
          type="range"
          min="0"
          max="100"
          value={explode}
          onChange={(e) => setExplode(Number(e.target.value))}
          className="flex-1 accent-accent"
        />
      </label>

      <div className="flex flex-wrap gap-1.5">
        {['Case', 'Motherboard', 'Processor', 'Cooler', 'Memory', 'Storage', 'Graphics card', 'Power supply'].map((c) => (
          <span key={c} className="rounded-md border border-black/10 px-2 py-0.5 text-[10px] text-ink/60">
            {c}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between border-t border-black/5 pt-3 text-xs">
        <span className="flex items-center gap-1.5 text-ink/60">
          <Zap size={12} className="text-amber-500" /> Power use
        </span>
        <span className="font-bold text-ink">{powerUse(parts)} W</span>
      </div>

      <dl className="space-y-1.5 border-t border-black/5 pt-3 text-xs">
        <div className="flex justify-between text-ink/50">
          <dt>Parts</dt>
          <dd>{inr(total)}</dd>
        </div>
        <div className="flex justify-between font-medium text-success">
          <dt>Build adjustment</dt>
          <dd>−{inr(adjustment)}</dd>
        </div>
        <div className="flex items-baseline justify-between pt-1">
          <dt className="font-semibold text-ink">Price</dt>
          <dd className="text-xl font-bold text-accent">{inr(total - adjustment)}</dd>
        </div>
      </dl>

      {ok ? (
        <p className="text-[11px] text-success">All parts work together</p>
      ) : problems.length === 0 ? (
        <p className="text-[11px] text-ink/50">Choose every part to finish your build</p>
      ) : (
        <ul className="space-y-1 text-[11px] text-danger">
          {problems.map(([step, msg]) => (
            <li key={step}>
              {steps.find((s) => s.id === step).label}: {msg}
            </li>
          ))}
        </ul>
      )}

      <button
        onClick={addPc}
        disabled={!ok}
        className="flex items-center justify-center gap-2 rounded-full bg-ink py-2.5 text-sm font-semibold text-white transition-transform active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ShoppingCart size={14} /> {added ? 'Added to cart' : 'Add PC to Cart'}
      </button>
      <button onClick={onReset} className="self-center text-xs text-ink/60 underline underline-offset-2 hover:text-ink">
        Start again
      </button>
    </aside>
  )
}

export default function PcBuilder() {
  const [build, setBuild] = useState(emptyBuild)
  const [active, setActive] = useState('cpu')
  const step = steps.find((s) => s.id === active)

  // conflicts of the parts currently in the build
  const issues = useMemo(() => {
    const parts = resolve(build)
    return Object.fromEntries(
      steps.map((s) => [s.id, conflict(s.id, parts[s.id], build)]).filter(([, msg]) => msg),
    )
  }, [build])

  return (
    <section className="-mt-16 min-h-screen bg-white px-5 pt-28 pb-24 md:px-8">
      <SectionLabel>Custom PC</SectionLabel>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-ink md:text-5xl">Build your PC</h1>

      <div className="mt-8 grid gap-6 lg:grid-cols-[200px_minmax(0,1fr)_280px] xl:grid-cols-[220px_minmax(0,1fr)_320px]">
        <StepList build={build} active={active} onPick={setActive} issues={issues} />

        <div className="grid content-start gap-4 sm:grid-cols-2">
          {step.parts.map((p) => (
            <PartCard
              key={p.id}
              part={p}
              selected={build[active] === p.id}
              reason={conflict(active, p, build)}
              onSelect={() => setBuild((b) => ({ ...b, [active]: p.id }))}
            />
          ))}
        </div>

        <Summary
          build={build}
          issues={issues}
          onReset={() => {
            setBuild(emptyBuild)
            setActive('cpu')
          }}
        />
      </div>
    </section>
  )
}
