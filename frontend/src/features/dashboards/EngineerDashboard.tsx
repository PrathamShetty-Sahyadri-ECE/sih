import { useEffect, useState } from 'react'
import { useNotifications } from '../../core/notifications/NotificationsContext'

type Alert = { id: string; title: string; time: string; location: string; urgency: 'Low'|'Medium'|'High'|'Critical'; status: 'Pending'|'Acknowledged'|'Resolved' }

const initialAlerts: Array<Alert> = [
  { id: '1', title: 'Signal failure', time: '2 min ago', location: 'Yard A', urgency: 'High', status: 'Pending' },
  { id: '2', title: 'Track obstruction', time: '10 min ago', location: 'Sector 4', urgency: 'Critical', status: 'Pending' },
]

export default function EngineerDashboard() {
  const [alerts, setAlerts] = useState<Array<Alert>>(initialAlerts)
  const { list } = useNotifications()
  useEffect(() => {
    if (list.length === 0) return
    const latest = list[0]
    setAlerts(prev => [{ id: latest.id, title: latest.title, time: latest.time, location: 'N/A', urgency: 'High', status: 'Pending' }, ...prev])
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [list.length])
  const update = (id: string, status: Alert['status']) => setAlerts(a => a.map(x => x.id === id ? { ...x, status } : x))
  return (
    <div className="grid gap-4 grid-cols-1 lg:grid-cols-2">
      <div className="border rounded-lg p-4">
        <div className="font-semibold mb-3">Incident Alerts</div>
        <div className="space-y-3">
          {alerts.map(a => (
            <div key={a.id} className="border rounded-lg p-3 bg-sky-50">
              <div className="flex items-center justify-between">
                <div className="font-medium">{a.title}</div>
                <span className={`text-xs px-2 py-0.5 rounded-full ${a.urgency==='Critical'?'bg-red-600 text-white':a.urgency==='High'?'bg-red-100 text-red-700':'bg-slate-100 text-slate-700'}`}>{a.urgency}</span>
              </div>
              <div className="text-xs text-slate-600">{a.time} • {a.location}</div>
              <div className="mt-2 flex gap-2">
                <button onClick={() => update(a.id,'Acknowledged')} className="px-3 py-1 rounded-lg bg-blue-600 text-white hover:bg-blue-700">Acknowledge</button>
                <button onClick={() => update(a.id,'Resolved')} className="px-3 py-1 rounded-lg bg-green-600 text-white hover:bg-green-700">Resolve</button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="border rounded-lg p-4">
        <div className="font-semibold mb-3">Incident History</div>
        <div className="text-sm text-slate-600">No assigned incidents yet.</div>
      </div>
    </div>
  )
}

