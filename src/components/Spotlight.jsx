import { useLayoutEffect, useRef } from 'react'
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
  const slug = p.category === 'tv' ? '' : `?category=${p.category}`
  return (
    <article data-cursor="open" className="group relative aspect-[4/5] w-[78vw] shrink-0 overflow-hidden rounded-card bg-surface md:aspect-auto md:h-[64vh] md:w-[36vw]">
      <img src={p.image} alt={p.name} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-smooth)] group-hover:scale-[1.04]" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent" />
      <div className="absolute inset-x-0 top-0 flex items-start justify-between p-5 md:p-6">
        <span className="font-mono text-[10px] text-white/70">{String(index + 1).padStart(2, '0')}</span>
        {/* liquid-glass pill */}
        <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-white uppercase shadow-[inset_0_1px_0_rgb(255_255_255_/_0.35),0_8px_24px_rgb(0_0_0_/_0.25)] backdrop-blur-xl backdrop-saturate-150">
          {categoryName(p.category)}
        </span>
      </div>
      <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
        <p className="font-mono text-[10px] tracking-[0.2em] text-white/70 uppercase">{p.brand}</p>
        <h3 className="mt-1 text-3xl font-semibold tracking-tightest text-white md:text-5xl">{p.name}</h3>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {p.specs.map((s) => (
            <li key={s} className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] text-white/80 backdrop-blur-sm">{s}</li>
          ))}
        </ul>
        <div className="mt-5 flex items-center justify-between">
          <p className="text-xl font-semibold tracking-tight text-white md:text-2xl">{formatPrice(p.price)}</p>
          <Link
            to={`/shop${slug}`}
            aria-label={`View ${p.name}`}
            className="grid h-11 w-11 place-items-center rounded-full bg-white text-ink transition-transform duration-200 group-hover:translate-x-0.5 active:scale-[0.97]"
          >
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  )
}

// Pinned on desktop: the whole strip (intro column + cards) slides left as you scroll down,
// and back as you scroll up; a bar along the bottom shows progress.
export default function Spotlight() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)
  const barRef = useRef(null)

  // layout effect: GSAP must unpin (remove its pin-spacer) before React removes the DOM
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(min-width: 768px)', () => {
      const track = trackRef.current
      const distance = () => Math.max(track.scrollWidth - window.innerWidth, 0)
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
          onUpdate: (self) => (barRef.current.style.transform = `scaleX(${self.progress})`),
        },
      })
    })
    return () => mm.revert()
  }, [])

  return (
    // wrapper div: GSAP inserts its pin-spacer inside it, so React only ever removes a node it owns
    <div>
    <section ref={sectionRef} className="relative overflow-hidden bg-bg text-text md:h-screen">
      <div className="overflow-x-auto md:h-full md:overflow-visible">
        <div ref={trackRef} className="flex h-full w-max items-center gap-6 px-5 py-20 will-change-transform md:px-8 md:py-0">
          {/* intro column travels with the cards */}
          <div className="flex w-[78vw] shrink-0 flex-col justify-between self-stretch md:h-[64vh] md:w-[30vw] md:self-center md:pr-10">
            <div>
              <SectionLabel>Spotlight</SectionLabel>
              <h2 className="mt-4 text-5xl font-semibold tracking-tightest md:text-6xl">
                Built to be <span className="font-drama font-normal tracking-normal text-[#b3b5ff] italic">held.</span>
              </h2>
            </div>
            <p className="mt-6 max-w-xs text-sm text-muted">
              The devices our team reaches for first. Scroll to move through them — each opens with full specs and live stock.
            </p>
          </div>
          {items.map((p, i) => (
            <SpotlightCard key={p.id} p={p} index={i} />
          ))}
        </div>
      </div>

      {/* purple progress bar just under the cards (cards are 64vh tall, centred) */}
      <div aria-hidden="true" className="absolute top-[calc(50%+32vh+2rem)] right-8 left-8 hidden h-0.5 rounded-full bg-white/10 md:block">
        <div ref={barRef} className="h-full origin-left rounded-full bg-accent" style={{ transform: 'scaleX(0)' }} />
      </div>
    </section>
    </div>
  )
}
