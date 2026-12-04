import { useEffect, useRef } from 'react'

// Canvas particle field: slow drift plus depth-based parallax that follows the cursor.
export default function Particles({ count = 140, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let raf
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const pts = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: Math.random() * 0.8 + 0.2, // depth: nearer = bigger, brighter, more parallax
      s: Math.random() * 0.00012 + 0.00003,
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

    const draw = () => {
      mouse.x += (mouse.tx - mouse.x) * 0.05
      mouse.y += (mouse.ty - mouse.y) * 0.05
      ctx.clearRect(0, 0, w, h)
      for (const p of pts) {
        if (!reduce) p.y -= p.s * p.z * 16
        if (p.y < -0.02) p.y = 1.02
        const x = p.x * w - mouse.x * 40 * p.z
        const y = p.y * h - mouse.y * 30 * p.z
        ctx.globalAlpha = 0.15 + p.z * 0.6
        ctx.fillStyle = '#ffffff'
        ctx.beginPath()
        ctx.arc(x, y, p.z * 1.3, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    window.addEventListener('pointermove', onMove)
    raf = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
    }
  }, [count])

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />
}
