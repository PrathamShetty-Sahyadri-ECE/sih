import { createBrowserRouter, Navigate } from 'react-router-dom';
import Root from './screens/Root';
import Login from './screens/auth/Login';
import StaffDashboard from './screens/staff/StaffDashboard';
import EngineerDashboard from './screens/engineer/EngineerDashboard';
import AdminDashboard from './screens/admin/AdminDashboard';
import Documents from './screens/common/Documents';
import Upload from './screens/common/Upload';
import Incidents from './screens/common/Incidents';
import Alerts from './screens/engineer/Alerts';
import History from './screens/engineer/History';
import Meetings from './screens/admin/Meetings';
import Security from './screens/admin/Security';
import { useAuth } from './store/auth';

function RequireRole({ children, role }: { children: React.ReactElement; role: 'staff' | 'engineer' | 'admin' }) {
  const { role: currentRole } = useAuth();
  if (currentRole !== role) return <Navigate to="/login" replace />;
  return children;
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Root />,
    children: [
      { index: true, element: <Navigate to="/login" replace /> },
      { path: 'login', element: <Login /> },
      {
        path: 'staff',
        element: (
          <RequireRole role="staff">
            <StaffDashboard />
          </RequireRole>
        ),
      },
      {
        path: 'engineer',
        element: (
          <RequireRole role="engineer">
            <EngineerDashboard />
          </RequireRole>
        ),
        children: [
          { path: 'alerts', element: <Alerts /> },
          { path: 'history', element: <History /> },
        ],
      },
      {
        path: 'admin',
        element: (
          <RequireRole role="admin">
            <AdminDashboard />
          </RequireRole>
        ),
        children: [
          { path: 'meetings', element: <Meetings /> },
          { path: 'security', element: <Security /> },
        ],
      },
      { path: 'documents', element: <Documents /> },
      { path: 'upload', element: <Upload /> },
      { path: 'incidents', element: <Incidents /> },
    ],
  },
]);

