import React, { createContext, useContext, useMemo, useState } from 'react'

type Lang = 'en' | 'ml'

type Dictionary = Record<string, { en: string; ml: string }>

const dict: Dictionary = {
  app_title: { en: 'Rail Ops Portal', ml: 'റെയിൽ ഓപ്സ് പോർട്ടൽ' },
  login: { en: 'Login', ml: 'ലോഗിൻ' },
  employee_id: { en: 'Employee ID', ml: 'തൊഴിലാളി ഐഡി' },
  password: { en: 'Password', ml: 'പാസ്‌വേഡ്' },
  account_locked: { en: 'Account Locked – Contact Admin', ml: 'അക്കൗണ്ട് ലോക്ക് ചെയ്തു – അഡ്മിനെ ബന്ധപ്പെടുക' },
  invalid_credentials: { en: 'Invalid credentials', ml: 'അസാധുവായ ക്രെഡൻഷ്യൽസ്' },
  logout: { en: 'Logout', ml: 'ലോഗൗട്ട്' },
  documents: { en: 'Documents', ml: 'ഡോക്യുമെന്റുകൾ' },
  upload: { en: 'Upload', ml: 'അപ്‌ലോഡ്' },
  incidents: { en: 'Incidents', ml: 'ഇൻസിഡന്റുകൾ' },
  meetings: { en: 'Meetings', ml: 'യോഗങ്ങൾ' },
  security: { en: 'Security', ml: 'സുരക്ഷ' },
  home: { en: 'Home', ml: 'ഹോം' },
  language: { en: 'Language', ml: 'ഭാഷ' },
  english: { en: 'English', ml: 'ഇംഗ്ലീഷ്' },
  malayalam: { en: 'Malayalam', ml: 'മലയാളം' },
  drop_files: { en: 'Drop files here or click to upload', ml: 'ഇവിടെ ഫയലുകൾ ഇടുക അല്ലെങ്കിൽ ക്ലിക്ക് ചെയ്യുക' },
  search: { en: 'Search', ml: 'തിരയുക' },
  serial_number: { en: 'Serial Number', ml: 'ക്രമ സംഖ്യ' },
  file_name: { en: 'File Name', ml: 'ഫയൽ പേര്' },
  uploader_id: { en: 'Uploader ID', ml: 'അപ്‌ലോഡർ ഐഡി' },
  upload_date: { en: 'Upload Date', ml: 'അപ്‌ലോഡ് തീയതി' },
  file_type: { en: 'File Type', ml: 'ഫയൽ തരം' },
  preview: { en: 'Preview', ml: 'പ്രിവ്യൂ' },
  download: { en: 'Download', ml: 'ഡൗൺലോഡ്' },
  delete: { en: 'Delete', ml: 'ഡിലീറ്റ്' },
  acknowledged: { en: 'Acknowledged', ml: 'അംഗീകരിച്ചു' },
  resolved: { en: 'Resolved', ml: 'പരിഹരിച്ചു' },
  pending: { en: 'Pending', ml: 'പെൻഡിംഗ്' },
  incident_reports: { en: 'Incident Reports', ml: 'ഇൻസിഡന്റ് റിപ്പോർട്ടുകൾ' },
  incident_alerts: { en: 'Incident Alerts', ml: 'ഇൻസിഡന്റ് അലർട്ടുകൾ' },
}

type I18nContextType = {
  lang: Lang
  t: (key: keyof typeof dict) => string
  toggle: () => void
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('en')
  const t = (key: keyof typeof dict) => dict[key][lang]
  const value = useMemo(() => ({ lang, t, toggle: () => setLang(l => (l === 'en' ? 'ml' : 'en')) }), [lang])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}

