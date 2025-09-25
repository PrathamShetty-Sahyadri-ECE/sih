import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from '@/components/Layout'
import AlertsPage from './pages/AlertsPage'
import HistoryPage from './pages/HistoryPage'

export default function EngineerLayout() {
  return (
    <Layout links={[
      { to: '/engineer', label: 'Home' },
      { to: 'alerts', label: 'Incident Alerts' },
      { to: 'history', label: 'Incident History' },
      { to: '/login', label: 'Logout' },
    ]}>
      <Routes>
        <Route index element={<AlertsPage />} />
        <Route path="alerts" element={<AlertsPage />} />
        <Route path="history" element={<HistoryPage />} />
        <Route path="*" element={<Navigate to="/engineer" replace />} />
      </Routes>
    </Layout>
  )
}

