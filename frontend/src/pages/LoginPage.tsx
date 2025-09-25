import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/lib/auth'
import { useAppState, AppStateProvider } from '@/store/appState'

function LoginInner() {
  const { login, failedAttempts } = useAuth()
  const navigate = useNavigate()
  const [employeeId, setEmployeeId] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  const fails = failedAttempts[employeeId] || 0

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const res = await login(employeeId.trim(), password)
    setLoading(false)
    if (res.ok) {
      const role = employeeId.startsWith('A') ? 'admin' : employeeId.startsWith('E') ? 'engineer' : 'staff'
      navigate(role === 'admin' ? '/admin' : role === 'engineer' ? '/engineer' : '/staff')
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-white to-blue-50">
      <div className="card w-full max-w-md p-6">
        <h1 className="mb-6 text-center text-2xl font-semibold text-primary">Employee Login</h1>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Employee ID</label>
            <input className="input" value={employeeId} onChange={e => setEmployeeId(e.target.value)} required />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Password</label>
            <input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>
          {fails >= 5 && (
            <div className="rounded-md border border-red-200 bg-red-50 p-2 text-sm text-red-700">Account Locked – Contact Admin</div>
          )}
          <button className="btn w-full" disabled={loading || fails >= 5}>{loading ? 'Signing in...' : 'Login'}</button>
          <div className="text-center text-xs text-gray-500">Try S1001/E2001/A3001 with password "password"</div>
        </form>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <AppStateProvider>
      <LoginInner />
    </AppStateProvider>
  )
}

