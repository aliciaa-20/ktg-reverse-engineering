// "—— LABEL" eyebrow used above section headings (accent #5e61ff, left aligned)
export default function SectionLabel({ children, className = '' }) {
  return (
    <p className={`flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-accent uppercase ${className}`}>
      <span className="h-px w-8 bg-accent" /> {children}
    </p>
  )
}
