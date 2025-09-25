import { useAuth } from '@/lib/auth'

export default function SecurityPage() {
  const { lockouts, failedAttempts } = useAuth()
  return (
    <div className="card p-4">
      <h2 className="mb-3 text-lg font-semibold text-primary">Security Panel</h2>
      <div className="mb-4 text-sm text-gray-600">Failed login attempts per Employee ID (dummy persisted data)</div>
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Failed Attempts</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {Object.entries(failedAttempts).map(([id, count]) => (
              <tr key={id}>
                <td>{id}</td>
                <td>{count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h3 className="mt-6 text-base font-semibold text-primary">Account Lock Events</h3>
      <ul className="mt-2 space-y-2">
        {lockouts.map((l, idx) => (
          <li key={idx} className="rounded-md border p-2 text-sm">
            {l.employeeId} · {new Date(l.timestamp).toLocaleString()}
          </li>
        ))}
        {lockouts.length === 0 && <li className="text-sm text-gray-500">No lockouts</li>}
      </ul>
    </div>
  )
}

