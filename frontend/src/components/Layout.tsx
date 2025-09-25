import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Bell, LogOut, Globe } from 'lucide-react'
import { useAuth } from '@/lib/auth'
import { useAppState } from '@/store/appState'

export default function Layout({ children, links }: { children: React.ReactNode, links: Array<{ to: string, label: string }> }) {
  const { user, logout } = useAuth()
  const { language, setLanguage, alerts } = useAppState()
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="sticky top-0 z-10 border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <Link to={user?.role === 'admin' ? '/admin' : user?.role === 'engineer' ? '/engineer' : '/staff'} className="text-lg font-semibold text-primary">Gov Portal</Link>
          <div className="flex items-center gap-3">
            <div className="relative">
              <button className="relative rounded-full p-2 hover:bg-gray-100" onClick={() => navigate('alerts')} aria-label="alerts">
                <Bell className="h-5 w-5 text-primary" />
                {alerts.length > 0 && (
                  <span className="absolute -right-1 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] text-white">{alerts.length}</span>
                )}
              </button>
            </div>
            <button className="inline-flex items-center gap-1 rounded-md border px-3 py-1 text-sm" onClick={() => setLanguage(language === 'en' ? 'ml' : 'en')}>
              <Globe className="h-4 w-4" /> {language.toUpperCase()}
            </button>
            <button className="inline-flex items-center gap-1 rounded-md border px-3 py-1 text-sm" onClick={() => { logout(); navigate('/login') }}>
              <LogOut className="h-4 w-4" /> Logout
            </button>
          </div>
        </div>
      </nav>
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 p-4 md:grid-cols-[220px_1fr]">
        <aside className="card p-3">
          <div className="mb-2 text-sm text-gray-500">Signed in as</div>
          <div className="mb-4 font-medium">{user?.name} · {user?.employeeId}</div>
          <nav className="flex flex-col gap-1">
            {links.map(l => (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => `rounded-md px-3 py-2 text-sm ${isActive ? 'bg-primary text-white' : 'hover:bg-gray-100'}`}>{l.label}</NavLink>
            ))}
          </nav>
        </aside>
        <main>{children}</main>
      </div>
    </div>
  )
}

