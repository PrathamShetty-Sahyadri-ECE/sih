import { useMemo, useRef, useState } from 'react'
import type { IncidentReport, IncidentType, IncidentStatus } from '../../types'
import { useAuth } from '../../core/auth/AuthContext'
import { useNotifications } from '../../core/notifications/NotificationsContext'

export default function IncidentReportsPage() {
  const { user } = useAuth()
  const [reports, setReports] = useState<Array<IncidentReport>>([])
  const [title, setTitle] = useState('')
  const [type, setType] = useState<IncidentType>('Safety')
  const [fileUrl, setFileUrl] = useState<string | undefined>(undefined)
  const inputRef = useRef<HTMLInputElement | null>(null)
  const { push } = useNotifications()

  function onFileChange(files: FileList | null) {
    if (!files || files.length === 0) return
    setFileUrl(URL.createObjectURL(files[0]))
  }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!user || !title) return
    const now = new Date().toISOString()
    const newReport: IncidentReport = {
      id: `${Date.now()}`,
      serial: String(reports.length + 1).padStart(4, '0'),
      title,
      uploaderId: user.employeeId,
      uploadDate: now,
      type,
      status: 'Pending',
      urgency: 'High',
      location: 'Depot 1',
      attachmentUrl: fileUrl,
    }
    setReports(prev => [newReport, ...prev])
    push({ title: `New ${type} incident: ${title}`, time: 'just now' })
    setTitle('')
    setType('Safety')
    setFileUrl(undefined)
  }

  function setStatus(id: string, status: IncidentStatus) {
    setReports(prev => prev.map(r => (r.id === id ? { ...r, status } : r)))
  }

  const grouped = useMemo(() => {
    return reports.reduce<Record<IncidentType, Array<IncidentReport>>>((acc, r) => {
      acc[r.type] = acc[r.type] || []
      acc[r.type].push(r)
      return acc
    }, { Safety: [], Electrical: [], Track: [], Fire: [] })
  }, [reports])

  return (
    <div className="space-y-6">
      <form onSubmit={submit} className="border rounded-lg p-4 bg-white">
        <div className="font-semibold mb-3">New Incident Report</div>
        <div className="grid md:grid-cols-3 gap-3">
          <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" className="border rounded-lg px-3 py-2" />
          <select value={type} onChange={e => setType(e.target.value as IncidentType)} className="border rounded-lg px-3 py-2">
            {['Safety','Electrical','Track','Fire'].map(x => <option key={x} value={x}>{x}</option>)}
          </select>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => inputRef.current?.click()} className="px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200">Attach File</button>
            <input ref={inputRef} type="file" className="hidden" onChange={e => onFileChange(e.target.files)} />
            {fileUrl && <span className="text-xs text-slate-600">File attached</span>}
          </div>
        </div>
        <div className="mt-3">
          <button className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-blue-700">Submit</button>
        </div>
      </form>

      {(['Safety','Electrical','Track','Fire'] as const).map(group => (
        <div key={group}>
          <div className="text-lg font-semibold mb-2">{group}</div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {grouped[group].length === 0 && (
              <div className="text-sm text-slate-500">No reports</div>
            )}
            {grouped[group].map(r => (
              <div key={r.id} className="border rounded-lg p-3 bg-white">
                <div className="font-medium">{r.title}</div>
                <div className="text-xs text-slate-600">{new Date(r.uploadDate).toLocaleString()} • {r.uploaderId}</div>
                <div className="mt-2 flex items-center gap-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${r.status==='Resolved'?'bg-green-600 text-white':r.status==='Acknowledged'?'bg-blue-100 text-blue-700':'bg-yellow-100 text-yellow-800'}`}>{r.status}</span>
                  {r.attachmentUrl && <a href={r.attachmentUrl} target="_blank" rel="noreferrer" className="text-sm text-blue-700 underline">View</a>}
                </div>
                <div className="mt-2 flex gap-2">
                  <button onClick={() => setStatus(r.id,'Acknowledged')} className="px-3 py-1 rounded-lg bg-blue-600 text-white hover:bg-blue-700">Acknowledge</button>
                  <button onClick={() => setStatus(r.id,'Resolved')} className="px-3 py-1 rounded-lg bg-green-600 text-white hover:bg-green-700">Resolve</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

