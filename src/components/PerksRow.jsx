import { ShieldCheck, Truck, RotateCcw, LifeBuoy } from 'lucide-react'

const perks = [
  { icon: ShieldCheck, title: 'Sealed & genuine', text: 'Brand-sourced stock with serials you can verify with the manufacturer.' },
  { icon: Truck, title: 'Express by default', text: 'Free next-day delivery in metros on orders above ₹5,000.' },
  { icon: RotateCcw, title: '7-day replacement', text: 'Dead on arrival or damaged in transit? We swap it, no questions.' },
  { icon: LifeBuoy, title: 'Humans on call', text: 'Real specialists, 24/7, who can tell you which model to skip.' },
]

export default function PerksRow() {
  return (
    <section className="bg-paper px-5 pb-16 md:px-8 md:pb-24">
      <ul className="group/perks grid overflow-hidden rounded-card border border-black/10 bg-white/60 sm:grid-cols-2 lg:grid-cols-4">
        {perks.map(({ icon: Icon, title, text }, i) => (
          <li
            key={title}
            className={`group p-6 transition-colors hover:bg-white md:p-8 ${i > 0 ? 'border-t border-black/10 sm:border-t-0 lg:border-l' : ''} ${i === 1 || i === 3 ? 'sm:border-l' : ''} ${i >= 2 ? 'sm:border-t lg:border-t-0' : ''}`}
          >
            <span className="grid h-9 w-9 place-items-center rounded-full border border-black/10 text-ink transition-[color,background-color,border-color,transform] duration-700 ease-[var(--ease-smooth)] group-hover/perks:rotate-[360deg] group-hover:border-accent group-hover:bg-accent group-hover:text-white">
              <Icon size={16} />
            </span>
            <h3 className="mt-6 text-lg font-semibold tracking-tight text-ink">{title}</h3>
            <p className="mt-2 text-sm text-ink-muted">{text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
