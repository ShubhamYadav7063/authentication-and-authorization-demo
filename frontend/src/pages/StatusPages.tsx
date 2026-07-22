import { Ban, Home, Search } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { homeForRole } from '../lib/roles'

export function UnauthorizedPage() {
  const { user } = useAuth()
  return <Status icon={Ban} code="403" title="Access not granted" description={`Your ${user?.role ?? 'current'} role does not include permission for that workspace.`} to={user ? homeForRole(user.role) : '/login'} action="Return to my dashboard" />
}

export function NotFoundPage() {
  return <Status icon={Search} code="404" title="Page not found" description="The page you requested does not exist or has moved." to="/" action="Go home" />
}

function Status({ icon: Icon, code, title, description, to, action }: { icon: typeof Ban; code: string; title: string; description: string; to: string; action: string }) {
  return <main className="grid min-h-screen place-items-center bg-background px-4"><section className="max-w-lg text-center"><span className="mx-auto grid size-14 place-items-center rounded-2xl bg-brand-soft text-brand"><Icon className="size-7" /></span><p className="mt-6 text-sm font-bold tracking-widest text-brand">{code}</p><h1 className="mt-2 text-balance text-4xl font-bold text-foreground">{title}</h1><p className="mt-4 leading-relaxed text-muted">{description}</p><Link className="button button-primary mt-7" to={to}><Home className="size-4" />{action}</Link></section></main>
}
