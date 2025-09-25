import { useMemo, useState } from 'react'
import { useAppState } from '@/store/appState'
import { Download, Eye, Trash2 } from 'lucide-react'
import { useAuth } from '@/lib/auth'

export default function DocumentsPage() {
  const { documents, removeDocument } = useAppState()
  const { user } = useAuth()
  const [query, setQuery] = useState('')
  const filtered = useMemo(() => {
    const q = query.toLowerCase()
    return documents.filter(d => d.fileName.toLowerCase().includes(q) || d.serial.toLowerCase().includes(q) || d.uploaderId.toLowerCase().includes(q))
  }, [documents, query])

  return (
    <div className="card p-4">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-primary">Documents</h2>
        <input className="input max-w-xs" placeholder="Search..." value={query} onChange={e => setQuery(e.target.value)} />
      </div>
      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Serial Number</th>
              <th>File Name</th>
              <th>Uploader ID</th>
              <th>Upload Date</th>
              <th>File Type</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filtered.map((d, idx) => (
              <tr key={d.id}>
                <td>{d.serial}</td>
                <td className="font-medium">{d.fileName}</td>
                <td>{d.uploaderId}</td>
                <td>{d.uploadDate}</td>
                <td className="uppercase">{d.fileType}</td>
                <td>
                  <div className="flex justify-end gap-2">
                    {d.url && <a className="inline-flex items-center rounded-md border px-2 py-1 text-xs" href={d.url} target="_blank" rel="noreferrer"><Eye className="mr-1 h-3 w-3" /> Preview</a>}
                    {d.url && <a className="inline-flex items-center rounded-md border px-2 py-1 text-xs" href={d.url} download><Download className="mr-1 h-3 w-3" /> Download</a>}
                    {user?.role === 'admin' && (
                      <button className="inline-flex items-center rounded-md border px-2 py-1 text-xs text-red-600" onClick={() => removeDocument(d.id)}>
                        <Trash2 className="mr-1 h-3 w-3" /> Delete
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="py-8 text-center text-sm text-gray-500">No documents</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

