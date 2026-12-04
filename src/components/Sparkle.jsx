// Four-pointed "shuriken" star (separator in the perks marquee): straight edges run from
// needle tips into a small solid core; the vertical points are longer than the horizontal ones.
export default function Sparkle({ size = 22, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d="M12 0 L13.7 10.3 L21.5 12 L13.7 13.7 L12 24 L10.3 13.7 L2.5 12 L10.3 10.3 Z" fill="currentColor" />
    </svg>
  )
}
