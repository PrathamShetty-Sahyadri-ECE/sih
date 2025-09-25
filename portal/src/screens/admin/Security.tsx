import { useAuth } from '../../store/auth';
import { useTranslation } from 'react-i18next';

function Security() {
  const { failedLog } = useAuth();
  const { t } = useTranslation();
  return (
    <div className="bg-white border rounded p-4">
      <div className="font-semibold text-sky-800 mb-3">{t('failedLogins')}</div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="text-left">
            <tr>
              <th className="p-2">{t('employeeId')}</th>
              <th className="p-2">Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {failedLog.map((x, idx) => (
              <tr key={idx} className="border-t">
                <td className="p-2">{x.employeeId}</td>
                <td className="p-2">{new Date(x.timestamp).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Security;

