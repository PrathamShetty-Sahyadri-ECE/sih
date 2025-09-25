import { useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { useTranslation } from 'react-i18next';
import { Button } from '../../components/ui/Button';
import { Link } from 'react-router-dom';

const accept = {
  'application/pdf': ['.pdf'],
  'image/*': ['.png', '.jpg', '.jpeg', '.gif'],
  'application/msword': ['.doc'],
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
  'application/vnd.ms-excel': ['.xls'],
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
};

function Upload() {
  const { t } = useTranslation();
  const [files, setFiles] = useState<File[]>([]);
  const onDrop = (acceptedFiles: File[]) => setFiles((prev) => [...prev, ...acceptedFiles]);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop, accept });

  return (
    <div className="min-h-screen bg-sky-50">
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="mb-4 flex justify-between items-center">
          <Link to={-1 as any} className="text-sky-700">← Back</Link>
        </div>
        <div className="bg-white border rounded p-6">
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded p-8 text-center ${isDragActive ? 'border-sky-700 bg-sky-50' : 'border-slate-300'}`}
          >
            <input {...getInputProps()} />
            <div className="text-slate-700">{t('dropHere')}</div>
            <div className="mt-3">
              <Button type="button">{t('chooseFile')}</Button>
            </div>
          </div>
          {files.length > 0 && (
            <div className="mt-4">
              <div className="font-medium mb-2">Selected</div>
              <ul className="list-disc ml-5 text-sm text-slate-700">
                {files.map((f, i) => (
                  <li key={i}>{f.name}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Upload;

