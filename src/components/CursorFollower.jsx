import { useEffect, useRef } from 'react'

// In-site cursor: a filled dot glued to the pointer and an outer ring that chases it.
// Over [data-cursor="<word>"] the ring grows into a filled accent circle showing that word
// (departments: explore, The Edit: view, Spotlight: open) and the dot hides. Native cursor stays visible.
export default function CursorFollower() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const labelRef = useRef(null)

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
      // any element with data-cursor="<word>" grows the ring into a filled circle showing that word
      const label = e.target.closest?.('[data-cursor]')?.dataset.cursor || ''
      if (label) labelRef.current.textContent = label
      ringRef.current.dataset.explore = !!label
      dotRef.current.dataset.explore = !!label
    }
    const onLeave = () => (dotRef.current.style.opacity = ringRef.current.style.opacity = 0)

    let last = 0
    const tick = (now) => {
      // time-based chase so the ring feels the same at 60 Hz and 120 Hz
      const dt = Math.min((now - (last || now)) / 1000, 1 / 30)
      last = now
      const k = 1 - Math.pow(1 - 0.15, dt * 60)
      ring.x += (mouse.x - ring.x) * k
      ring.y += (mouse.y - ring.y) * k
      ringRef.current.style.transform = `translate(${ring.x}px, ${ring.y}px) translate(-50%, -50%)`
      raf = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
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
      <div
        ref={ringRef}
        data-explore="false"
        className="group absolute top-0 left-0 grid h-9 w-9 place-items-center rounded-full border border-accent opacity-0 transition-[width,height,background-color,opacity] duration-300 ease-[var(--ease-smooth)] data-[explore=true]:h-20 data-[explore=true]:w-20 data-[explore=true]:bg-accent"
      >
        <span
          ref={labelRef}
          className="font-mono text-[10px] font-medium tracking-wider text-white uppercase opacity-0 transition-opacity duration-200 group-data-[explore=true]:opacity-100"
        />
      </div>
      <div
        ref={dotRef}
        data-explore="false"
        className="absolute top-0 left-0 h-2 w-2 rounded-full bg-accent opacity-0 transition-opacity duration-200 data-[explore=true]:!opacity-0"
      />
    </div>
  )
}
