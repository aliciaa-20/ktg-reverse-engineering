import { useState } from 'react'
import { X } from 'lucide-react'

export default function AnnouncementBar() {
  const [open, setOpen] = useState(true)
  if (!open) return null
  return (
    <div className="relative z-50 flex h-8 items-center justify-center border-b border-line bg-bg px-10 font-mono text-[11px] text-muted">
      <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent" />
      Welcome to NEXORA — UI Reverse Engineering Challenge. Good luck!
      <button aria-label="Dismiss" onClick={() => setOpen(false)} className="absolute right-3 p-1 transition-transform duration-100 hover:text-text active:scale-90">
        <X size={14} />
      </button>
    </div>
  )
}
