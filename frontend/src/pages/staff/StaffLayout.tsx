import { Routes, Route, Navigate, Link } from 'react-router-dom'
import Layout from '@/components/Layout'
import DocumentsPage from './pages/DocumentsPage'
import UploadPage from './pages/UploadPage'
import HomePage from './pages/HomePage'
import IncidentsPage from './pages/IncidentsPage'

export default function StaffLayout() {
  return (
    <Layout links={[
      { to: '/staff', label: 'Home' },
      { to: 'documents', label: 'Documents' },
      { to: 'upload', label: 'Upload' },
      { to: 'incidents', label: 'Incidents' },
      { to: '/login', label: 'Logout' },
    ]}>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="documents" element={<DocumentsPage />} />
        <Route path="upload" element={<UploadPage />} />
        <Route path="incidents" element={<IncidentsPage />} />
        <Route path="*" element={<Navigate to="/staff" replace />} />
      </Routes>
    </Layout>
  )
}

