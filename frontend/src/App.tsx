import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './core/auth/AuthContext'
import { I18nProvider } from './core/i18n/I18nContext'
import { NotificationsProvider } from './core/notifications/NotificationsContext'
import LoginPage from './features/auth/LoginPage'
import StaffDashboard from './features/dashboards/StaffDashboard'
import EngineerDashboard from './features/dashboards/EngineerDashboard'
import AdminDashboard from './features/dashboards/AdminDashboard'
import DocumentsPage from './features/documents/DocumentsPage'
import IncidentReportsPage from './features/incidents/IncidentReportsPage'
import MeetingsPage from './features/admin/MeetingsPage'
import SecurityPanel from './features/admin/SecurityPanel'
import Layout from './layout/Layout'
import ToastViewport from './components/ui/toast'

function ProtectedRoute({ roles, children }: { roles: Array<'staff'|'engineer'|'admin'>, children: React.ReactNode }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (!roles.includes(user.role)) return <Navigate to={`/${user.role}`} replace />
  return <>{children}</>
}

export default function App() {
  return (
    <AuthProvider>
      <I18nProvider>
        <NotificationsProvider>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route element={<Layout />}> 
            <Route path="/staff" element={<ProtectedRoute roles={["staff"]}><StaffDashboard /></ProtectedRoute>} />
            <Route path="/engineer" element={<ProtectedRoute roles={["engineer"]}><EngineerDashboard /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute roles={["admin"]}><AdminDashboard /></ProtectedRoute>} />

            <Route path="/documents" element={<ProtectedRoute roles={["staff","engineer","admin"]}><DocumentsPage /></ProtectedRoute>} />
            <Route path="/incidents" element={<ProtectedRoute roles={["staff","engineer","admin"]}><IncidentReportsPage /></ProtectedRoute>} />
            <Route path="/meetings" element={<ProtectedRoute roles={["admin"]}><MeetingsPage /></ProtectedRoute>} />
            <Route path="/security" element={<ProtectedRoute roles={["admin"]}><SecurityPanel /></ProtectedRoute>} />
          </Route>
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
        <ToastViewport />
        </NotificationsProvider>
      </I18nProvider>
    </AuthProvider>
  )
}

