import React, { createContext, useContext, useMemo, useState } from 'react'

export type Notification = { id: string; title: string; time: string }

type Ctx = {
  list: Array<Notification>
  push: (n: Omit<Notification, 'id'>) => void
  remove: (id: string) => void
}

const C = createContext<Ctx | undefined>(undefined)

export function NotificationsProvider({ children }: { children: React.ReactNode }) {
  const [list, setList] = useState<Array<Notification>>([])
  const push = (n: Omit<Notification, 'id'>) => {
    const id = `${Date.now()}`
    setList(prev => [{ id, ...n }, ...prev].slice(0, 20))
    setTimeout(() => remove(id), 5000)
  }
  const remove = (id: string) => setList(prev => prev.filter(x => x.id !== id))
  const value = useMemo(() => ({ list, push, remove }), [list])
  return <C.Provider value={value}>{children}</C.Provider>
}

export function useNotifications() {
  const ctx = useContext(C)
  if (!ctx) throw new Error('useNotifications must be used within NotificationsProvider')
  return ctx
}

