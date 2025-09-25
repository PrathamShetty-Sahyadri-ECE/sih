export type Role = 'staff' | 'engineer' | 'admin'

export type User = {
  employeeId: string
  role: Role
  name: string
}

export type DocumentItem = {
  id: string
  serial: string
  fileName: string
  uploaderId: string
  uploadDate: string
  fileType: 'pdf' | 'image' | 'word' | 'excel' | 'other'
  url: string
}

export type IncidentType = 'Safety' | 'Electrical' | 'Track' | 'Fire'
export type IncidentStatus = 'Pending' | 'Acknowledged' | 'Resolved'

export type IncidentReport = {
  id: string
  serial: string
  title: string
  uploaderId: string
  uploadDate: string
  type: IncidentType
  status: IncidentStatus
  location?: string
  urgency?: 'Low' | 'Medium' | 'High' | 'Critical'
  attachmentUrl?: string
}

export type FailedLoginAttempt = {
  employeeId: string
  timestamp: string
}

