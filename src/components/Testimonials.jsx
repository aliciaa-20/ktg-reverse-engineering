import { useState } from 'react'
import SectionLabel from './SectionLabel.jsx'

const customers = [
  {
    name: 'Priya Mehta',
    bought: 'Bought Sony WH-1000XM6',
    quote: "Ordered the XM6 at 11pm, it was on my desk before lunch the next day. Seal intact, serial matched Sony's site.",
  },
  {
    name: 'Arjun Sharma',
    bought: 'Bought MacBook Pro M4',
    quote: 'I asked support whether the M4 Max was overkill for Lightroom. They talked me down to the Pro and saved me forty thousand.',
  },
  {
    name: 'Rahul Verma',
    bought: 'Bought Apple Watch Series 10',
    quote: "My watch strap arrived scratched. Replacement shipped the same afternoon — I didn't even have to send a photo twice.",
  },
]

// Pick a customer on the left (hover or click); their quote swaps in on the right.
export default function Testimonials() {
  const [active, setActive] = useState(2)
  const c = customers[active]

  return (
    <section className="bg-paper px-5 py-20 md:px-8 md:py-36">
      <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
        <div>
          <SectionLabel>Customers</SectionLabel>
          <ul className="mt-6 space-y-3">
            {customers.map((p, i) => (
              <li key={p.name}>
                <button
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={i === active}
                  className={`flex items-center gap-3 text-sm transition-colors ${i === active ? 'text-ink' : 'text-ink-muted hover:text-ink'}`}
                >
                  <span
                    className={`grid h-8 w-8 place-items-center rounded-full text-xs font-semibold text-white transition-colors duration-300 ${
                      i === active ? 'bg-ink' : 'bg-ink-muted/70'
                    }`}
                  >
                    {p.name[0]}
                  </span>
                  {p.name}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <figure key={active} className="animate-[text-swap_450ms_var(--ease-smooth)_both]">
          <svg aria-hidden="true" width="44" height="36" viewBox="0 0 44 36" fill="none" className="text-accent">
            {/* outlined "99"-style closing quote */}
            <path
              d="M4 4h12v12c0 8-4 14-12 16M26 4h12v12c0 8-4 14-12 16"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <blockquote className="mt-2 max-w-4xl text-3xl leading-[1.1] font-semibold tracking-tightest text-ink md:text-[2.75rem]">
            {c.quote}
          </blockquote>
          <figcaption className="mt-6 flex items-center gap-3 text-xs">
            <span className="h-px w-8 bg-ink-muted" />
            <span className="font-medium text-ink">{c.name}</span>
            <span className="font-mono tracking-[0.2em] text-ink-muted uppercase">{c.bought}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
