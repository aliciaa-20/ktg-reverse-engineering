import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, MousePointer2 } from 'lucide-react'
import { wheelItems } from '../data/heroWheel.js'
import { stepSpring, project, frameDt } from '../lib/spring.js'
import Particles from './Particles.jsx'
import Magnet from './Magnet.jsx'

const N = wheelItems.length
const STEP = 360 / N
const INTERVAL = 7000 // each category shows for 7 s
const DEG_PER_PX = 0.25 // drag sensitivity
const DRAG_THRESHOLD = 10 // px before a press becomes a drag
const pad = (n) => String(n).padStart(2, '0')
const mod = (a, n) => ((a % n) + n) % n

// One line of copy that rolls up into place inside its own clipped slot, like a drum turning.
// Padding keeps italic descenders from being clipped.
function WheelLine({ delay = 0, className = '', children }) {
  return (
    <span className="-mb-[0.15em] block overflow-hidden pb-[0.15em] [perspective:40em]">
      <span
        className={`block origin-[50%_100%] animate-[wheel-up_750ms_var(--ease-smooth)_both] ${className}`}
        style={{ animationDelay: `${delay}ms` }}
      >
        {children}
      </span>
    </span>
  )
}

function Headline({ lines }) {
  return (
    <h1 className="text-5xl leading-[0.95] font-semibold tracking-tightest text-text md:text-6xl xl:text-7xl">
      {lines.map((line, li) => (
        <WheelLine key={li} delay={80 + li * 90} className="md:whitespace-nowrap">
          {line.map(([kind, text], si) =>
            kind === 'serif' ? (
              <span key={si} className="font-drama text-[1.08em] font-normal tracking-normal italic">{text}</span>
            ) : (
              <span key={si}>{text}</span>
            ),
          )}
        </WheelLine>
      ))}
    </h1>
  )
}

// Hero: 3D ring of reflective portrait cards on a mirrored platform.
// One rAF loop (paused off-screen) drives: the ring spring (grab mid-spin, flick with momentum),
// the 7 s auto-advance (paused on hover/drag/hidden tab), the tab progress line,
// and the camera (level at the top, tilting top-down as you scroll; parallax with the cursor).
export default function HeroRing() {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const ringRef = useRef(null)
  const cardRefs = useRef([])
  const barRefs = useRef([])
  const [active, setActive] = useState(0)

  // mutable animation state (no React re-render per frame)
  const sim = useRef({
    angle: { x: 0, v: 0 }, // ring rotation, degrees
    turn: 0, // target card index (unbounded, so auto-advance always spins forward)
    damping: 1,
    elapsed: 0,
    hovering: false,
    drag: null, // { x0, angle0, dragging, hist: [{x, t}] }
    active: 0,
    cam: { tilt: 6, mx: 0, my: 0, tMx: 0, tMy: 0 },
    geo: { top: 0, height: 1 },
  })

  useEffect(() => {
    const s = sim.current
    const section = sectionRef.current
    let raf = 0
    let last = 0
    let visible = true

    const measure = () => {
      const r = section.getBoundingClientRect()
      s.geo = { top: r.top + window.scrollY, height: section.offsetHeight }
    }
    const onMove = (e) => {
      s.cam.tMx = (e.clientX / window.innerWidth) * 2 - 1
      s.cam.tMy = (e.clientY / window.innerHeight) * 2 - 1
      section.style.setProperty('--sheen', `${((e.clientX / window.innerWidth) * 100).toFixed(1)}%`)
    }

    const frame = (now) => {
      // React can detach the DOM a moment before this effect's cleanup runs
      if (!ringRef.current || !stageRef.current) {
        raf = 0
        return
      }
      const dt = frameDt(now, last || now)
      last = now

      // ring: follow the finger while dragging, otherwise spring to the target card
      if (!s.drag?.dragging) stepSpring(s.angle, -s.turn * STEP, dt, 0.55, s.damping)
      ringRef.current.style.transform = `translateZ(calc(var(--r) * -1)) rotateY(${s.angle.x}deg)`

      // live front card + per-card fade from the continuous position
      const pos = -s.angle.x / STEP
      const idx = mod(Math.round(pos), N)
      if (idx !== s.active) {
        s.active = idx
        setActive(idx)
      }
      cardRefs.current.forEach((el, i) => {
        const d = Math.abs(mod(i - pos + N / 2, N) - N / 2)
        // only the front card is in focus: others fade and blur with distance
        // cards swinging round to the left (behind the title) also sink into darkness
        const side = Math.sin(((i - pos) * STEP * Math.PI) / 180)
        const opacity = (Math.max(0.15, 1 - d * 0.38) * (side < 0 ? 1 + side * 0.8 : 1)).toFixed(2)
        // blur by whole steps from the front; the CSS transition fades it, so the filter
        // isn't recomputed on every frame while the ring turns
        const blur = `blur(${Math.min(Math.round(d) * 4, 8)}px)`
        if (el.dataset.o !== opacity) {
          el.dataset.o = opacity
          el.style.opacity = opacity
        }
        if (el.dataset.b !== blur) {
          el.dataset.b = blur
          el.style.filter = blur
        }
      })

      // auto-advance, paused while hovering/dragging the ring
      if (!s.hovering && !s.drag) s.elapsed += dt * 1000
      if (s.elapsed >= INTERVAL) {
        s.elapsed = 0
        s.turn += 1
        s.damping = 1
      }
      barRefs.current.forEach((el, i) => {
        if (el) el.style.width = i === s.active ? `calc((100% - 1rem) * ${Math.min(s.elapsed / INTERVAL, 1)})` : '0'
      })

      // camera: scroll tilt + cursor parallax (time-based easing)
      const p = Math.min(Math.max((window.scrollY - s.geo.top) / s.geo.height, 0), 1)
      const ease = 1 - Math.pow(1 - 0.12, dt * 60)
      const soft = 1 - Math.pow(1 - 0.06, dt * 60)
      s.cam.tilt += (6 + p * 52 - s.cam.tilt) * ease
      s.cam.mx += (s.cam.tMx - s.cam.mx) * soft
      s.cam.my += (s.cam.tMy - s.cam.my) * soft
      stageRef.current.style.transform = `translate(-50%, -58%) rotateX(${-(s.cam.tilt + s.cam.my * 3)}deg) rotateY(${s.cam.mx * 7}deg)`

      raf = requestAnimationFrame(frame)
    }

    const start = () => {
      if (raf || !visible || document.hidden) return
      last = 0
      raf = requestAnimationFrame(frame)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      visible ? start() : stop()
    })
    const onVisibility = () => (document.hidden ? stop() : start())

    measure()
    io.observe(section)
    window.addEventListener('resize', measure)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    start()
    return () => {
      stop()
      io.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  const goTo = (i) => {
    const s = sim.current
    const delta = mod(i - s.active + N / 2, N) - N / 2 // shortest way round
    s.turn = Math.round(-s.angle.x / STEP) + delta
    s.elapsed = 0
    s.damping = 1
  }

  // Drag: 10 px threshold, 1:1 tracking from the live angle, flick projects momentum
  const onPointerDown = (e) => {
    const s = sim.current
    s.drag = { x0: e.clientX, angle0: s.angle.x, dragging: false, hist: [{ x: e.clientX, t: e.timeStamp }] }
  }
  const onPointerMove = (e) => {
    const s = sim.current
    const d = s.drag
    if (!d) return
    const dx = e.clientX - d.x0
    if (!d.dragging) {
      if (Math.abs(dx) < DRAG_THRESHOLD) return
      d.dragging = true
      d.x0 = e.clientX
      d.angle0 = s.angle.x
      s.angle.v = 0
      e.currentTarget.setPointerCapture(e.pointerId)
    }
    s.angle.x = d.angle0 + (e.clientX - d.x0) * DEG_PER_PX
    d.hist.push({ x: e.clientX, t: e.timeStamp })
    if (d.hist.length > 6) d.hist.shift()
  }
  const onPointerUp = (e) => {
    const s = sim.current
    const d = s.drag
    s.drag = null
    if (!d?.dragging) return
    const a = d.hist[0]
    const b = d.hist[d.hist.length - 1]
    const span = Math.max(b.t - a.t, 1)
    const recent = e.timeStamp - b.t < 80 // a pause before release kills the flick
    const v = recent ? ((b.x - a.x) / span) * 1000 * DEG_PER_PX : 0 // deg/s
    const landing = s.angle.x + project(v)
    s.turn = Math.round(-landing / STEP)
    s.angle.v = v // hand the finger's velocity to the spring
    s.damping = Math.abs(v) > 120 ? 0.8 : 1 // a little overshoot only after a real flick
    s.elapsed = 0
  }

  const item = wheelItems[active]

  return (
    <section
      ref={sectionRef}
      className="relative h-[calc(100svh-6rem)] min-h-[40rem] overflow-hidden bg-bg [--sheen:50%]"
    >
      <Particles />

      {/* outlined wordmark, centred, sitting on the bottom edge */}
      <p
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-[0.14em] text-center text-[24vw] leading-none font-semibold tracking-tightest text-transparent select-none"
        style={{ WebkitTextStroke: '1px rgb(255 255 255 / 0.09)' }}
      >
        nexora
      </p>

      {/* 3D ring layer: spans the hero; stage sits left of centre so cards orbit behind the copy */}
      <div className="absolute inset-0 [perspective:1600px]">
        <div
          ref={stageRef}
          className="absolute top-[72%] left-1/2 [transform-style:preserve-3d] [--ch:19rem] [--cw:14rem] [--half:calc(var(--ch)/2)] [--r:15rem] md:top-[46%] md:left-[62%] md:[--ch:min(36rem,68vh)] md:[--cw:calc(var(--ch)*0.75)] md:[--r:calc(var(--cw)*1.15)]"
          style={{ transform: 'translate(-50%, -58%) rotateX(-6deg)' }}
        >
          {/* lit platform: a disc filled with the category colour, brightest toward the rim,
              edged with a thin dashed line and a soft outer glow */}
          <div
            className="absolute top-1/2 left-1/2 h-[calc(var(--r)*2.6)] w-[calc(var(--r)*2.6)] rounded-full transition-[background,border-color,box-shadow] duration-700"
            style={{
              transform: 'translate(-50%, -50%) translateY(var(--half)) translateZ(calc(var(--r) * -1)) rotateX(90deg)',
              border: `1.5px dashed ${item.color}cc`,
              boxShadow: `0 0 70px ${item.color}30, inset 0 0 90px ${item.color}40`,
              background: `radial-gradient(closest-side, ${item.color}0a 0%, ${item.color}14 60%, ${item.color}30 88%, ${item.color}55 100%)`,
            }}
          />
          {/* ring of cards */}
          <div ref={ringRef} className="[transform-style:preserve-3d]" style={{ transform: 'translateZ(calc(var(--r) * -1))' }}>
            {wheelItems.map((w, i) => {
              const front = i === active
              return (
                <div
                  key={w.slug}
                  ref={(el) => (cardRefs.current[i] = el)}
                  className="absolute top-[calc(var(--ch)/-2)] left-[calc(var(--cw)/-2)] h-[var(--ch)] w-[var(--cw)] transition-[filter] duration-500 [backface-visibility:hidden]"
                  style={{ transform: `rotateY(${i * STEP}deg) translateZ(var(--r))` }}
                >
                  <div
                    className="relative h-full w-full overflow-hidden rounded-[1.75rem] border-2 transition-[border-color,box-shadow] duration-700"
                    style={{
                      borderColor: front ? w.color : 'rgb(255 255 255 / 0.08)',
                      boxShadow: front ? `0 0 40px ${w.color}40` : 'none',
                    }}
                  >
                    <img src={w.image} alt={w.label} draggable="false" className="h-full w-full object-cover" />
                    {/* reflective sheen that slides with the cursor (plain alpha, no blend mode) */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        backgroundImage:
                          'linear-gradient(115deg, transparent 35%, rgb(255 255 255 / 0.22) 47%, rgb(255 255 255 / 0.04) 53%, transparent 65%)',
                        backgroundSize: '250% 100%',
                        backgroundPosition: 'var(--sheen) 0',
                      }}
                    />
                    <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-white/20 ring-inset" />
                  </div>
                  {/* mirror reflection on the platform: a flipped, faded copy (cheaper than box-reflect) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-full left-0 mt-1.5 h-2/5 w-full overflow-hidden rounded-[1.75rem] opacity-25"
                    style={{
                      transform: 'scaleY(-1)',
                      maskImage: 'linear-gradient(to top, black, transparent 70%)',
                      WebkitMaskImage: 'linear-gradient(to top, black, transparent 70%)',
                    }}
                  >
                    <img src={w.image} alt="" draggable="false" className="absolute bottom-0 h-[250%] w-full object-cover" />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* drag / hover hit area around the stage */}
      <div
        className="absolute top-[45%] right-0 bottom-24 left-0 cursor-grab touch-pan-y select-none active:cursor-grabbing md:top-0 md:left-[42%]"
        onPointerEnter={() => (sim.current.hovering = true)}
        onPointerLeave={() => (sim.current.hovering = false)}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      />

      {/* Copy: above the ring and the shade */}
      <div className="pointer-events-none relative z-10 flex h-full px-5 pt-8 md:items-center md:px-8 md:pt-0">
        <div className="relative max-w-full md:max-w-[46%]">
        {/* heavy soft black shadow behind the title block (static: not re-rendered on each swap) */}
        <div aria-hidden="true" className="absolute -inset-x-16 -inset-y-12 hidden rounded-full bg-[#07070a]/80 blur-3xl md:block" />
        <div key={active} className="pointer-events-auto relative">
          <WheelLine>
            <span className="flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-muted uppercase">
              {pad(active + 1)} / {pad(N)}
              <span className="h-px w-8 bg-line" />
              <span style={{ color: item.color }}>{item.label}</span>
            </span>
          </WheelLine>
          <div className="mt-5">
            <Headline lines={item.headline} />
          </div>
          <p className="mt-5 max-w-sm text-sm text-muted">
            <WheelLine delay={80 + item.headline.length * 90}>{item.desc}</WheelLine>
          </p>
          <div
            className="mt-7 flex animate-[text-swap_450ms_var(--ease-smooth)_both] flex-wrap items-center gap-5"
            style={{ animationDelay: `${170 + item.headline.length * 90}ms` }}
          >
            <Magnet>
              <Link
                to={`/shop?category=${item.slug}`}
                className="group inline-flex items-center gap-3 rounded-full bg-text py-1.5 pr-1.5 pl-5 text-sm font-medium text-bg transition-transform duration-100 active:scale-[0.97]"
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
        </div>
      </div>

      <p className="pointer-events-none absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 font-mono text-[10px] tracking-[0.25em] text-muted uppercase md:hidden">
        <MousePointer2 size={12} /> Drag the ring
      </p>

      {/* Category tabs: equal widths, pushed left; the active line fills over 7 s (pauses with the timer) */}
      <div role="tablist" className="absolute bottom-6 left-5 z-10 hidden md:left-8 md:flex">
        {wheelItems.map((w, i) => (
          <button
            key={w.slug}
            role="tab"
            aria-selected={i === active}
            onClick={() => goTo(i)}
            className={`relative w-32 pt-3 pr-4 text-left transition-[color,transform] duration-100 active:scale-[0.97] xl:w-36 ${i === active ? 'text-text' : 'text-muted/60 hover:text-muted'}`}
          >
            <span className="absolute top-0 right-4 left-0 h-px bg-line" />
            <span ref={(el) => (barRefs.current[i] = el)} className="absolute top-0 left-0 h-px" style={{ backgroundColor: w.color, width: 0 }} />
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
