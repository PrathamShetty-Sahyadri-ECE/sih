export type Language = 'en' | 'ml'

const STRINGS = {
  en: {
    loginTitle: 'Employee Login',
    employeeId: 'Employee ID',
    password: 'Password',
    login: 'Login',
    accountLocked: 'Account Locked – Contact Admin',
    documents: 'Documents',
    upload: 'Upload',
    incidents: 'Incident Reports',
    incidentAlerts: 'Incident Alerts',
    meetings: 'Board Meetings',
    security: 'Security',
    logout: 'Logout',
    dropHere: 'Drop files here or click to upload',
    search: 'Search...'
  },
  ml: {
    loginTitle: 'തൊഴിലാളി ലോഗിൻ',
    employeeId: 'ജീവനക്കാരൻ ഐഡി',
    password: 'പാസ്‌വേഡ്',
    login: 'ലോഗിൻ',
    accountLocked: 'അക്കൗണ്ട് ലോക്കുചെയ്തിരിക്കുന്നു – അഡ്മിനെ ബന്ധപ്പെടുക',
    documents: 'പ്രമാണങ്ങൾ',
    upload: 'അപ്‌ലോഡ്',
    incidents: 'ഇൻസിഡന്റ് റിപ്പോർട്ടുകൾ',
    incidentAlerts: 'അലർട്ടുകൾ',
    meetings: 'ബോർഡ് മീറ്റിംഗുകൾ',
    security: 'സെക്യൂരിറ്റി',
    logout: 'ലോഗൗട്ട്',
    dropHere: 'ഫയലുകൾ ഇവിടെ ഇടുക അല്ലെങ്കിൽ ക്ലിക്ക് ചെയ്ത് അപ്‌ലോഡ് ചെയ്യുക',
    search: 'തിരയുക...'
  }
} as const

export function t(lang: Language, key: keyof typeof STRINGS['en']) {
  return STRINGS[lang][key]
}

