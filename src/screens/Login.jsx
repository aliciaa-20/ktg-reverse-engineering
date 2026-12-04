import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { Mail, Lock, ArrowRight, Check } from 'lucide-react'
import { AuthCard, Field, SubmitButton } from '../components/AuthCard.jsx'
import { useShop } from '../store/ShopContext.jsx'

// Sign in (/login). ?next= sends the user back where they came from (wishlist, checkout).
// "Forgot Password?" opens a small Reset Password dialog.

function ResetDialog({ onClose }) {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const send = (e) => {
    e.preventDefault()
    if (/^\S+@\S+\.\S+$/.test(email)) setSent(true)
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/40 px-5 backdrop-blur-[2px] solid-chrome:bg-black/60 solid-chrome:backdrop-blur-none" onClick={onClose}>
      <form
        role="dialog"
        aria-modal="true"
        aria-labelledby="reset-title"
        onSubmit={send}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.key === 'Escape' && onClose()}
        className="w-full max-w-sm animate-[fadeUp_300ms_var(--ease-smooth)_both] rounded-2xl bg-white p-6 text-ink shadow-2xl"
      >
        <h2 id="reset-title" className="text-lg font-semibold">Reset Password</h2>
        {sent ? (
          <p className="mt-3 flex items-start gap-2 text-sm text-success">
            <Check size={16} className="mt-0.5 shrink-0" /> If {email} is registered, a recovery link is on its way.
          </p>
        ) : (
          <>
            <p className="mt-2 text-sm text-ink/60">Enter your registered email to receive a password recovery link.</p>
            <input
              autoFocus
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@domain.com"
              aria-label="Email address"
              className="mt-4 h-11 w-full rounded-xl border border-black/10 bg-paper/60 px-3.5 text-sm focus:border-accent focus:outline-none"
            />
          </>
        )}
        <div className="mt-5 flex justify-end gap-2">
          <button type="button" onClick={onClose} className="rounded-full px-4 py-2 text-sm font-medium text-ink/70 transition-transform duration-100 hover:bg-paper active:scale-95">
            {sent ? 'Close' : 'Cancel'}
          </button>
          {!sent && (
            <button type="submit" className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white active:scale-95">
              Send Link
            </button>
          )}
        </div>
      </form>
    </div>
  )
}

export default function Login() {
  const { signIn } = useShop()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [resetOpen, setResetOpen] = useState(false)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const err = signIn(form.email, form.password)
    if (err) return setError(err)
    navigate(params.get('next') || '/')
  }

  return (
    <AuthCard title="Welcome Back" subtitle="Sign in to your NEXORA account">
      <form onSubmit={submit} noValidate>
        <Field id="email" label="Email Address" icon={Mail} type="email" autoComplete="email" placeholder="arjun@example.com" value={form.email} onChange={set('email')} required />
        <Field
          id="password"
          label="Password"
          icon={Lock}
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          value={form.password}
          onChange={set('password')}
          required
          aside={
            <button type="button" onClick={() => setResetOpen(true)} className="text-xs font-semibold text-accent hover:underline">
              Forgot Password?
            </button>
          }
        />
        {error && <p role="alert" className="-mt-2 mb-3 text-sm text-danger">{error}</p>}
        <SubmitButton icon={ArrowRight}>Sign In</SubmitButton>
      </form>

      <p className="mt-6 border-t border-black/5 pt-6 text-center text-sm text-ink/60">
        Don&apos;t have an account?{' '}
        <Link to={`/register${params.get('next') ? `?next=${params.get('next')}` : ''}`} className="font-semibold text-accent hover:underline">
          Create an account
        </Link>
      </p>
      <p className="mt-4 rounded-xl border border-black/5 bg-paper/70 px-3 py-2.5 text-center text-xs text-ink/60">
        <b className="text-ink/80">Demo User:</b> arjun@example.com | <b className="text-ink/80">Pass:</b> User@123
      </p>

      {resetOpen && <ResetDialog onClose={() => setResetOpen(false)} />}
    </AuthCard>
  )
}
