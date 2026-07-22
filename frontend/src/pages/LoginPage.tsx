import { useState, type FormEvent } from 'react'
import { ArrowRight, KeyRound, ShieldCheck } from 'lucide-react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { homeForRole } from '../lib/roles'
import { getApiError } from '../lib/api'

export function LoginPage() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (user) return <Navigate to={homeForRole(user.role)} replace />

  async function submit(event: FormEvent) {
    event.preventDefault(); setError(''); setSubmitting(true)
    try {
      const authenticatedUser = await login(email, password)
      const requested = (location.state as { from?: string } | null)?.from
      navigate(requested || homeForRole(authenticatedUser.role), { replace: true })
    } catch (error) { setError(getApiError(error)) } finally { setSubmitting(false) }
  }

  return <AuthLayout title="Welcome back" description="Sign in to continue to your role-based workspace.">
    <form onSubmit={submit} className="flex flex-col gap-5">
      {error && <div className="alert" role="alert">{error}</div>}
      <label className="field">Email address<input value={email} onChange={(e) => setEmail(e.target.value)} type="email" autoComplete="email" placeholder="you@company.com" required /></label>
      <label className="field">Password<input value={password} onChange={(e) => setPassword(e.target.value)} type="password" autoComplete="current-password" placeholder="Enter your password" required /></label>
      <button className="button button-primary w-full" disabled={submitting} type="submit">{submitting ? 'Signing in…' : 'Sign in'}<ArrowRight className="size-4" /></button>
      <p className="text-center text-sm text-muted">New here? <Link className="font-semibold text-brand hover:underline" to="/register">Create an account</Link></p>
    </form>
  </AuthLayout>
}

export function AuthLayout({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return <main className="grid min-h-screen bg-background lg:grid-cols-2">
    <section className="hidden flex-col justify-between bg-foreground p-10 text-surface lg:flex">
      <div className="flex items-center gap-3 font-semibold"><span className="grid size-10 place-items-center rounded-xl bg-brand text-brand-foreground"><KeyRound className="size-5" /></span>Access Desk</div>
      <div className="max-w-lg"><ShieldCheck className="mb-6 size-10 text-brand" /><h1 className="text-balance text-5xl font-bold leading-tight">Identity verified. Access understood.</h1><p className="mt-5 max-w-md text-lg leading-relaxed text-border">A focused demonstration of JWT authentication and hierarchical role-based authorization.</p></div>
      <p className="text-sm text-border">Secure access, explained clearly.</p>
    </section>
    <section className="flex items-center justify-center px-4 py-10 sm:px-8"><div className="w-full max-w-md"><div className="mb-8"><span className="mb-5 grid size-11 place-items-center rounded-xl bg-brand text-brand-foreground lg:hidden"><KeyRound className="size-5" /></span><p className="mb-2 text-sm font-semibold text-brand">Access Desk</p><h2 className="text-balance text-3xl font-bold text-foreground">{title}</h2><p className="mt-3 leading-relaxed text-muted">{description}</p></div>{children}</div></section>
  </main>
}
