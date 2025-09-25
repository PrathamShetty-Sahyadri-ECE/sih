import { useAuth } from '../../core/auth/AuthContext'

export default function SecurityPanel() {
  const { failedAttempts } = useAuth()
  return (
    <div className="space-y-4">
      <div className="text-lg font-semibold">Failed Login Attempts</div>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-100 text-slate-700">
            <tr>
              <th className="text-left p-2">Employee ID</th>
              <th className="text-left p-2">Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {failedAttempts.map((a, idx) => (
              <tr key={idx} className={idx % 2 ? 'bg-white' : 'bg-slate-50'}>
                <td className="p-2">{a.employeeId}</td>
                <td className="p-2">{new Date(a.timestamp).toLocaleString()}</td>
              </tr>
            ))}
            {failedAttempts.length === 0 && (
              <tr>
                <td colSpan={2} className="p-4 text-center text-slate-600">No failed attempts</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

