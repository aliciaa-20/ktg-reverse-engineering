import { useEffect, useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MousePointer2 } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { wheelItems } from '../data/heroWheel.js'

gsap.registerPlugin(ScrollTrigger)

const N = wheelItems.length
const STEP = 360 / N
const pad = (n) => String(n).padStart(2, '0')

// Deterministic starfield
function useStars(count) {
  return useMemo(() => {
    let seed = 7
    const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280)
    return Array.from({ length: count }, () => ({ x: rnd() * 100, y: rnd() * 100, s: rnd() * 1.6 + 0.6, o: rnd() * 0.5 + 0.15 }))
  }, [count])
}

function Headline({ lines }) {
  return (
    <h1 className="text-5xl leading-[0.95] font-semibold tracking-tightest text-text md:text-7xl">
      {lines.map((line, li) => (
        <span key={li} className="block">
          {line.map(([kind, text], si) =>
            kind === 'serif' ? (
              <span key={si} className="font-drama text-[1.08em] font-normal tracking-normal italic">{text}</span>
            ) : (
              <span key={si}>{text}</span>
            ),
          )}
        </span>
      ))}
    </h1>
  )
}

// Pinned hero. A 3D ring (platform seen from ~30° above) carries upright portrait cards.
// Scroll, drag or click a tab to turn it; the front card is the active item.
export default function HeroRing() {
  const sectionRef = useRef(null)
  const ringRef = useRef(null)
  const cardRefs = useRef([])
  const stRef = useRef(null)
  const [active, setActive] = useState(0)
  const stars = useStars(90)

  useEffect(() => {
    const ctx = gsap.context(() => {
      stRef.current = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: `+=${(N - 1) * 80}%`,
        pin: true,
        scrub: 0.8,
        snap: { snapTo: 1 / (N - 1), duration: { min: 0.2, max: 0.5 }, ease: 'power2.inOut' },
        onUpdate: (self) => {
          const pos = self.progress * (N - 1)
          ringRef.current.style.transform = `translateZ(calc(var(--r) * -1)) rotateY(${-pos * STEP}deg)`
          cardRefs.current.forEach((el, i) => {
            // angular distance from the front, 0..N/2
            const d = Math.abs(((i - pos + N / 2) % N + N) % N - N / 2)
            el.style.opacity = String(Math.max(0.12, 1 - d * 0.42))
          })
          setActive(Math.round(pos))
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const goTo = (i) => {
    const st = stRef.current
    if (!st) return
    window.scrollTo({ top: st.start + (i / (N - 1)) * (st.end - st.start), behavior: 'smooth' })
  }

  // Drag the ring: horizontal drag scrolls the page, so scroll stays the single source of truth
  const drag = useRef(null)
  const onPointerDown = (e) => {
    drag.current = { x: e.clientX }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e) => {
    if (!drag.current) return
    const dx = e.clientX - drag.current.x
    drag.current.x = e.clientX
    const st = stRef.current
    const perStep = (st.end - st.start) / (N - 1)
    window.scrollBy(0, (-dx / 260) * perStep)
  }
  const onPointerUp = () => (drag.current = null)

  const item = wheelItems[active]

  return (
    <section ref={sectionRef} className="relative h-screen overflow-hidden bg-bg">
      {/* stars */}
      <div aria-hidden="true" className="absolute inset-0">
        {stars.map((s, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white"
            style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, opacity: s.o }}
          />
        ))}
      </div>

      <div className="relative mx-auto grid h-full max-w-[90rem] grid-rows-[auto_1fr] px-6 pt-10 md:grid-cols-[minmax(0,34rem)_1fr] md:grid-rows-1 md:items-center">
        {/* Copy */}
        <div key={active} className="relative z-10 animate-[fadeUp_600ms_var(--ease-smooth)_both]">
          <p className="flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-muted uppercase">
            {pad(active + 1)} / {pad(N)}
            <span className="h-px w-8 bg-line" />
            <span style={{ color: item.color }}>{item.label}</span>
          </p>
          <div className="mt-5">
            <Headline lines={item.headline} />
          </div>
          <p className="mt-6 max-w-xs text-sm text-muted">{item.desc}</p>
          <div className="mt-8 flex items-center gap-5">
            <Link
              to={`/shop/${item.slug}`}
              className="group inline-flex items-center gap-3 rounded-full bg-text py-1.5 pr-1.5 pl-5 text-[13px] font-medium text-bg transition-transform hover:scale-[1.03] active:scale-95"
            >
              Shop {item.label.toLowerCase()}
              <span
                className="grid h-7 w-7 place-items-center rounded-full text-bg transition-transform group-hover:translate-x-0.5"
                style={{ backgroundColor: item.color }}
              >
                <ArrowRight size={14} />
              </span>
            </Link>
            <Link to="/shop" className="text-[13px] text-muted transition-colors hover:text-text">
              Browse all {N} categories
            </Link>
          </div>
        </div>

        {/* 3D ring */}
        <div
          className="relative h-full touch-pan-y select-none [perspective:1600px]"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <div
            className="absolute top-1/2 left-1/2 [transform-style:preserve-3d] [--r:15rem] md:[--r:24rem]"
            style={{ transform: 'translate(-50%, -55%) rotateX(-14deg)' }}
          >
            {/* platform */}
            <div
              className="absolute top-1/2 left-1/2 h-[calc(var(--r)*2.5)] w-[calc(var(--r)*2.5)] rounded-full transition-[border-color,box-shadow] duration-700"
              style={{
                transform: 'translate(-50%, -50%) translateY(9.5rem) translateZ(calc(var(--r) * -1)) rotateX(90deg)',
                border: `2px solid ${item.color}`,
                boxShadow: `0 0 60px ${item.color}55, inset 0 0 120px ${item.color}22`,
                background: 'radial-gradient(closest-side, #ffffff08, transparent)',
              }}
            />
            {/* ring of cards */}
            <div ref={ringRef} className="[transform-style:preserve-3d]" style={{ transform: 'translateZ(calc(var(--r) * -1))' }}>
              {wheelItems.map((w, i) => (
                <div
                  key={w.slug}
                  ref={(el) => (cardRefs.current[i] = el)}
                  className="absolute -top-[9.5rem] -left-[7rem] h-[19rem] [backface-visibility:hidden] w-[14rem] overflow-hidden rounded-[1.75rem] border-2 transition-[border-color] duration-500 md:-top-[12rem] md:-left-[9rem] md:h-[24rem] md:w-[18rem]"
                  style={{
                    transform: `rotateY(${i * STEP}deg) translateZ(var(--r))`,
                    borderColor: i === active ? w.color : 'transparent',
                    opacity: i === 0 ? 1 : 0.3,
                  }}
                >
                  <img src={w.image} alt={w.label} draggable="false" className="h-full w-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          <p className="absolute bottom-24 left-1/2 flex -translate-x-1/2 items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-muted uppercase md:bottom-10">
            <MousePointer2 size={12} /> Drag the ring
          </p>
        </div>
      </div>

      {/* Category tabs */}
      <div role="tablist" className="absolute bottom-6 left-6 z-10 hidden gap-8 md:flex">
        {wheelItems.map((w, i) => (
          <button
            key={w.slug}
            role="tab"
            aria-selected={i === active}
            onClick={() => goTo(i)}
            className={`relative pt-3 text-left transition-colors ${i === active ? 'text-text' : 'text-muted/60 hover:text-muted'}`}
          >
            <span
              className="absolute top-0 left-0 h-px transition-[width] duration-500"
              style={{ width: i === active ? '100%' : 0, backgroundColor: w.color }}
            />
            <span className="block font-mono text-[10px]">{pad(i + 1)}</span>
            <span className="text-[13px]">{w.label}</span>
          </button>
        ))}
      </div>

      <div className="absolute right-6 bottom-6 hidden items-center gap-3 font-mono text-[10px] tracking-[0.25em] text-muted uppercase md:flex">
        <span className="h-8 w-px bg-line" /> Scroll
      </div>
    </section>
  )
}
