import Sparkle from './Sparkle.jsx'

const perks = [
  'Free express delivery over ₹5,000',
  '7-day replacement',
  'Genuine serial numbers',
  'No-cost EMI on cards',
  'Ships in 24 hours',
  'Sealed manufacturer warranty',
]

function Row({ reverse, muted }) {
  const items = [...perks, ...perks] // doubled for a seamless loop
  return (
    <div className="flex overflow-hidden">
      <ul
        className="flex shrink-0 gap-10 pr-10 whitespace-nowrap"
        style={{ animation: `${reverse ? 'marquee-right' : 'marquee-left'} 40s linear infinite` }}
      >
        {items.map((p, i) => (
          <li key={i} className={`flex items-center gap-10 text-2xl font-semibold tracking-tightest md:text-[2rem] ${muted ? 'text-ink-muted' : 'text-ink'}`}>
            {p}
            <Sparkle className="text-accent" />
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function PerksMarquee() {
  return (
    <section className="space-y-3 border-b border-black/5 bg-paper py-6">
      <Row />
      <Row reverse muted />
    </section>
  )
}
