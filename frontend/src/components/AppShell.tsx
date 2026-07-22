import { BriefcaseBusiness, Building2, LayoutDashboard, Lock, LogOut, ShieldCheck, Users } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { canAccess, type Role } from '../lib/roles'

const links: { to: string; label: string; icon: typeof BriefcaseBusiness; level: Role }[] = [
  { to: '/employee', label: 'Employee', icon: BriefcaseBusiness, level: 'Employee' },
  { to: '/manager', label: 'Manager', icon: Users, level: 'Manager' },
  { to: '/admin', label: 'Admin', icon: ShieldCheck, level: 'Admin' },
]

export function AppShell({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/login', { replace: true })
  }

  return <div className="min-h-screen bg-background">
    <header className="border-b border-border bg-surface">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 md:px-6">
        <NavLink to="/" className="flex items-center gap-3 font-semibold text-foreground">
          <span className="grid size-9 place-items-center rounded-xl bg-brand text-brand-foreground"><Building2 className="size-5" /></span>
          <span>Access Desk</span>
        </NavLink>
        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block"><p className="text-sm font-semibold text-foreground">{user?.name}</p><p className="text-xs text-muted">{user?.role}</p></div>
          <button onClick={handleLogout} className="button button-secondary" type="button"><LogOut className="size-4" /> Logout</button>
        </div>
      </div>
    </header>
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 md:flex-row md:px-6 md:py-8">
      <aside className="w-full md:w-56">
        <nav aria-label="Dashboard navigation" className="flex gap-2 overflow-x-auto md:flex-col">
          <p className="hidden px-3 pb-2 text-xs font-semibold uppercase tracking-widest text-muted md:block">Dashboards</p>
          {links.map(({ to, label, icon: Icon, level }) => {
            const allowed = user ? canAccess(user.role, level) : false
            return <NavLink
              key={to}
              to={to}
              title={allowed ? label : `${label} — restricted access`}
              className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''} ${allowed ? '' : 'nav-link-restricted'}`}
            >
              <Icon className="size-4" /> {label}
              {!allowed && <Lock className="ml-auto size-3.5" aria-label="Restricted" />}
            </NavLink>
          })}
        </nav>
      </aside>
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  </div>
}

export function DashboardHeader({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return <div className="flex flex-col gap-3"><span className="flex items-center gap-2 text-sm font-semibold text-brand"><LayoutDashboard className="size-4" />{eyebrow}</span><h1 className="text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">{title}</h1><p className="max-w-2xl text-pretty leading-relaxed text-muted">{description}</p></div>
}
