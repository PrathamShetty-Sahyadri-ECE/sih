import { useState } from 'react';
import { useAuth, type UserRole } from '../../store/auth';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

function Login() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const { login, isLocked } = useAuth();
  const [employeeId, setEmployeeId] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('staff');

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked) {
      toast.error(t('accountLocked'));
      return;
    }
    const ok = login(employeeId.trim(), password, role);
    if (!ok) {
      toast.error(t('wrongCredentials'));
      return;
    }
    if (role === 'staff') navigate('/staff');
    if (role === 'engineer') navigate('/engineer');
    if (role === 'admin') navigate('/admin');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-sky-50">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow">
        <h1 className="text-2xl font-semibold text-sky-800 mb-4">{t('appTitle')}</h1>
        <div className="flex justify-end mb-4 gap-2">
          <button className="px-3 py-1 rounded bg-sky-600 text-white" onClick={() => i18n.changeLanguage('en')}>{t('english')}</button>
          <button className="px-3 py-1 rounded bg-sky-600 text-white" onClick={() => i18n.changeLanguage('ml')}>{t('malayalam')}</button>
        </div>
        {isLocked && (
          <div className="mb-3 p-2 rounded border border-red-300 bg-red-50 text-red-700 text-sm">
            {t('accountLocked')}
          </div>
        )}
        <form onSubmit={onSubmit} className="space-y-3">
          <div>
            <label className="block text-sm mb-1">{t('employeeId')}</label>
            <input value={employeeId} onChange={(e) => setEmployeeId(e.target.value)} className="w-full border rounded px-3 py-2" placeholder="1001" required />
          </div>
          <div>
            <label className="block text-sm mb-1">{t('password')}</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border rounded px-3 py-2" required />
          </div>
          <div>
            <label className="block text-sm mb-1">{t('role')}</label>
            <select value={role} onChange={(e) => setRole(e.target.value as UserRole)} className="w-full border rounded px-3 py-2">
              <option value="staff">{t('staff')}</option>
              <option value="engineer">{t('engineer')}</option>
              <option value="admin">{t('admin')}</option>
            </select>
          </div>
          <button type="submit" className="w-full bg-sky-600 hover:bg-sky-700 text-white rounded py-2">
            {t('login')}
          </button>
        </form>
        <div className="text-xs text-slate-500 mt-3">
          Demo users: 1001/pass123 (Staff), 2001/eng123 (Engineer), 9001/admin123 (Admin)
        </div>
      </div>
    </div>
  );
}

export default Login;

