import { useEffect, useRef } from 'react'

// Magnetic wrapper: when the pointer comes within `padding` px of the element,
// the element drifts toward it (offset / strength) and springs back when it leaves.
export default function Magnet({ children, padding = 80, strength = 3, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    const el = ref.current
    let active = false
    const onMove = (e) => {
      const r = el.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2
      const near =
        Math.abs(e.clientX - cx) < r.width / 2 + padding && Math.abs(e.clientY - cy) < r.height / 2 + padding
      if (near) {
        active = true
        el.style.transition = 'transform 0.25s ease-out'
        el.style.transform = `translate3d(${(e.clientX - cx) / strength}px, ${(e.clientY - cy) / strength}px, 0)`
      } else if (active) {
        active = false
        el.style.transition = 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)'
        el.style.transform = 'translate3d(0, 0, 0)'
      }
    }
    window.addEventListener('pointermove', onMove)
    return () => window.removeEventListener('pointermove', onMove)
  }, [padding, strength])

  return (
    <span ref={ref} className={`inline-block will-change-transform ${className}`}>
      {children}
    </span>
  )
}
