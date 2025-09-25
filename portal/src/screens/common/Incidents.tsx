import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '../../components/ui/Button';

type Status = 'Pending' | 'Acknowledged' | 'Resolved';
type TypeOfIncident = 'Safety' | 'Electrical' | 'Track' | 'Fire';

type Report = {
  id: string;
  fileName: string;
  uploaderId: string;
  date: string;
  type: TypeOfIncident;
  status: Status;
};

const seed: Report[] = [
  { id: 'R-1', fileName: 'safety-check.pdf', uploaderId: '1001', date: '2025-09-24', type: 'Safety', status: 'Pending' },
  { id: 'R-2', fileName: 'signal-issue.jpg', uploaderId: '2001', date: '2025-09-25', type: 'Electrical', status: 'Acknowledged' },
  { id: 'R-3', fileName: 'track-obs.docx', uploaderId: '2001', date: '2025-09-25', type: 'Track', status: 'Resolved' },
];

function Incidents() {
  const { t } = useTranslation();
  const [reports, setReports] = useState<Report[]>(seed);
  const [form, setForm] = useState<{ file?: File; type: TypeOfIncident }>({ type: 'Safety' });

  const groups = reports.reduce<Record<TypeOfIncident, Report[]>>((acc, r) => {
    acc[r.type] = acc[r.type] || [];
    acc[r.type].push(r);
    return acc;
  }, { Safety: [], Electrical: [], Track: [], Fire: [] });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const id = `R-${Math.floor(Math.random() * 10000)}`;
    setReports((prev) => [
      { id, fileName: form.file?.name || 'form-entry', uploaderId: '1001', date: new Date().toISOString().slice(0,10), type: form.type, status: 'Pending' },
      ...prev,
    ]);
    alert('Incident report submitted (UI only). This would trigger alerts.');
  };

  return (
    <div className="min-h-screen bg-sky-50">
      <div className="max-w-6xl mx-auto px-4 py-6 grid gap-4">
        <div className="bg-white border rounded p-4">
          <div className="font-semibold text-sky-800 mb-3">{t('incidentReports')}</div>
          <form onSubmit={submit} className="grid md:grid-cols-3 gap-3 items-end">
            <div className="md:col-span-2">
              <label className="block text-sm mb-1">{t('upload')}</label>
              <input type="file" onChange={(e) => setForm((f) => ({ ...f, file: e.target.files?.[0] }))} className="w-full border rounded px-3 py-2" />
            </div>
            <div>
              <label className="block text-sm mb-1">{t('typeOfIncident')}</label>
              <select className="w-full border rounded px-3 py-2" value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as TypeOfIncident }))}>
                <option>Safety</option>
                <option>Electrical</option>
                <option>Track</option>
                <option>Fire</option>
              </select>
            </div>
            <Button type="submit" className="md:col-span-3">{t('upload')}</Button>
          </form>
        </div>

        {Object.entries(groups).map(([type, list]) => (
          <div key={type} className="bg-white border rounded p-4">
            <div className="font-semibold text-sky-800 mb-3">{type}</div>
            <div className="grid md:grid-cols-2 gap-3">
              {list.map((r) => (
                <div key={r.id} className="border rounded p-3">
                  <div className="font-medium">{r.fileName}</div>
                  <div className="text-sm text-slate-600">{t('status')}: {r.status} • {t('uploadDate')}: {r.date}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Incidents;

