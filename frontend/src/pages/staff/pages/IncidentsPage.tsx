import { useAppState } from '@/store/appState'

export default function IncidentsPage() {
  const { incidentReports } = useAppState()

  const groups = incidentReports.reduce<Record<string, typeof incidentReports>>( (acc, r) => {
    acc[r.type] = acc[r.type] || []
    acc[r.type].push(r)
    return acc
  }, {})

  return (
    <div className="space-y-6">
      {Object.entries(groups).map(([type, items]) => (
        <section key={type} className="card p-4">
          <h3 className="mb-3 text-lg font-semibold text-primary">{type}</h3>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {items.map(item => (
              <div key={item.id} className="rounded-md border p-3">
                <div className="mb-1 text-sm text-gray-500">{item.serial}</div>
                <div className="font-medium">{item.fileName}</div>
                <div className="text-xs text-gray-500">{item.uploadDate} · {item.uploaderId}</div>
                <div className="mt-2 inline-flex rounded-md bg-yellow-100 px-2 py-0.5 text-xs text-yellow-800">{item.status}</div>
              </div>
            ))}
          </div>
          {items.length === 0 && <div className="text-sm text-gray-500">No reports</div>}
        </section>
      ))}
      {incidentReports.length === 0 && <div className="card p-6 text-center text-sm text-gray-500">No incident reports</div>}
    </div>
  )
}

