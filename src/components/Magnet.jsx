import { useEffect, useRef } from 'react'
import { stepSpring, atRest, frameDt } from '../lib/spring.js'
import { prefersReducedMotion } from '../lib/motion.js'

// Magnetic wrapper: when the pointer comes within `padding` px, the element is pulled
// gently toward it (offset / strength) and springs back when the pointer leaves.
// Its resting position is cached (re-measured only after scroll/resize), so moving the
// mouse never forces a layout read.
export default function Magnet({ children, padding = 70, strength = 5, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || prefersReducedMotion()) return
    const el = ref.current
    const sx = { x: 0, v: 0 }
    const sy = { x: 0, v: 0 }
    const target = { x: 0, y: 0 }
    let rect = null
    let raf = 0
    let last = 0

    const measure = () => {
      const r = el.getBoundingClientRect()
      // remove our own offset so we cache the resting position
      rect = { cx: r.left + r.width / 2 - sx.x, cy: r.top + r.height / 2 - sy.x, hw: r.width / 2, hh: r.height / 2 }
    }
    const invalidate = () => (rect = null)

    const frame = (now) => {
      const dt = frameDt(now, last || now)
      last = now
      stepSpring(sx, target.x, dt, 0.35, 1)
      stepSpring(sy, target.y, dt, 0.35, 1)
      el.style.transform = `translate3d(${sx.x.toFixed(2)}px, ${sy.x.toFixed(2)}px, 0)`
      if (atRest(sx, target.x, 0.05) && atRest(sy, target.y, 0.05)) {
        raf = 0
        return
      }
      raf = requestAnimationFrame(frame)
    }
    const kick = () => {
      if (!raf) {
        last = 0
        raf = requestAnimationFrame(frame)
      }
    }

    const onMove = (e) => {
      if (!rect) measure()
      const dx = e.clientX - rect.cx
      const dy = e.clientY - rect.cy
      const near = Math.abs(dx) < rect.hw + padding && Math.abs(dy) < rect.hh + padding
      const nx = near ? dx / strength : 0
      const ny = near ? dy / strength : 0
      if (nx !== target.x || ny !== target.y) {
        target.x = nx
        target.y = ny
        kick()
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('scroll', invalidate, { passive: true })
    window.addEventListener('resize', invalidate)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('scroll', invalidate)
      window.removeEventListener('resize', invalidate)
    }
  }, [padding, strength])

  return (
    <span ref={ref} className={`inline-block ${className}`}>
      {children}
    </span>
  )
}
