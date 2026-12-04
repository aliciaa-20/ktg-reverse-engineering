import { Link } from 'react-router-dom'

export default function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2" aria-label="Nexora home">
      <span className="grid h-7 w-7 place-items-center rounded-full bg-text text-[13px] font-bold text-bg">N</span>
      <span className="text-lg font-semibold tracking-tight text-text">nexora</span>
    </Link>
  )
}
