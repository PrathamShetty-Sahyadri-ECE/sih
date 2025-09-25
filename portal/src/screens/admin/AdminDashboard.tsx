import { Link, Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '../../components/ui/Button';

function AdminDashboard() {
  const { t, i18n } = useTranslation();
  return (
    <div className="min-h-screen bg-sky-50">
      <div className="border-b bg-white">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="font-semibold text-sky-800">{t('appTitle')}</div>
          <div className="flex items-center gap-3">
            <Link to="/documents" className="text-sky-700">{t('documents')}</Link>
            <Link to="/upload" className="text-sky-700">{t('upload')}</Link>
            <Link to="/incidents" className="text-sky-700">{t('incidents')}</Link>
            <Link to="/admin/meetings" className="text-sky-700">{t('meetings')}</Link>
            <Link to="/admin/security" className="text-sky-700">{t('security')}</Link>
            <Button variant="outline" onClick={() => i18n.changeLanguage(i18n.language === 'en' ? 'ml' : 'en')}>
              {t('language')}
            </Button>
            <Link to="/login" className="text-sky-700">{t('logout')}</Link>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-6">
        <Outlet />
      </div>
    </div>
  );
}

export default AdminDashboard;

