import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '../../components/ui/Button';

type DocRow = {
  id: string;
  fileName: string;
  uploaderId: string;
  uploadDate: string;
  fileType: string;
};

const initial: DocRow[] = [
  { id: '1', fileName: 'circular-jan.pdf', uploaderId: '1001', uploadDate: '2025-01-14', fileType: 'PDF' },
  { id: '2', fileName: 'incident-A-101.jpg', uploaderId: '2001', uploadDate: '2025-09-24', fileType: 'Image' },
  { id: '3', fileName: 'policy.docx', uploaderId: '9001', uploadDate: '2025-09-20', fileType: 'Word' },
];

function Documents() {
  const { t } = useTranslation();
  const [q, setQ] = useState('');
  const [rows, setRows] = useState<DocRow[]>(initial);
  const filtered = useMemo(() => rows.filter((r) => Object.values(r).join(' ').toLowerCase().includes(q.toLowerCase())), [rows, q]);

  const onDelete = (id: string) => setRows((prev) => prev.filter((r) => r.id !== id));

  return (
    <div className="min-h-screen bg-sky-50">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="bg-white border rounded p-4">
          <div className="flex justify-between items-center mb-3">
            <div className="font-semibold text-sky-800">{t('documents')}</div>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('search') as string} className="border rounded px-3 py-2" />
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="text-left">
                <tr>
                  <th className="p-2">{t('serialNumber')}</th>
                  <th className="p-2">{t('fileName')}</th>
                  <th className="p-2">{t('uploaderId')}</th>
                  <th className="p-2">{t('uploadDate')}</th>
                  <th className="p-2">{t('fileType')}</th>
                  <th className="p-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((r, idx) => (
                  <tr key={r.id} className="border-t">
                    <td className="p-2">{idx + 1}</td>
                    <td className="p-2">{r.fileName}</td>
                    <td className="p-2">{r.uploaderId}</td>
                    <td className="p-2">{r.uploadDate}</td>
                    <td className="p-2">{r.fileType}</td>
                    <td className="p-2 flex gap-2">
                      <Button variant="outline">{t('preview')}</Button>
                      <Button variant="outline">{t('download')}</Button>
                      <Button onClick={() => onDelete(r.id)}>{t('delete')}</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Documents;

