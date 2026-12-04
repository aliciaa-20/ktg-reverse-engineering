import { Link } from 'react-router-dom'

// light = dark mark on a white navbar (Shop menu open).
// Hover: an accent fill slides up from the bottom of the N tile, and slides back down on leave.
export default function Logo({ light = false }) {
  return (
    <Link to="/" className="group/logo flex items-center gap-2" aria-label="Nexora home">
      <span
        className={`relative grid h-7 w-7 place-items-center overflow-hidden rounded-lg text-[13px] font-bold transition-colors duration-300 group-hover/logo:text-white ${
          light ? 'bg-ink text-white' : 'bg-text text-bg'
        }`}
      >
        <span
          aria-hidden="true"
          className="absolute inset-0 translate-y-full bg-accent transition-transform duration-300 ease-[var(--ease-smooth)] group-hover/logo:translate-y-0"
        />
        <span className="relative">N</span>
      </span>
      <span className="text-lg font-semibold tracking-tight">nexora</span>
    </Link>
  )
}
