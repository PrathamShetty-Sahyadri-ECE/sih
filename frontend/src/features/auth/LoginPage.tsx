import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../core/auth/AuthContext'
import { useI18n } from '../../core/i18n/I18nContext'

export default function LoginPage() {
  const { login, isLocked } = useAuth()
  const { t } = useI18n()
  const navigate = useNavigate()
  const [employeeId, setEmployeeId] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError(null)
    if (isLocked(employeeId)) {
      setError(t('account_locked'))
      return
    }
    const result = await login(employeeId, password)
    if (!result.ok) {
      setError(result.reason === 'locked' ? t('account_locked') : t('invalid_credentials'))
      return
    }
    const prefix = employeeId.trim().toUpperCase()[0]
    if (prefix === 'A') navigate('/admin')
    else if (prefix === 'E') navigate('/engineer')
    else navigate('/staff')
  }

  return (
    <div className="min-h-screen grid place-items-center bg-gradient-to-b from-white to-sky-50">
      <form onSubmit={onSubmit} className="w-full max-w-sm border rounded-lg p-6 bg-white shadow-sm">
        <h1 className="text-xl font-semibold text-slate-800 mb-4">{t('login')}</h1>
        {error && (
          <div className="mb-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded p-2">
            {error}
          </div>
        )}
        <label className="block text-sm text-slate-700 mb-1">{t('employee_id')}</label>
        <input value={employeeId} onChange={e => setEmployeeId(e.target.value)} className="w-full border rounded-lg px-3 py-2 mb-3 focus:outline-none focus:ring focus:ring-sky-200" placeholder="A123 / E456 / S789" />
        <label className="block text-sm text-slate-700 mb-1">{t('password')}</label>
        <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full border rounded-lg px-3 py-2 mb-4 focus:outline-none focus:ring focus:ring-sky-200" placeholder="password123" />
        <button className="w-full bg-primary text-white rounded-lg py-2 hover:bg-blue-700">{t('login')}</button>
      </form>
    </div>
  )
}

