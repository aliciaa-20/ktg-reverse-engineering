import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUp, Check, MapPin, Phone, Mail } from 'lucide-react'
import { categories } from '../data/products.js'
import SectionLabel from './SectionLabel.jsx'
import Magnet from './Magnet.jsx'

const columns = [
  { title: 'Shop', links: categories.map((c) => ({ label: c.name, to: `/shop?category=${c.slug}` })) },
  {
    title: 'Account',
    // TODO(spec): no profile or orders pages; they go to sign in
    links: [
      { label: 'Profile', to: '/login' },
      { label: 'Orders', to: '/login' },
      { label: 'Wishlist', to: '/wishlist' },
      { label: 'Cart', to: '/cart' },
      { label: 'Sign in', to: '/login' },
      { label: 'Create account', to: '/register' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', to: '#' },
      { label: 'Contact', to: '#' },
      { label: 'FAQ', to: '#' },
      { label: 'Offers', to: '/offers' },
    ],
  },
]

// Simple brand marks (lucide no longer ships brand icons)
const socials = [
  { label: 'X', path: 'M4 4l16 16M20 4L4 20' },
  { label: 'Instagram', path: 'M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zm5 5a4 4 0 100 8 4 4 0 000-8zm5.5-1.5h.01' },
  { label: 'YouTube', path: 'M3 8a3 3 0 013-3h12a3 3 0 013 3v8a3 3 0 01-3 3H6a3 3 0 01-3-3zm7 1v6l5-3z' },
  { label: 'LinkedIn', path: 'M4 9h3v11H4zM5.5 4a1.5 1.5 0 110 3 1.5 1.5 0 010-3zM10 9h3v1.5c.6-1 1.8-1.7 3.2-1.7 2.5 0 3.8 1.6 3.8 4.4V20h-3v-6.3c0-1.4-.6-2.2-1.8-2.2-1.3 0-2.2.9-2.2 2.4V20h-3z' },
]

function Newsletter() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState('idle') // idle | error | done
  const submit = (e) => {
    e.preventDefault()
    setState(/^\S+@\S+\.\S+$/.test(email) ? 'done' : 'error')
  }
  return (
    <form onSubmit={submit} noValidate>
      <div className={`flex items-center border-b pb-3 transition-colors ${state === 'error' ? 'border-red-400' : 'border-line focus-within:border-text'}`}>
        <input
          type="email"
          value={email}
          onChange={(e) => { setEmail(e.target.value); setState('idle') }}
          placeholder="you@domain.com"
          aria-label="Email address"
          className="flex-1 bg-transparent text-lg text-text outline-none placeholder:text-muted"
        />
        <Magnet padding={50}>
        <button
          type="submit"
          aria-label="Subscribe"
          className="grid h-10 w-10 place-items-center rounded-full bg-text text-bg transition-transform hover:scale-105 active:scale-95"
        >
          {state === 'done' ? <Check size={16} /> : <ArrowRight size={16} />}
        </button>
        </Magnet>
      </div>
      <p className={`mt-3 text-xs ${state === 'error' ? 'text-red-400' : 'text-muted'}`}>
        {state === 'error'
          ? 'Enter a valid email address.'
          : state === 'done'
            ? "You're in. See you next week."
            : 'New launches, restocks and the occasional honest “skip this one”. Unsubscribe any time.'}
      </p>
    </form>
  )
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-bg text-text">
      <div aria-hidden="true" className="h-px bg-brand-gradient shadow-[0_0_14px_rgb(179_181_255_/_0.7)]" />
      <div className="px-5 pt-20 md:px-8">
        <div className="grid gap-10 border-b border-line pb-16 md:grid-cols-2">
          <div>
            <SectionLabel>The drop {/* TODO(spec): label text */}</SectionLabel>
            <h2 className="mt-5 text-4xl leading-tight font-semibold tracking-tightest md:text-5xl">
              One email a week.
              <span className="block font-drama font-normal tracking-normal text-muted italic">Only when it's worth it.</span>
            </h2>
          </div>
          <div className="md:pt-12">
            <Newsletter />
          </div>
        </div>

        <div className="grid gap-10 py-16 sm:grid-cols-2 md:grid-cols-4">
          <div className="space-y-2.5 text-xs text-text/85">
            <p className="flex items-center gap-2"><MapPin size={13} className="text-accent" /> NEXORA HQ, Koramangala, Bangalore 560034</p>
            <p className="flex items-center gap-2"><Phone size={13} className="text-accent" /> +91 1800-NEXORA</p>
            <p className="flex items-center gap-2"><Mail size={13} className="text-accent" /> support@nexora.com</p>
            <div className="flex gap-4 pt-3">
              {socials.map((s) => (
                <a key={s.label} href="#" aria-label={s.label} className="text-muted transition-colors hover:text-text">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <p className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">{col.title}</p>
              <ul className="mt-4 space-y-2.5 text-sm">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-text/85 transition-colors hover:text-accent">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Giant wordmark */}
      <p
        aria-hidden="true"
        className="text-center text-[21vw] leading-[0.85] font-semibold tracking-tightest select-none"
        style={{
          // diagonal gradient: bright white top-left -> lavender-grey -> dark, fading out at the bottom
          backgroundImage: 'linear-gradient(160deg, #ffffff 18%, #c9c9e8 45%, #7c7c96 70%, #2c2c38 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
          maskImage: 'linear-gradient(to bottom, black 45%, rgb(0 0 0 / 0.15) 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 45%, rgb(0 0 0 / 0.15) 100%)',
        }}
      >
        nexora
      </p>

      <div className="mx-5 flex items-center justify-between border-t border-line py-6 font-mono text-[11px] tracking-[0.2em] text-muted uppercase md:mx-8">
        <p>© 2026 Nexora Technologies Pvt. Ltd.</p>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-1.5 tracking-[0.2em] uppercase transition-[color,transform] duration-100 hover:text-text active:scale-[0.97]"
        >
          Back to top <ArrowUp size={12} />
        </button>
      </div>
    </footer>
  )
}
