import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { User, Mail, Phone, Lock, ArrowRight } from 'lucide-react'
import { AuthCard, Field, SubmitButton } from '../components/AuthCard.jsx'
import { useShop } from '../store/ShopContext.jsx'

// Create account (/register). Signs the new user in straight away.
export default function Register() {
  const { register } = useShop()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' })
  const [error, setError] = useState('')
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim()) return setError('Please enter your full name.')
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setError('Please enter a valid email address.')
    if (form.phone && !/^\d{10}$/.test(form.phone)) return setError('Phone number should be 10 digits.')
    if (form.password.length < 6) return setError('Password must be at least 6 characters.')
    const err = register(form)
    if (err) return setError(err)
    navigate(params.get('next') || '/')
  }

  return (
    <AuthCard title="Create Account" subtitle="Join NEXORA to access exclusive tech releases">
      <form onSubmit={submit} noValidate>
        <Field id="name" label="Full Name" icon={User} autoComplete="name" placeholder="Rahul Verma" value={form.name} onChange={set('name')} />
        <Field id="email" label="Email Address" icon={Mail} type="email" autoComplete="email" placeholder="rahul@example.com" value={form.email} onChange={set('email')} />
        <Field id="phone" label="Phone (Optional)" icon={Phone} type="tel" inputMode="numeric" autoComplete="tel" placeholder="9876543210" value={form.phone} onChange={set('phone')} />
        <Field id="password" label="Password" icon={Lock} type="password" autoComplete="new-password" placeholder="Minimum 6 characters" value={form.password} onChange={set('password')} />
        {error && <p role="alert" className="-mt-2 mb-3 text-sm text-danger">{error}</p>}
        <SubmitButton icon={ArrowRight}>Register</SubmitButton>
      </form>
      <p className="mt-6 border-t border-black/5 pt-6 text-center text-sm text-ink/60">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-accent hover:underline">
          Sign In
        </Link>
      </p>
    </AuthCard>
  )
}
