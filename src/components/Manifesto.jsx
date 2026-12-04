import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import SectionLabel from './SectionLabel.jsx'

gsap.registerPlugin(ScrollTrigger)

const text =
  'We carry fewer devices than a marketplace — on purpose. Every one is sourced from the brand, checked against its serial, and shipped sealed with the full warranty. Less scrolling. More certainty.'

// TODO(spec): confirm stat captions (small text under each number)
const stats = [
  { value: 24, suffix: '', label: 'Flagship devices in stock' },
  { value: 6, suffix: '', label: 'Curated categories' },
  { value: 24, suffix: 'h', label: 'Dispatch window' },
  { value: 7, suffix: '-day', label: 'Replacement guarantee' },
]

function CountUp({ value, suffix }) {
  const ref = useRef(null)
  const [n, setN] = useState(0)
  useEffect(() => {
    const obj = { v: 0 }
    const st = ScrollTrigger.create({
      trigger: ref.current,
      start: 'top 85%',
      once: true,
      onEnter: () => gsap.to(obj, { v: value, duration: 1.2, ease: 'power2.out', onUpdate: () => setN(Math.round(obj.v)) }),
    })
    return () => st.kill()
  }, [value])
  return <span ref={ref}>{n}{suffix}</span>
}

export default function Manifesto() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.manifesto-word',
        { color: '#c4c4cc' },
        {
          color: '#0b0b0f',
          stagger: 0.05,
          ease: 'none',
          scrollTrigger: { trigger: '.manifesto-text', start: 'top 80%', end: 'bottom 45%', scrub: true },
        },
      )
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="bg-paper px-5 py-28 text-ink md:px-8 md:py-36">
      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
        <SectionLabel className="self-start pt-3">Why Nexora</SectionLabel>
        <div>
          <p className="manifesto-text text-3xl leading-[1.1] font-semibold tracking-tightest md:text-[2.75rem]">
            {text.split(' ').map((w, i) => (
              <span key={i} className="manifesto-word">{w} </span>
            ))}
          </p>
          {/* divider between the statement and the metrics; dividers between each metric */}
          <dl className="mt-14 grid grid-cols-2 border-t border-black/10 md:grid-cols-4">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`pt-8 pb-2 ${i > 0 ? 'md:border-l md:border-black/10 md:pl-8' : ''} ${i % 2 === 1 ? 'border-l border-black/10 pl-6 md:pl-8' : ''}`}
              >
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-4xl font-semibold tracking-tightest md:text-5xl">
                  <CountUp value={s.value} suffix={s.suffix} />
                </dd>
                <dd className="mt-2 text-xs text-ink-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
