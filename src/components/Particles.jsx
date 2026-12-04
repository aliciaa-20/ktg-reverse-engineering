import { useEffect, useRef } from 'react'
import { frameDt } from '../lib/spring.js'

// Canvas particle field: slow drift plus depth-based parallax that follows the cursor.
// Pauses when off-screen or the tab is hidden; fewer particles on small screens.
export default function Particles({ className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const count = window.innerWidth < 768 ? 60 : 130
    let w = 0
    let h = 0
    let raf = 0
    let last = 0
    let visible = true
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }

    const pts = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: Math.random() * 0.8 + 0.2, // depth: nearer = bigger, brighter, more parallax
      s: Math.random() * 0.006 + 0.002, // drift, screen-heights per second
    }))

    const resize = () => {
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    const onMove = (e) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1
      mouse.ty = (e.clientY / window.innerHeight) * 2 - 1
    }

    const draw = (now) => {
      const dt = frameDt(now, last || now)
      last = now
      const k = 1 - Math.pow(1 - 0.05, dt * 60)
      mouse.x += (mouse.tx - mouse.x) * k
      mouse.y += (mouse.ty - mouse.y) * k
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = '#ffffff'
      for (const p of pts) {
        p.y -= p.s * p.z * dt
        if (p.y < -0.02) p.y = 1.02
        ctx.globalAlpha = 0.15 + p.z * 0.6
        ctx.beginPath()
        ctx.arc(p.x * w - mouse.x * 40 * p.z, p.y * h - mouse.y * 30 * p.z, p.z * 1.3, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }

    const start = () => {
      if (raf || !visible || document.hidden) return
      last = 0
      raf = requestAnimationFrame(draw)
    }
    const stop = () => {
      cancelAnimationFrame(raf)
      raf = 0
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      visible ? start() : stop()
    })
    const onVisibility = () => (document.hidden ? stop() : start())

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    io.observe(canvas)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('visibilitychange', onVisibility)
    start()
    return () => {
      stop()
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />
}
