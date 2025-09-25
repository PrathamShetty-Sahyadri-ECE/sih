import { useMemo, useRef, useState } from 'react'
import type { DocumentItem } from '../../types'
import { useAuth } from '../../core/auth/AuthContext'
import { useI18n } from '../../core/i18n/I18nContext'

function getFileType(file: File): DocumentItem['fileType'] {
  const type = file.type
  if (type.includes('pdf')) return 'pdf'
  if (type.includes('image')) return 'image'
  if (type.includes('word') || file.name.endsWith('.doc') || file.name.endsWith('.docx')) return 'word'
  if (type.includes('excel') || file.name.endsWith('.xls') || file.name.endsWith('.xlsx') || file.name.endsWith('.csv')) return 'excel'
  return 'other'
}

export default function DocumentsPage() {
  const { user } = useAuth()
  const { t } = useI18n()
  const [items, setItems] = useState<Array<DocumentItem>>([])
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement | null>(null)

  function onFilesSelected(files: FileList | null) {
    if (!files || !user) return
    const now = new Date().toISOString()
    const newItems: Array<DocumentItem> = Array.from(files).map((f, idx) => ({
      id: `${Date.now()}_${idx}`,
      serial: String(items.length + idx + 1).padStart(4, '0'),
      fileName: f.name,
      uploaderId: user.employeeId,
      uploadDate: now,
      fileType: getFileType(f),
      url: URL.createObjectURL(f),
    }))
    setItems(prev => [...newItems, ...prev])
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault()
    onFilesSelected(e.dataTransfer.files)
  }

  function onDragOver(e: React.DragEvent) { e.preventDefault() }

  function remove(id: string) {
    setItems(prev => prev.filter(i => i.id !== id))
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items
    return items.filter(i => [i.serial, i.fileName, i.uploaderId, i.fileType].join(' ').toLowerCase().includes(q))
  }, [items, query])

  const canDelete = user?.role === 'admin'

  return (
    <div className="space-y-6">
      <div className="border-2 border-dashed rounded-lg p-6 text-center text-slate-600 bg-sky-50/40">
        <div className="mb-2">{t('drop_files')}</div>
        <div className="flex items-center justify-center gap-3">
          <button onClick={() => inputRef.current?.click()} className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-blue-700">{t('upload')}</button>
          <input ref={inputRef} type="file" multiple onChange={(e) => onFilesSelected(e.target.files)} className="hidden" />
        </div>
        <div onDrop={onDrop} onDragOver={onDragOver} className="mt-4 h-24 rounded-lg border-2 border-dashed border-slate-300 grid place-items-center text-sm text-slate-500">Drag & Drop Zone</div>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-lg font-semibold">{t('documents')}</div>
        <input value={query} onChange={e => setQuery(e.target.value)} placeholder={t('search')} className="border rounded-lg px-3 py-2" />
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-100 text-slate-700">
            <tr>
              <th className="text-left p-2">{t('serial_number')}</th>
              <th className="text-left p-2">{t('file_name')}</th>
              <th className="text-left p-2">{t('uploader_id')}</th>
              <th className="text-left p-2">{t('upload_date')}</th>
              <th className="text-left p-2">{t('file_type')}</th>
              <th className="text-left p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((i, idx) => (
              <tr key={i.id} className={idx % 2 ? 'bg-white' : 'bg-slate-50'}>
                <td className="p-2">{i.serial}</td>
                <td className="p-2">{i.fileName}</td>
                <td className="p-2">{i.uploaderId}</td>
                <td className="p-2">{new Date(i.uploadDate).toLocaleString()}</td>
                <td className="p-2">{i.fileType}</td>
                <td className="p-2 flex gap-2">
                  <a className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200" href={i.url} target="_blank" rel="noreferrer">Preview</a>
                  <a className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-slate-200" href={i.url} download>Download</a>
                  {canDelete && (
                    <button onClick={() => remove(i.id)} className="px-3 py-1 rounded-lg bg-red-600 text-white hover:bg-red-700">Delete</button>
                  )}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td colSpan={6} className="p-4 text-center text-slate-600">No documents</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

