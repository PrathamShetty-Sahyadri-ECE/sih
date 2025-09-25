import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'

export type Role = 'staff' | 'engineer' | 'admin'

export interface User {
  employeeId: string
  role: Role
  name: string
  locked?: boolean
}

interface AuthContextValue {
  user: User | null
  failedAttempts: Record<string, number>
  login: (employeeId: string, password: string) => Promise<{ ok: boolean; message?: string }>
  logout: () => void
  lockouts: Array<{ employeeId: string; timestamp: number }>
}

const AuthContext = createContext<AuthContextValue | null>(null)

const USERS: Array<{ employeeId: string; password: string; role: Role; name: string }> = [
  { employeeId: 'S1001', password: 'password', role: 'staff', name: 'Staff One' },
  { employeeId: 'E2001', password: 'password', role: 'engineer', name: 'Engineer One' },
  { employeeId: 'A3001', password: 'password', role: 'admin', name: 'Admin One' },
]

const FAILED_KEY = 'govportal_failed_attempts'
const LOCK_KEY = 'govportal_lockouts'
const USER_KEY = 'govportal_user'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [failedAttempts, setFailedAttempts] = useState<Record<string, number>>({})
  const [lockouts, setLockouts] = useState<Array<{ employeeId: string; timestamp: number }>>([])

  useEffect(() => {
    const storedUser = localStorage.getItem(USER_KEY)
    const storedFails = localStorage.getItem(FAILED_KEY)
    const storedLocks = localStorage.getItem(LOCK_KEY)
    if (storedUser) setUser(JSON.parse(storedUser))
    if (storedFails) setFailedAttempts(JSON.parse(storedFails))
    if (storedLocks) setLockouts(JSON.parse(storedLocks))
  }, [])

  useEffect(() => {
    localStorage.setItem(FAILED_KEY, JSON.stringify(failedAttempts))
  }, [failedAttempts])

  useEffect(() => {
    localStorage.setItem(LOCK_KEY, JSON.stringify(lockouts))
  }, [lockouts])

  const login = async (employeeId: string, password: string) => {
    const currentFails = failedAttempts[employeeId] || 0
    if (currentFails >= 5) {
      toast.error('Account Locked – Contact Admin')
      return { ok: false, message: 'locked' }
    }

    const record = USERS.find(u => u.employeeId === employeeId)
    if (!record || record.password !== password) {
      const newFails = currentFails + 1
      const next = { ...failedAttempts, [employeeId]: newFails }
      setFailedAttempts(next)
      if (newFails >= 5) {
        setLockouts(prev => [...prev, { employeeId, timestamp: Date.now() }])
        toast.error('Account Locked – Contact Admin')
      } else {
        toast.error('Invalid credentials')
      }
      return { ok: false, message: 'invalid' }
    }

    const newUser: User = { employeeId: record.employeeId, role: record.role, name: record.name }
    setUser(newUser)
    localStorage.setItem(USER_KEY, JSON.stringify(newUser))
    setFailedAttempts(prev => ({ ...prev, [employeeId]: 0 }))
    return { ok: true }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem(USER_KEY)
  }

  const value = useMemo<AuthContextValue>(() => ({ user, failedAttempts, login, logout, lockouts }), [user, failedAttempts, lockouts])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

