import { Link } from 'react-router-dom'

// light = dark mark on a white navbar (Shop menu open)
export default function Logo({ light = false }) {
  return (
    <Link to="/" className="flex items-center gap-2" aria-label="Nexora home">
      <span
        className={`grid h-7 w-7 place-items-center rounded-lg text-[13px] font-bold ${light ? 'bg-ink text-white' : 'bg-text text-bg'}`}
      >
        N
      </span>
      <span className="text-lg font-semibold tracking-tight">nexora</span>
    </Link>
  )
}
