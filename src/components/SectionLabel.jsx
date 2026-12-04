// "—— LABEL" eyebrow used above section headings. tone: 'accent' (#5e61ff, default) or 'light' (on dark cards)
export default function SectionLabel({ children, tone = 'accent', className = '' }) {
  const color = tone === 'light' ? 'text-white/60' : 'text-accent'
  const line = tone === 'light' ? 'bg-white/40' : 'bg-accent'
  return (
    <p className={`flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] uppercase ${color} ${className}`}>
      <span className={`h-px w-8 ${line}`} /> {children}
    </p>
  )
}
