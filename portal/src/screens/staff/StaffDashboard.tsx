import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';

function Card({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <div className="bg-white rounded-lg border p-4 shadow-sm">
      <div className="font-semibold text-sky-800 mb-2">{title}</div>
      {children}
    </div>
  );
}

function StaffDashboard() {
  const { t, i18n } = useTranslation();

  return (
    <div className="min-h-screen bg-sky-50">
      <div className="border-b bg-white">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="font-semibold text-sky-800">{t('appTitle')}</div>
          <div className="flex items-center gap-2">
            <Link to="/documents" className="text-sky-700">{t('documents')}</Link>
            <Link to="/upload" className="text-sky-700">{t('upload')}</Link>
            <Link to="/incidents" className="text-sky-700">{t('incidents')}</Link>
            <Button variant="outline" onClick={() => i18n.changeLanguage(i18n.language === 'en' ? 'ml' : 'en')}>
              {t('language')}
            </Button>
            <Link to="/login" className="text-sky-700">{t('logout')}</Link>
          </div>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 py-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <Card title={t('circulars')} />
        <Card title={t('news')} />
        <Card title={t('hrPolicies')} />
        <Card title={t('incidentReports')}>
          <Link to="/incidents" className="text-sky-700 underline">{t('viewReport')}</Link>
        </Card>
        <Card title={t('documents')}>
          <Link to="/documents" className="text-sky-700 underline">{t('documents')}</Link>
        </Card>
      </div>
    </div>
  );
}

export default StaffDashboard;

