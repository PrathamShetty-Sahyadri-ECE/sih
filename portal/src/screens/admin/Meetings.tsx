import { useState } from 'react';
import { Button } from '../../components/ui/Button';
import { useTranslation } from 'react-i18next';

const members = [
  { name: 'A. Menon', email: 'a.menon@board.gov' },
  { name: 'K. Iyer', email: 'k.iyer@board.gov' },
  { name: 'R. Nair', email: 'r.nair@board.gov' },
];

function Meetings() {
  const { t } = useTranslation();
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [agenda, setAgenda] = useState('');
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (email: string) => {
    setSelected((prev) => (prev.includes(email) ? prev.filter((e) => e !== email) : [...prev, email]));
  };

  const send = () => {
    alert(`Invites sent to ${selected.length} members`);
  };

  return (
    <div className="grid gap-4">
      <div className="bg-white border rounded p-4">
        <div className="font-semibold text-sky-800 mb-3">{t('scheduleMeeting')}</div>
        <div className="grid gap-3 md:grid-cols-2">
          <div>
            <label className="block text-sm mb-1">{t('date')}</label>
            <input type="date" className="w-full border rounded px-3 py-2" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
          <div>
            <label className="block text-sm mb-1">{t('time')}</label>
            <input type="time" className="w-full border rounded px-3 py-2" value={time} onChange={(e) => setTime(e.target.value)} />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm mb-1">{t('agenda')}</label>
            <textarea className="w-full border rounded px-3 py-2" value={agenda} onChange={(e) => setAgenda(e.target.value)} />
          </div>
        </div>
        <div className="mt-4">
          <div className="font-medium mb-2">{t('members')}</div>
          <div className="grid gap-2">
            {members.map((m) => (
              <label key={m.email} className="flex items-center gap-2">
                <input type="checkbox" checked={selected.includes(m.email)} onChange={() => toggle(m.email)} />
                <span>{m.name} — {m.email}</span>
              </label>
            ))}
          </div>
        </div>
        <Button className="mt-4" onClick={send}>{t('sendInvites')}</Button>
      </div>

      <div className="bg-white border rounded p-4">
        <div className="font-semibold text-sky-800 mb-3">{t('attendance')}</div>
        <div className="text-sm text-slate-600">Dummy data: 2/3 present</div>
      </div>
    </div>
  );
}

export default Meetings;

