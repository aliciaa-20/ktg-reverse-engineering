const perks = [
  'Free express delivery over ₹5,000',
  '7-day replacement',
  'Genuine serial numbers',
  'No-cost EMI on cards',
  'Ships in 24 hours',
  'Sealed manufacturer warranty',
]

// Four-pointed sparkle separator
function Sparkle() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0 text-accent">
      <path d="M12 0c.7 6.4 5.6 11.3 12 12-6.4.7-11.3 5.6-12 12-.7-6.4-5.6-11.3-12-12C6.4 11.3 11.3 6.4 12 0z" fill="currentColor" />
    </svg>
  )
}

function Row({ reverse, muted }) {
  const items = [...perks, ...perks] // doubled for a seamless loop
  return (
    <div className="flex overflow-hidden">
      <ul
        className="flex shrink-0 gap-10 pr-10 whitespace-nowrap"
        style={{ animation: `${reverse ? 'marquee-right' : 'marquee-left'} 40s linear infinite` }}
      >
        {items.map((p, i) => (
          <li key={i} className={`flex items-center gap-10 text-xl tracking-tight md:text-2xl ${muted ? 'text-ink-muted' : 'text-ink'}`}>
            {p}
            <Sparkle />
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
