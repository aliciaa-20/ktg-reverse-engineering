import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MousePointer2 } from 'lucide-react'
import { wheelItems } from '../data/heroWheel.js'
import Particles from './Particles.jsx'
import Magnet from './Magnet.jsx'

const N = wheelItems.length
const STEP = 360 / N
const INTERVAL = 7000 // each category shows for 7 s
const pad = (n) => String(n).padStart(2, '0')
const mod = (a, n) => ((a % n) + n) % n

function Headline({ lines }) {
  return (
    <h1 className="text-6xl leading-[0.95] font-semibold tracking-tightest text-text md:text-7xl xl:text-8xl">
      {lines.map((line, li) => (
        <span key={li} className="block md:whitespace-nowrap">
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

// Hero: 3D ring of reflective portrait cards on a mirrored platform.
// - advances one category every 7 s; drag or click a tab to jump (timer restarts)
// - camera sits almost level at the top and tilts toward a top-down view as you scroll away
// - ring, sheen and particles follow the cursor
export default function HeroRing() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const [turn, setTurn] = useState(0) // unbounded, so the ring always spins forward
  const [dragDeg, setDragDeg] = useState(0)
  const drag = useRef(null)

  const active = mod(turn, N)
  const item = wheelItems[active]

  // Auto-advance; restarts whenever the active item changes
  useEffect(() => {
    if (drag.current) return
    const t = setTimeout(() => setTurn((x) => x + 1), INTERVAL)
    return () => clearTimeout(t)
  }, [turn])

  // Camera: scroll tilt + cursor parallax, eased in rAF
  useEffect(() => {
    const cam = { tilt: 6, mx: 0, my: 0, tMx: 0, tMy: 0 }
    let raf
    const onMove = (e) => {
      cam.tMx = (e.clientX / window.innerWidth) * 2 - 1
      cam.tMy = (e.clientY / window.innerHeight) * 2 - 1
      sectionRef.current?.style.setProperty('--sheen', `${((e.clientX / window.innerWidth) * 100).toFixed(1)}%`)
    }
    const loop = () => {
      const el = sectionRef.current
      if (el) {
        const p = Math.min(Math.max(-el.getBoundingClientRect().top / el.offsetHeight, 0), 1)
        const tilt = 6 + p * 52 // level at the top -> nearly top-down
        cam.tilt += (tilt - cam.tilt) * 0.12
        cam.mx += (cam.tMx - cam.mx) * 0.06
        cam.my += (cam.tMy - cam.my) * 0.06
        stageRef.current.style.transform = `translate(-50%, -58%) rotateX(${-(cam.tilt + cam.my * 3)}deg) rotateY(${cam.mx * 7}deg)`
      }
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', onMove)
    raf = requestAnimationFrame(loop)
    return () => {
      window.removeEventListener('pointermove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  const goTo = (i) => {
    const delta = mod(i - active + N / 2, N) - N / 2 // shortest way round
    setTurn((x) => x + delta)
  }

  const onPointerDown = (e) => {
    drag.current = { x: e.clientX }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e) => {
    if (!drag.current) return
    setDragDeg((e.clientX - drag.current.x) * 0.25)
  }
  const onPointerUp = () => {
    if (!drag.current) return
    drag.current = null
    setTurn((x) => x + Math.round(-dragDeg / STEP))
    setDragDeg(0)
  }

  const rotation = -turn * STEP + dragDeg
  const dragging = dragDeg !== 0

  return (
    <section
      ref={sectionRef}
      className="relative h-[calc(100svh-6rem)] min-h-[40rem] overflow-hidden bg-bg [--sheen:50%]"
    >
      <Particles />

      {/* outlined wordmark, centred behind the ring */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-10 text-center text-[24vw] leading-none font-semibold tracking-tightest text-transparent select-none md:bottom-14"
        style={{ WebkitTextStroke: '1px rgb(255 255 255 / 0.09)' }}
      >
        nexora
      </p>

      <div className="relative grid h-full grid-rows-[auto_1fr] px-5 pt-8 pb-24 md:grid-cols-[minmax(0,46%)_1fr] md:grid-rows-1 md:items-center md:px-8 md:pt-0">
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
          <p className="mt-6 max-w-sm text-base text-muted">{item.desc}</p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Magnet>
              <Link
                to={`/shop/${item.slug}`}
                className="group inline-flex items-center gap-3 rounded-full bg-text py-1.5 pr-1.5 pl-5 text-sm font-medium text-bg transition-transform active:scale-95"
              >
                Shop {item.label.toLowerCase()}
                <span
                  className="grid h-8 w-8 place-items-center rounded-full text-white transition-transform group-hover:translate-x-0.5"
                  style={{ backgroundColor: item.color }}
                >
                  <ArrowRight size={15} />
                </span>
              </Link>
            </Magnet>
            <Link to="/shop" className="group relative py-1 text-sm text-muted transition-colors hover:text-text">
              Browse all {N} categories
              {/* underline draws in from the left on hover */}
              <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 ease-[var(--ease-smooth)] group-hover:scale-x-100" />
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
            ref={stageRef}
            className="absolute top-1/2 left-1/2 [transform-style:preserve-3d] [--half:9.5rem] [--r:15rem] md:[--half:15rem] md:[--r:30rem]"
            style={{ transform: 'translate(-50%, -58%) rotateX(-6deg)' }}
          >
            {/* mirrored platform */}
            <div
              className="absolute top-1/2 left-1/2 h-[calc(var(--r)*2.5)] w-[calc(var(--r)*2.5)] rounded-full transition-[border-color,box-shadow] duration-700"
              style={{
                transform: 'translate(-50%, -50%) translateY(var(--half)) translateZ(calc(var(--r) * -1)) rotateX(90deg)',
                border: `2px solid ${item.color}`,
                boxShadow: `0 0 60px ${item.color}55, inset 0 0 140px ${item.color}26`,
                background: 'radial-gradient(closest-side, rgb(255 255 255 / 0.06), rgb(255 255 255 / 0.015) 70%, transparent)',
              }}
            />
            {/* ring of cards */}
            <div
              className="[transform-style:preserve-3d]"
              style={{
                transform: `translateZ(calc(var(--r) * -1)) rotateY(${rotation}deg)`,
                transition: dragging ? 'none' : 'transform 1.2s var(--ease-smooth)',
              }}
            >
              {wheelItems.map((w, i) => {
                const d = Math.abs(mod(i - active + N / 2, N) - N / 2) // 0 = front
                return (
                  <div
                    key={w.slug}
                    className="absolute -top-[9.5rem] -left-[7rem] h-[19rem] w-[14rem] overflow-hidden rounded-[1.75rem] border-2 transition-[opacity,border-color,box-shadow] duration-700 [backface-visibility:hidden] md:-top-[15rem] md:-left-[11.5rem] md:h-[30rem] md:w-[23rem]"
                    style={{
                      transform: `rotateY(${i * STEP}deg) translateZ(var(--r))`,
                      borderColor: d === 0 ? w.color : 'rgb(255 255 255 / 0.08)',
                      boxShadow: d === 0 ? `0 0 40px ${w.color}40` : 'none',
                      opacity: Math.max(0.12, 1 - d * 0.42),
                      // mirror reflection on the platform
                      WebkitBoxReflect: 'below 6px linear-gradient(transparent 62%, rgb(255 255 255 / 0.22))',
                    }}
                  >
                    <img src={w.image} alt={w.label} draggable="false" className="h-full w-full object-cover" />
                    {/* reflective sheen that slides with the cursor */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 mix-blend-screen"
                      style={{
                        backgroundImage:
                          'linear-gradient(115deg, transparent 35%, rgb(255 255 255 / 0.28) 47%, rgb(255 255 255 / 0.05) 53%, transparent 65%)',
                        backgroundSize: '250% 100%',
                        backgroundPosition: 'var(--sheen) 0',
                      }}
                    />
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-white/20 ring-inset" />
                  </div>
                )
              })}
            </div>
          </div>

          <p className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-muted uppercase md:hidden">
            <MousePointer2 size={12} /> Drag the ring
          </p>
        </div>
      </div>

      {/* Category tabs: equal widths, pushed left; the active line fills over 7 s */}
      <div role="tablist" className="absolute bottom-6 left-5 z-10 hidden md:left-8 md:flex">
        {wheelItems.map((w, i) => (
          <button
            key={w.slug}
            role="tab"
            aria-selected={i === active}
            onClick={() => goTo(i)}
            className={`relative w-32 pt-3 pr-4 text-left transition-colors xl:w-36 ${i === active ? 'text-text' : 'text-muted/60 hover:text-muted'}`}
          >
            <span className="absolute top-0 right-4 left-0 h-px bg-line" />
            {i === active && (
              <span
                key={turn}
                className="absolute top-0 left-0 h-px"
                style={{ backgroundColor: w.color, animation: `tab-progress-inset ${INTERVAL}ms linear both` }}
              />
            )}
            <span className="block font-mono text-[10px]">{pad(i + 1)}</span>
            <span className="text-[13px]">{w.label}</span>
          </button>
        ))}
      </div>

      <div className="absolute right-8 bottom-6 hidden items-end gap-10 font-mono text-[10px] tracking-[0.25em] text-muted uppercase md:flex">
        <span className="flex items-center gap-2 pb-1">
          <MousePointer2 size={12} /> Drag the ring
        </span>
        {/* scroll prompt: a short segment travels down the line */}
        <span className="flex items-center gap-3">
          <span className="relative h-10 w-px overflow-hidden bg-line">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-line_1.8s_var(--ease-smooth)_infinite] bg-text" />
          </span>
          Scroll
        </span>
      </div>
    </section>
  )
}
