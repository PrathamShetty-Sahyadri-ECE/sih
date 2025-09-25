import React, { useRef, useState } from 'react'
import { UploadCloud } from 'lucide-react'

type Props = {
  onFiles: (files: FileList) => void
}

export default function FileUpload({ onFiles }: Props) {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [isOver, setIsOver] = useState(false)

  const handleDrop: React.DragEventHandler<HTMLDivElement> = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setIsOver(false)
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFiles(e.dataTransfer.files)
      e.dataTransfer.clearData()
    }
  }

  const openPicker = () => inputRef.current?.click()

  return (
    <div className="space-y-3">
      <input ref={inputRef} type="file" multiple onChange={(e) => e.target.files && onFiles(e.target.files)} className="hidden" accept=".pdf,image/*,.doc,.docx,.xls,.xlsx" />
      <button className="btn" onClick={openPicker}>Select Files</button>
      <div
        className={`flex cursor-pointer flex-col items-center justify-center rounded-md border-2 border-dashed p-8 text-center ${isOver ? 'border-primary bg-blue-50' : 'border-gray-300'}`}
        onClick={openPicker}
        onDragOver={(e) => { e.preventDefault(); setIsOver(true) }}
        onDragLeave={() => setIsOver(false)}
        onDrop={handleDrop}
      >
        <UploadCloud className="mb-2 h-8 w-8 text-primary" />
        <div className="text-sm text-gray-700">Drop files here or click to upload</div>
      </div>
    </div>
  )
}

