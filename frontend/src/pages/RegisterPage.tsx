import { useState, type FormEvent } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthLayout } from './LoginPage'
import { useAuth } from '../context/AuthContext'
import type { Role } from '../lib/roles'
import { getApiError } from '../lib/api'

export function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'Employee' as Role })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  async function submit(event: FormEvent) {
    event.preventDefault(); setError(''); setSubmitting(true)
    try { await register(form); navigate('/login', { replace: true, state: { created: true } }) }
    catch (error) { setError(getApiError(error)) } finally { setSubmitting(false) }
  }

  return <AuthLayout title="Create your account" description="Choose a role to see how permissions change across the application.">
    <form onSubmit={submit} className="flex flex-col gap-4">
      {error && <div className="alert" role="alert">{error}</div>}
      <label className="field">Full name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" placeholder="Alex Morgan" required /></label>
      <label className="field">Email address<input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} type="email" autoComplete="email" placeholder="alex@company.com" required /></label>
      <label className="field">Password<input value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} type="password" autoComplete="new-password" minLength={6} placeholder="At least 6 characters" required /></label>
      <label className="field">Role<select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value as Role })}><option>Employee</option><option>Manager</option><option>Admin</option></select></label>
      <button className="button button-primary mt-1 w-full" disabled={submitting} type="submit">{submitting ? 'Creating account…' : 'Create account'}<ArrowRight className="size-4" /></button>
      <p className="text-center text-sm text-muted">Already registered? <Link className="font-semibold text-brand hover:underline" to="/login">Sign in</Link></p>
    </form>
  </AuthLayout>
}
