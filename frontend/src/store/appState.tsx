import React, { createContext, useContext, useMemo, useState } from 'react'
import type { Language } from '@/lib/i18n'

export interface DocumentItem {
  id: string
  serial: string
  fileName: string
  uploaderId: string
  uploadDate: string
  fileType: 'pdf' | 'image' | 'word' | 'excel'
  url?: string
}

export type IncidentType = 'Safety' | 'Electrical' | 'Track' | 'Fire'
export type IncidentStatus = 'Pending' | 'Acknowledged' | 'Resolved'

export interface IncidentReport {
  id: string
  serial: string
  fileName: string
  uploaderId: string
  uploadDate: string
  type: IncidentType
  status: IncidentStatus
}

export interface IncidentAlert {
  id: string
  title: string
  time: string
  location: string
  urgency: 'Low' | 'Medium' | 'High'
  reportId?: string
  status: IncidentStatus
}

interface AppStateContextValue {
  language: Language
  setLanguage: (l: Language) => void
  documents: DocumentItem[]
  addDocuments: (items: DocumentItem[]) => void
  removeDocument: (id: string) => void
  incidentReports: IncidentReport[]
  addIncidentReport: (r: IncidentReport) => void
  updateIncidentStatus: (id: string, status: IncidentStatus) => void
  alerts: IncidentAlert[]
  addAlert: (a: IncidentAlert) => void
}

const CTX = createContext<AppStateContextValue | null>(null)

const DOCS_KEY = 'govportal_documents'
const REPORTS_KEY = 'govportal_reports'
const ALERTS_KEY = 'govportal_alerts'
const LANG_KEY = 'govportal_lang'

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [language, setLang] = useState<'en'|'ml'>(() => (localStorage.getItem(LANG_KEY) as 'en'|'ml') || 'en')
  const [documents, setDocuments] = useState<DocumentItem[]>(() => {
    const raw = localStorage.getItem(DOCS_KEY)
    return raw ? JSON.parse(raw) : []
  })
  const [incidentReports, setIncidentReports] = useState<IncidentReport[]>(() => {
    const raw = localStorage.getItem(REPORTS_KEY)
    return raw ? JSON.parse(raw) : []
  })
  const [alerts, setAlerts] = useState<IncidentAlert[]>(() => {
    const raw = localStorage.getItem(ALERTS_KEY)
    return raw ? JSON.parse(raw) : []
  })

  const persist = (key: string, value: unknown) => localStorage.setItem(key, JSON.stringify(value))

  const addDocuments = (items: DocumentItem[]) => {
    const next = [...items, ...documents]
    setDocuments(next)
    persist(DOCS_KEY, next)
  }

  const removeDocument = (id: string) => {
    const next = documents.filter(d => d.id !== id)
    setDocuments(next)
    persist(DOCS_KEY, next)
  }

  const addIncidentReport = (r: IncidentReport) => {
    const next = [r, ...incidentReports]
    setIncidentReports(next)
    persist(REPORTS_KEY, next)
  }

  const updateIncidentStatus = (id: string, status: IncidentStatus) => {
    const next = incidentReports.map(r => r.id === id ? { ...r, status } : r)
    setIncidentReports(next)
    persist(REPORTS_KEY, next)
    setAlerts(prev => prev.map(a => a.reportId === id ? { ...a, status } : a))
  }

  const addAlert = (a: IncidentAlert) => {
    const next = [a, ...alerts]
    setAlerts(next)
    persist(ALERTS_KEY, next)
  }

  const setLanguage = (l: Language) => {
    setLang(l)
    localStorage.setItem(LANG_KEY, l)
  }

  const value = useMemo<AppStateContextValue>(() => ({ language, setLanguage, documents, addDocuments, removeDocument, incidentReports, addIncidentReport, updateIncidentStatus, alerts, addAlert }), [language, documents, incidentReports, alerts])
  return <CTX.Provider value={value}>{children}</CTX.Provider>
}

export function useAppState() {
  const ctx = useContext(CTX)
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider')
  return ctx
}

