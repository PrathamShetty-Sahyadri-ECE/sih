import { Link, Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '../../components/ui/Button';

function EngineerDashboard() {
  const { t, i18n } = useTranslation();
  return (
    <div className="min-h-screen bg-sky-50">
      <div className="border-b bg-white">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="font-semibold text-sky-800">{t('appTitle')}</div>
          <div className="flex items-center gap-3">
            <Link to="/engineer/alerts" className="text-sky-700">{t('incidentAlerts')}</Link>
            <Link to="/engineer/history" className="text-sky-700">{t('incidentHistory')}</Link>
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

export default EngineerDashboard;

