import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../core/auth/AuthContext'
import { useI18n } from '../core/i18n/I18nContext'
import { Bell, LogOut, Globe } from 'lucide-react'
import { useState } from 'react'
import { useNotifications } from '../core/notifications/NotificationsContext'

export default function Layout() {
  const { user, logout } = useAuth()
  const { t, toggle, lang } = useI18n()
  const [showAlerts, setShowAlerts] = useState(false)
  const { list } = useNotifications()
  const navigate = useNavigate()
  const location = useLocation()

  if (!user) return null

  const role = user.role

  const links = role === 'staff'
    ? [
        { to: '/staff', label: t('home') },
        { to: '/documents', label: t('documents') },
        { to: '/incidents', label: t('incidents') },
      ]
    : role === 'engineer'
    ? [
        { to: '/engineer', label: t('home') },
      ]
    : [
        { to: '/admin', label: t('home') },
        { to: '/documents', label: t('documents') },
        { to: '/incidents', label: t('incidents') },
        { to: '/meetings', label: t('meetings') },
        { to: '/security', label: t('security') },
      ]

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <header className="border-b bg-white">
        <div className="container flex items-center justify-between h-14">
          <Link to={role === 'admin' ? '/admin' : role === 'engineer' ? '/engineer' : '/staff'} className="font-semibold text-primary">{t('app_title')}</Link>
          <nav className="flex items-center gap-6">
            {links.map(l => (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => `text-sm ${isActive ? 'text-primary font-medium' : 'text-slate-600 hover:text-slate-900'}`}>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <button aria-label="Notifications" onClick={() => setShowAlerts(v => !v)} className="relative p-2 rounded-lg hover:bg-slate-100">
              <Bell className="w-5 h-5 text-slate-700" />
              {list.length > 0 && <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] rounded-full px-1">{list.length}</span>}
            </button>
            <button onClick={toggle} className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700">
              <Globe className="w-4 h-4" /> {lang === 'en' ? 'EN' : 'ML'}
            </button>
            <button onClick={() => { logout(); navigate('/login') }} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary text-white hover:bg-blue-700">
              <LogOut className="w-4 h-4" /> {t('logout')}
            </button>
          </div>
        </div>
        {showAlerts && (
          <div className="border-t bg-sky-50">
            <div className="container py-2 text-sm text-slate-700 space-y-1">
              {list.length === 0 && <div>No alerts</div>}
              {list.map(n => (
                <div key={n.id}>{n.title} • {n.time}</div>
              ))}
            </div>
          </div>
        )}
      </header>
      <main className="container py-6">
        <Outlet />
      </main>
    </div>
  )
}

