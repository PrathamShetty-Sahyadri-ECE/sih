import { useAppState } from '@/store/appState'

export default function AlertsPage() {
  const { alerts } = useAppState()
  return (
    <div className="space-y-3">
      {alerts.map(a => (
        <div key={a.id} className="flex items-start justify-between rounded-md border p-3">
          <div>
            <div className="font-medium">{a.title}</div>
            <div className="text-xs text-gray-500">{a.time} · {a.location} · Urgency: {a.urgency}</div>
          </div>
          <div className="inline-flex items-center gap-2">
            <span className={`rounded-md px-2 py-0.5 text-xs ${a.status === 'Resolved' ? 'bg-green-100 text-green-800' : a.status === 'Acknowledged' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'}`}>{a.status}</span>
          </div>
        </div>
      ))}
      {alerts.length === 0 && <div className="card p-6 text-center text-sm text-gray-500">No alerts</div>}
    </div>
  )
}

