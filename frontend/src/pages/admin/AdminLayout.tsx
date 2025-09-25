import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from '@/components/Layout'
import DocumentsPage from '../staff/pages/DocumentsPage'
import UploadPage from '../staff/pages/UploadPage'
import IncidentsPage from '../staff/pages/IncidentsPage'
import MeetingsPage from './pages/MeetingsPage'
import SecurityPage from './pages/SecurityPage'

export default function AdminLayout() {
  return (
    <Layout links={[
      { to: '/admin', label: 'Home' },
      { to: 'documents', label: 'Documents' },
      { to: 'upload', label: 'Upload' },
      { to: 'incidents', label: 'Incidents' },
      { to: 'meetings', label: 'Meetings' },
      { to: 'security', label: 'Security' },
      { to: '/login', label: 'Logout' },
    ]}>
      <Routes>
        <Route index element={<IncidentsPage />} />
        <Route path="documents" element={<DocumentsPage />} />
        <Route path="upload" element={<UploadPage />} />
        <Route path="incidents" element={<IncidentsPage />} />
        <Route path="meetings" element={<MeetingsPage />} />
        <Route path="security" element={<SecurityPage />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </Layout>
  )
}

