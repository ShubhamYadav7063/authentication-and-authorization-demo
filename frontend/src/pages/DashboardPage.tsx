import { useEffect, useState } from 'react'
import { CheckCircle2, Database, LockKeyhole, RefreshCw } from 'lucide-react'
import { AppShell, DashboardHeader } from '../components/AppShell'
import { useAuth } from '../context/AuthContext'
import type { Role } from '../lib/roles'
import { api, getApiError } from '../lib/api'

type DashboardData = { message: string; accessLevel: string; dataType: string; accessibleTo: Role[]; note?: string }
const config = {
  Employee: { endpoint: 'employee', eyebrow: 'Basic workspace', title: 'Employee dashboard', description: 'Your everyday workspace for tasks, schedules, and personal information.' },
  Manager: { endpoint: 'manager', eyebrow: 'Elevated workspace', title: 'Manager dashboard', description: 'Review team performance and manage the people and work you are responsible for.' },
  Admin: { endpoint: 'admin', eyebrow: 'Restricted workspace', title: 'Admin dashboard', description: 'Manage sensitive system configuration, users, and organization-wide reports.' },
} satisfies Record<Role, { endpoint: string; eyebrow: string; title: string; description: string }>

export function DashboardPage({ level }: { level: Role }) {
  const { user } = useAuth()
  const page = config[level]
  const [data, setData] = useState<DashboardData | null>(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  function load() {
    setLoading(true); setError('')
    api.get(`/api/${page.endpoint}`).then(({ data }) => setData(data)).catch((error) => setError(getApiError(error))).finally(() => setLoading(false))
  }
  useEffect(load, [page.endpoint])

  return <AppShell><div className="flex flex-col gap-7">
    <DashboardHeader eyebrow={page.eyebrow} title={page.title} description={page.description} />
    <section className="grid gap-4 sm:grid-cols-3">
      <Stat icon={CheckCircle2} label="Signed in as" value={user?.name ?? '—'} />
      <Stat icon={LockKeyhole} label="Active role" value={user?.role ?? '—'} />
      <Stat icon={Database} label="Data tier" value={data?.accessLevel ?? 'Loading'} />
    </section>
    <section className="card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-5"><div><h2 className="font-semibold text-foreground">Protected API response</h2><p className="mt-1 text-sm text-muted">JWT and role middleware approved this request.</p></div><button onClick={load} className="button button-secondary" type="button"><RefreshCw className={`size-4 ${loading ? 'animate-spin' : ''}`} /> Refresh</button></div>
      <div className="p-5">{error ? <div className="alert" role="alert">{error}</div> : loading ? <p className="text-muted">Checking authorization…</p> : data && <div className="flex flex-col gap-5"><div><p className="text-lg font-semibold text-foreground">{data.message}</p><p className="mt-2 leading-relaxed text-muted">{data.dataType}</p></div><div><p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted">Accessible to</p><div className="flex flex-wrap gap-2">{data.accessibleTo.map((role) => <span key={role} className="badge">{role}</span>)}</div></div>{data.note && <p className="rounded-xl bg-brand-soft p-4 text-sm leading-relaxed text-foreground">{data.note}</p>}</div>}</div>
    </section>
  </div></AppShell>
}

function Stat({ icon: Icon, label, value }: { icon: typeof CheckCircle2; label: string; value: string }) {
  return <div className="card flex items-center gap-4 p-5"><span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand"><Icon className="size-5" /></span><div className="min-w-0"><p className="text-xs font-semibold uppercase tracking-wider text-muted">{label}</p><p className="truncate font-semibold text-foreground">{value}</p></div></div>
}
