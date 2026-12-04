// Thin four-pointed star (separator in the perks marquee)
export default function Sparkle({ size = 16, className = '' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={`shrink-0 ${className}`}>
      <path d="M12 0Q12.9 11.1 21 12Q12.9 12.9 12 24Q11.1 12.9 3 12Q11.1 11.1 12 0Z" fill="currentColor" />
    </svg>
  )
}
