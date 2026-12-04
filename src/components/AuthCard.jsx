// Shared by the sign-in and register pages: centred card with the "N" tile, title and subtitle,
// plus the icon input field both forms use.
export function AuthCard({ title, subtitle, children }) {
  return (
    <section className="-mt-16 flex min-h-screen items-center justify-center bg-paper px-5 pt-28 pb-20">
      <div className="w-full max-w-md animate-[fadeUp_500ms_var(--ease-smooth)_both] rounded-[1.75rem] border border-black/5 bg-white p-7 text-ink shadow-[0_24px_60px_-30px_rgb(11_11_15_/_0.25)] md:p-9">
        <div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-accent to-[#7b7eff] text-lg font-bold text-white shadow-[0_8px_20px_-6px_var(--color-accent)]">
          N
        </div>
        <h1 className="mt-4 text-center text-2xl font-bold tracking-tight">{title}</h1>
        <p className="mt-1 text-center text-sm text-ink/60">{subtitle}</p>
        <div className="mt-8">{children}</div>
      </div>
    </section>
  )
}

export function Field({ label, icon: Icon, aside, id, ...input }) {
  return (
    <div className="mb-5">
      <div className="mb-2 flex items-center justify-between">
        <label htmlFor={id} className="text-sm font-semibold text-ink/80">
          {label}
        </label>
        {aside}
      </div>
      <div className="flex items-center gap-2.5 rounded-xl border border-black/10 bg-paper/60 px-3.5 transition-colors focus-within:border-accent focus-within:bg-white">
        <Icon size={16} className="shrink-0 text-ink/50" aria-hidden="true" />
        <input id={id} className="h-12 w-full bg-transparent text-sm placeholder:text-ink/40 focus:outline-none" {...input} />
      </div>
    </div>
  )
}

export function SubmitButton({ children, icon: Icon }) {
  return (
    <button
      type="submit"
      className="mt-2 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-accent text-sm font-semibold text-white shadow-[0_10px_24px_-10px_var(--color-accent)] transition hover:brightness-110 active:scale-[0.98]"
    >
      {children} {Icon && <Icon size={16} />}
    </button>
  )
}
