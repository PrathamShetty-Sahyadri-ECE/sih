import { useAppState } from '@/store/appState'

export default function HistoryPage() {
  const { incidentReports } = useAppState()
  return (
    <div className="card p-4">
      <h2 className="mb-3 text-lg font-semibold text-primary">Incident History</h2>
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {incidentReports.map(r => (
          <div key={r.id} className="rounded-md border p-3">
            <div className="mb-1 text-sm text-gray-500">{r.serial} · {r.type}</div>
            <div className="font-medium">{r.fileName}</div>
            <div className="text-xs text-gray-500">{r.uploadDate} · {r.uploaderId}</div>
            <div className="mt-2 inline-flex rounded-md bg-gray-100 px-2 py-0.5 text-xs text-gray-800">{r.status}</div>
          </div>
        ))}
        {incidentReports.length === 0 && <div className="text-sm text-gray-500">No reports</div>}
      </div>
    </div>
  )
}

