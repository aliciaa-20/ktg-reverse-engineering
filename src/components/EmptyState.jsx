import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

// Centred icon + title + text + action, used by the empty cart and the wishlist states.
export default function EmptyState({ icon: Icon, iconClass = '', title, text, children }) {
  return (
    <section className="-mt-16 flex min-h-[80vh] flex-col items-center justify-center bg-white px-5 pt-28 pb-20 text-center text-ink">
      <span className={`grid h-20 w-20 animate-[fadeUp_500ms_var(--ease-smooth)_both] place-items-center rounded-full ${iconClass}`}>
        <Icon size={iconClass ? 32 : 56} strokeWidth={iconClass ? 2 : 1.5} className="text-accent" />
      </span>
      <h1 className="mt-5 text-2xl font-bold tracking-tight md:text-3xl">{title}</h1>
      <p className="mt-2 max-w-md text-sm text-ink/60 md:text-base">{text}</p>
      <div className="mt-7">{children}</div>
    </section>
  )
}

export function ExploreButton() {
  return (
    <Link
      to="/shop"
      className="inline-flex items-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_var(--color-accent)] transition hover:brightness-110 active:scale-[0.97]"
    >
      Explore Catalogue <ArrowRight size={16} />
    </Link>
  )
}
