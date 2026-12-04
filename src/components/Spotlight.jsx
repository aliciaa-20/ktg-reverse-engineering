import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { byTag, formatPrice, categoryName } from '../data/products.js'
import SectionLabel from './SectionLabel.jsx'

gsap.registerPlugin(ScrollTrigger)

// Spotlight order as described: iPhone, MacBook, iPad Pro, Sony LED, Sony WH-1000XM5, Apple Watch S10
const ORDER = ['iphone-16-pro-max', 'macbook-pro-16', 'ipad-pro-m4', 'sony-bravia-7', 'sony-wh-1000xm5', 'apple-watch-s10']
const items = ORDER.map((id) => byTag('spotlight').find((p) => p.id === id)).filter(Boolean)

function SpotlightCard({ p, index }) {
  const slug = p.category === 'tv' ? '' : `/${p.category}`
  return (
    <article className="group relative h-[min(34rem,70vh)] w-[min(24rem,80vw)] shrink-0 overflow-hidden rounded-card bg-surface">
      <img src={p.image} alt={p.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-smooth)] group-hover:scale-[1.04]" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5">
        <span className="font-mono text-[10px] text-white/70">{String(index + 1).padStart(2, '0')}</span>
        <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[10px] tracking-[0.2em] text-white uppercase backdrop-blur-md">
          {categoryName(p.category)}
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5">
        <p className="font-mono text-[10px] tracking-[0.2em] text-white/70 uppercase">{p.brand}</p>
        <h3 className="mt-1 text-3xl font-semibold tracking-tightest text-white md:text-4xl">{p.name}</h3>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {p.specs.map((s) => (
            <li key={s} className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] text-white/80">{s}</li>
          ))}
        </ul>
        <div className="mt-5 flex items-center justify-between">
          <p className="text-xl font-semibold tracking-tight text-white">{formatPrice(p.price)}</p>
          <Link
            to={`/shop${slug}`}
            aria-label={`View ${p.name}`}
            className="grid h-10 w-10 place-items-center rounded-full bg-white text-ink transition-transform duration-200 group-hover:translate-x-0.5 active:scale-[0.97]"
          >
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  )
}

// Pinned on desktop: scrolling down slides the cards forward (1 -> 6), scrolling up slides them back.
export default function Spotlight() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px)', () => {
      const track = trackRef.current
      const distance = () => Math.max(track.scrollWidth - track.parentElement.clientWidth, 0)
      gsap.to(track, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-bg text-text md:h-screen">
      <div className="grid h-full gap-10 px-5 py-20 md:grid-cols-[30%_minmax(0,1fr)] md:px-8 md:py-24">
        <div className="flex flex-col justify-between">
          <div>
            <SectionLabel>Spotlight</SectionLabel>
            <h2 className="mt-4 text-5xl font-semibold tracking-tightest md:text-6xl">
              Built to be <span className="font-drama font-normal tracking-normal text-[#b3b5ff] italic">held.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm text-muted">
            The devices our team reaches for first. Scroll to move through them — each opens with full specs and live stock.
          </p>
        </div>

        {/* track: scroll-driven on desktop, swipeable on mobile */}
        <div className="-mx-5 overflow-x-auto px-5 md:mx-0 md:overflow-hidden md:rounded-card md:px-0">
          <div ref={trackRef} className="flex h-full items-center gap-5 will-change-transform">
            {items.map((p, i) => (
              <SpotlightCard key={p.id} p={p} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
