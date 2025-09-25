import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { useTranslation } from 'react-i18next';
import { toast } from 'sonner';

type AlertItem = {
  id: string;
  title: string;
  time: string;
  location: string;
  urgency: 'Low' | 'Medium' | 'High';
  status: 'Pending' | 'Acknowledged' | 'Resolved';
};

const initialAlerts: AlertItem[] = [
  { id: 'A-101', title: 'Track obstruction', time: '10:35', location: 'Sector 7', urgency: 'High', status: 'Pending' },
  { id: 'A-102', title: 'Signal fault', time: '10:40', location: 'Junction B', urgency: 'Medium', status: 'Pending' },
];

function Alerts() {
  const { t } = useTranslation();
  const [alerts, setAlerts] = useState<AlertItem[]>(initialAlerts);

  const setStatus = (id: string, status: AlertItem['status']) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
    toast.success(`${status}`);
  };

  return (
    <div className="grid gap-3">
      {alerts.map((a) => (
        <div key={a.id} className="border rounded-md bg-white p-4 flex items-center justify-between">
          <div>
            <div className="font-semibold text-sky-800">{a.title}</div>
            <div className="text-sm text-slate-600">{t('time')}: {a.time} • {t('location')}: {a.location} • {t('urgency')}: {a.urgency}</div>
          </div>
          <div className="flex items-center gap-2">
            <a href="#" className="text-sky-700 underline text-sm">{t('viewReport')}</a>
            <Button variant="outline" onClick={() => setStatus(a.id, 'Acknowledged')}>{t('acknowledge')}</Button>
            <Button onClick={() => setStatus(a.id, 'Resolved')}>{t('resolve')}</Button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Alerts;

