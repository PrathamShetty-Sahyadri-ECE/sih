import { useState } from 'react'
import FileUpload from '@/components/FileUpload'
import { useAppState } from '@/store/appState'
import { useAuth } from '@/lib/auth'
import { toast } from 'sonner'

export default function UploadPage() {
  const { addDocuments, addIncidentReport, addAlert } = useAppState()
  const { user } = useAuth()
  const [asIncident, setAsIncident] = useState(false)
  const [incidentType, setIncidentType] = useState<'Safety'|'Electrical'|'Track'|'Fire'>('Safety')

  const onFiles = (files: FileList) => {
    const now = new Date()
    const items = Array.from(files).map((f, idx) => {
      const ext = f.name.split('.').pop()?.toLowerCase()
      const type = ext && ['pdf','png','jpg','jpeg','gif'].includes(ext) ? (ext === 'pdf' ? 'pdf' : 'image') : (ext && ['doc','docx'].includes(ext) ? 'word' : 'excel')
      const id = crypto.randomUUID()
      return {
        id,
        serial: `${now.getFullYear()}-${now.getTime()}-${idx+1}`,
        fileName: f.name,
        uploaderId: user!.employeeId,
        uploadDate: now.toLocaleString(),
        fileType: type as any,
        url: URL.createObjectURL(f)
      }
    })
    addDocuments(items)

    if (asIncident) {
      items.forEach(item => {
        const report = {
          id: item.id,
          serial: item.serial,
          fileName: item.fileName,
          uploaderId: item.uploaderId,
          uploadDate: item.uploadDate,
          type: incidentType,
          status: 'Pending' as const,
        }
        addIncidentReport(report)
        addAlert({
          id: crypto.randomUUID(),
          title: `New ${incidentType} Incident: ${item.fileName}`,
          time: new Date().toLocaleTimeString(),
          location: 'Depot A',
          urgency: 'High',
          reportId: report.id,
          status: 'Pending'
        })
      })
    }

    toast.success('Uploaded successfully')
  }

  return (
    <div className="card space-y-4 p-4">
      <h2 className="text-lg font-semibold text-primary">Upload</h2>
      <div className="flex items-center gap-3">
        <label className="inline-flex items-center gap-2 text-sm">
          <input type="checkbox" checked={asIncident} onChange={e => setAsIncident(e.target.checked)} /> Upload as Incident Report
        </label>
        {asIncident && (
          <select className="input max-w-xs" value={incidentType} onChange={e => setIncidentType(e.target.value as any)}>
            <option>Safety</option>
            <option>Electrical</option>
            <option>Track</option>
            <option>Fire</option>
          </select>
        )}
      </div>
      <FileUpload onFiles={onFiles} />
    </div>
  )
}

