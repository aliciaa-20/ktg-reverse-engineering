import { useEffect, useRef } from 'react'

// In-site cursor: a filled dot glued to the pointer and an outer ring that chases it.
// The native cursor stays visible. Hidden on touch devices.
export default function CursorFollower() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const mouse = { x: -100, y: -100 }
    const ring = { x: -100, y: -100 }
    let raf

    const onMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      dotRef.current.style.transform = `translate(${mouse.x}px, ${mouse.y}px) translate(-50%, -50%)`
      dotRef.current.style.opacity = ringRef.current.style.opacity = 1
    }
    const onLeave = () => (dotRef.current.style.opacity = ringRef.current.style.opacity = 0)

    const tick = () => {
      ring.x += (mouse.x - ring.x) * 0.15
      ring.y += (mouse.y - ring.y) * 0.15
      ringRef.current.style.transform = `translate(${ring.x}px, ${ring.y}px) translate(-50%, -50%)`
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove)
    document.documentElement.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(tick)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] hidden [@media(pointer:fine)]:block">
      <div ref={ringRef} className="absolute top-0 left-0 h-9 w-9 rounded-full border border-accent opacity-0 transition-opacity duration-200" />
      <div ref={dotRef} className="absolute top-0 left-0 h-2 w-2 rounded-full bg-accent opacity-0 transition-opacity duration-200" />
    </div>
  )
}
