import { Link } from 'react-router-dom'
import SectionLabel from './SectionLabel.jsx'

const brands = ['Sony', 'Dell', 'Apple', 'Samsung', 'Google', 'OnePlus', 'Bose', 'Anker']

// Big outlined brand names drifting in a slow marquee (pauses on hover);
// the hovered brand fills in solid. Clicking filters the shop by brand.
export default function Partners() {
  const row = [...brands, ...brands]
  return (
    <section className="overflow-hidden bg-paper py-20 md:py-36">
      <div className="flex items-end justify-between px-5 md:px-8">
        <SectionLabel>Authorised partners</SectionLabel>
        <p className="hidden text-xs text-ink-muted md:block">Tap a brand to filter the catalogue</p>
      </div>
      <div className="group/marquee mt-8 flex">
        <ul
          // animation lives in a class: an inline `animation` would override the hover pause
          className="flex shrink-0 animate-[marquee-left_45s_linear_infinite] items-center gap-10 pr-10 group-hover/marquee:[animation-play-state:paused] md:gap-14 md:pr-14"
        >
          {row.map((b, i) => (
            <li key={i} className="flex items-center gap-10 md:gap-14">
              <Link
                to={`/shop?brand=${b.toLowerCase()}`}
                className="text-6xl font-semibold tracking-tightest text-transparent transition-colors duration-300 [-webkit-text-stroke:1px_rgb(11_11_15_/_0.3)] hover:text-ink hover:[-webkit-text-stroke:1px_transparent] md:text-8xl"
              >
                {b}
              </Link>
              <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
