import { useEffect, useRef } from 'react'
import { stepSpring, atRest, frameDt } from './spring.js'
import { prefersReducedMotion } from './motion.js'

// Pointer tilt on springs: eases toward the pointer and settles back flat on leave.
// max = degrees of tilt; lift = px the element rises while hovered; pressing sinks it slightly.
// damping < 1 lets the tilt overshoot and wobble as the pointer moves (Holo Card feel).
// Also sets --px / --py (pointer position, %) for glare/foil effects.
export default function useTilt({ max = 5, lift = 0, damping = 1 } = {}) {
  const ref = useRef(null)
  const st = useRef({ rx: { x: 0, v: 0 }, ry: { x: 0, v: 0 }, ly: { x: 0, v: 0 }, sc: { x: 1, v: 0 }, tx: 0, ty: 0, tl: 0, ts: 1, raf: 0, last: 0 })

  useEffect(() => () => cancelAnimationFrame(st.current.raf), [])

  const frame = (now) => {
    const s = st.current
    if (!ref.current) {
      s.raf = 0
      return
    }
    const dt = frameDt(now, s.last || now)
    s.last = now
    stepSpring(s.rx, s.tx, dt, 0.4, damping)
    stepSpring(s.ry, s.ty, dt, 0.4, damping)
    stepSpring(s.ly, s.tl, dt, 0.35, 1)
    stepSpring(s.sc, s.ts, dt, s.ts < 1 ? 0.15 : 0.3, 1) // press sinks fast, release eases back
    ref.current.style.transform = `perspective(1000px) translateY(${(-s.ly.x).toFixed(2)}px) rotateX(${s.rx.x.toFixed(2)}deg) rotateY(${s.ry.x.toFixed(2)}deg) scale(${s.sc.x.toFixed(4)})`
    if (atRest(s.rx, s.tx) && atRest(s.ry, s.ty) && atRest(s.ly, s.tl) && atRest(s.sc, s.ts, 0.0005)) {
      s.raf = 0
      return
    }
    s.raf = requestAnimationFrame(frame)
  }
  const kick = () => {
    const s = st.current
    if (!s.raf) {
      s.last = 0
      s.raf = requestAnimationFrame(frame)
    }
  }

  const onPointerMove = (e) => {
    const el = ref.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.setProperty('--px', `${x * 100}%`)
    el.style.setProperty('--py', `${y * 100}%`)
    // reduced motion: glare still follows the pointer, but the card stays flat and grounded
    const still = prefersReducedMotion()
    st.current.tx = still ? 0 : (0.5 - y) * max
    st.current.ty = still ? 0 : (x - 0.5) * max
    st.current.tl = still ? 0 : lift
    kick()
  }
  // Press feedback on pointer-down (inner buttons have their own, so they're skipped)
  const onPointerDown = (e) => {
    if (e.target.closest('button')) return
    st.current.ts = 0.98
    kick()
  }
  const onPointerUp = () => {
    st.current.ts = 1
    kick()
  }
  const onPointerLeave = () => {
    st.current.ts = 1
    st.current.tx = 0
    st.current.ty = 0
    st.current.tl = 0
    kick()
  }
  return { ref, onPointerMove, onPointerLeave, onPointerDown, onPointerUp, onPointerCancel: onPointerUp }
}
