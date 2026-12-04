import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { wheelItems } from '../data/heroWheel.js'

gsap.registerPlugin(ScrollTrigger)

const STEP = 360 / wheelItems.length

// Pinned hero: scrolling turns the wheel one stop per item; the active item sits at
// 9 o'clock (facing the text) and the left-hand copy swaps, each in its own font.
export default function HeroWheel() {
  const sectionRef = useRef(null)
  const wheelRef = useRef(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: `+=${(wheelItems.length - 1) * 100}%`,
        pin: true,
        scrub: 0.6,
        snap: { snapTo: 1 / (wheelItems.length - 1), duration: 0.4, ease: 'power2.inOut' },
        onUpdate: (self) => {
          const pos = self.progress * (wheelItems.length - 1)
          wheelRef.current.style.setProperty('--rot', `${-pos * STEP}deg`)
          setActive(Math.round(pos))
        },
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const item = wheelItems[active]

  return (
    <section ref={sectionRef} className="relative h-screen overflow-hidden">
      <div className="mx-auto grid h-full max-w-6xl grid-rows-[auto_1fr] items-center gap-6 px-6 pt-28 pb-10 md:grid-cols-2 md:grid-rows-1 md:pt-20">
        {/* Left: copy for the active item */}
        <div key={active} className="animate-[fadeUp_600ms_cubic-bezier(0.22,1,0.36,1)_both]">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-accent">
            {String(active + 1).padStart(2, '0')} / {String(wheelItems.length).padStart(2, '0')} · {item.label}
          </p>
          <h1 className={`${item.font} mt-4 text-5xl leading-[1.05] font-bold tracking-tight text-dark md:text-7xl`}>
            {item.title}
            <span className="block text-accent">{item.drama}</span>
          </h1>
          <p className="mt-6 max-w-md text-base text-muted md:text-lg">{item.desc}</p>
          <Link
            to={`/shop/${item.slug}`}
            className="btn-magnetic mt-8 inline-flex items-center gap-2 rounded-full bg-dark px-7 py-3.5 font-semibold text-white"
          >
            <span className="btn-slide bg-accent" />
            Shop {item.label.toLowerCase()} <ArrowRight size={18} />
          </Link>
        </div>

        {/* Right: the wheel */}
        <div className="relative grid h-full place-items-center">
          <div
            ref={wheelRef}
            className="relative aspect-square w-[min(66vw,34rem)] rounded-full border border-border"
            style={{ '--rot': '0deg', transform: 'rotate(var(--rot))' }}
          >
            <div className="absolute inset-[18%] rounded-full bg-dark/[0.03]" />
            {wheelItems.map((w, i) => {
              const angle = 180 + i * STEP
              const isActive = i === active
              return (
                <div
                  key={w.slug}
                  className="absolute top-1/2 left-1/2"
                  style={{ transform: `rotate(${angle}deg) translateX(min(33vw,17rem)) rotate(${-angle}deg)` }}
                >
                  <div
                    className={`overflow-hidden rounded-full border-4 border-bg shadow-xl transition-[width,height,opacity] duration-500 ${
                      isActive ? 'h-36 w-36 opacity-100 md:h-48 md:w-48' : 'h-20 w-20 opacity-60 md:h-28 md:w-28'
                    }`}
                    style={{ transform: 'translate(-50%,-50%) rotate(calc(var(--rot) * -1))' }}
                  >
                    <img src={w.image} alt={w.label} className="h-full w-full object-cover" />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
