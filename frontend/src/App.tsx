import { Route, Routes, Navigate } from 'react-router-dom'
import { Toaster } from 'sonner'
import { AuthProvider, useAuth } from './lib/auth'
import { AppStateProvider } from './store/appState'
import LoginPage from './pages/LoginPage'
import StaffLayout from './pages/staff/StaffLayout'
import EngineerLayout from './pages/engineer/EngineerLayout'
import AdminLayout from './pages/admin/AdminLayout'

function ProtectedRoute({ children, roles }: { children: JSX.Element, roles?: Array<'staff'|'engineer'|'admin'> }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/login" replace />
  if (roles && !roles.includes(user.role)) return <Navigate to={user.role === 'admin' ? '/admin' : user.role === 'engineer' ? '/engineer' : '/staff'} replace />
  return children
}

export default function App() {
  return (
    <AuthProvider>
      <AppStateProvider>
      <Toaster richColors position="bottom-right" />
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />

        <Route path="/staff/*" element={
          <ProtectedRoute roles={["staff","engineer","admin"]}>
            <StaffLayout />
          </ProtectedRoute>
        } />

        <Route path="/engineer/*" element={
          <ProtectedRoute roles={["engineer","admin"]}>
            <EngineerLayout />
          </ProtectedRoute>
        } />

        <Route path="/admin/*" element={
          <ProtectedRoute roles={["admin"]}>
            <AdminLayout />
          </ProtectedRoute>
        } />
      </Routes>
      </AppStateProvider>
    </AuthProvider>
  )
}

