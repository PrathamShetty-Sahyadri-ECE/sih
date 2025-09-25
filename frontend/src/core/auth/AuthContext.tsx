import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import type { User, Role, FailedLoginAttempt } from '../../types'

type AuthContextType = {
  user: User | null
  isLocked: (employeeId: string) => boolean
  failedAttempts: Array<FailedLoginAttempt>
  login: (employeeId: string, password: string) => Promise<{ ok: true } | { ok: false; reason: 'locked' | 'invalid' }>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const MAX_FAILED = 5

const DUMMY_NAMES: Record<Role, string> = {
  staff: 'Staff User',
  engineer: 'Engineer User',
  admin: 'Admin User',
}

function deriveRoleFromEmployeeId(employeeId: string): Role | null {
  const id = employeeId.trim().toUpperCase()
  if (id.startsWith('A')) return 'admin'
  if (id.startsWith('E')) return 'engineer'
  if (id.startsWith('S')) return 'staff'
  return null
}

type PersistShape = {
  user: User | null
  failedById: Record<string, number>
  failedLog: Array<FailedLoginAttempt>
}

const STORAGE_KEY = 'railops_auth_v1'

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [failedById, setFailedById] = useState<Record<string, number>>({})
  const [failedLog, setFailedLog] = useState<Array<FailedLoginAttempt>>([])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw) as PersistShape
        setUser(parsed.user)
        setFailedById(parsed.failedById || {})
        setFailedLog(parsed.failedLog || [])
      }
    } catch {}
  }, [])

  useEffect(() => {
    const payload: PersistShape = { user, failedById, failedLog }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  }, [user, failedById, failedLog])

  // Lock only when failures exceed 5 attempts (i.e., 6th and beyond)
  const isLocked = (employeeId: string) => (failedById[employeeId] || 0) > MAX_FAILED

  async function login(employeeId: string, password: string) {
    const id = employeeId.trim()
    if (!id) return { ok: false as const, reason: 'invalid' as const }
    if (isLocked(id)) return { ok: false as const, reason: 'locked' as const }

    // Dummy auth: password must be 'password123'
    const role = deriveRoleFromEmployeeId(id)
    const correct = password === 'password123' && role !== null
    if (!correct) {
      let nextCount = 0
      setFailedById(prev => {
        nextCount = (prev[id] || 0) + 1
        return { ...prev, [id]: nextCount }
      })
      setFailedLog(prev => [{ employeeId: id, timestamp: new Date().toISOString() }, ...prev].slice(0, 200))
      return { ok: false as const, reason: nextCount > MAX_FAILED ? 'locked' : 'invalid' }
    }

    setUser({ employeeId: id, role: role!, name: DUMMY_NAMES[role!] })
    return { ok: true as const }
  }

  function logout() {
    setUser(null)
  }

  const value = useMemo<AuthContextType>(
    () => ({ user, isLocked, failedAttempts: failedLog, login, logout }),
    [user, failedLog]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

