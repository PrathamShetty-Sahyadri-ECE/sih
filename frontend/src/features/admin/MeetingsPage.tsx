import { useState } from 'react'

type Member = { id: string; name: string; email: string; attending?: boolean }

const defaultMembers: Array<Member> = [
  { id: 'm1', name: 'Chair', email: 'chair@example.com', attending: true },
  { id: 'm2', name: 'Ops Lead', email: 'ops@example.com', attending: false },
  { id: 'm3', name: 'Safety Officer', email: 'safety@example.com', attending: true },
]

export default function MeetingsPage() {
  const [members, setMembers] = useState<Array<Member>>(defaultMembers)
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [agenda, setAgenda] = useState('')
  const [feedback, setFeedback] = useState<string | null>(null)

  function sendInvites(e: React.FormEvent) {
    e.preventDefault()
    setFeedback(`Invites sent to ${members.filter(m => m.attending).length} members`)
    setTimeout(() => setFeedback(null), 2500)
  }

  function toggleAttendance(id: string) {
    setMembers(prev => prev.map(m => (m.id === id ? { ...m, attending: !m.attending } : m)))
  }

  return (
    <div className="space-y-6">
      <div className="border rounded-lg p-4 bg-white">
        <div className="font-semibold mb-3">Board Members</div>
        <div className="divide-y">
          {members.map(m => (
            <div key={m.id} className="py-2 flex items-center justify-between">
              <div>
                <div className="font-medium">{m.name}</div>
                <div className="text-sm text-slate-600">{m.email}</div>
              </div>
              <label className="flex items-center gap-2 text-sm">
                <input type="checkbox" checked={!!m.attending} onChange={() => toggleAttendance(m.id)} />
                Attending
              </label>
            </div>
          ))}
        </div>
      </div>

      <form onSubmit={sendInvites} className="border rounded-lg p-4 bg-white">
        <div className="font-semibold mb-3">Schedule Meeting</div>
        {feedback && <div className="mb-3 text-green-700 bg-green-50 border border-green-200 rounded p-2 text-sm">{feedback}</div>}
        <div className="grid md:grid-cols-3 gap-3">
          <input type="date" value={date} onChange={e => setDate(e.target.value)} className="border rounded-lg px-3 py-2" />
          <input type="time" value={time} onChange={e => setTime(e.target.value)} className="border rounded-lg px-3 py-2" />
          <input placeholder="Agenda" value={agenda} onChange={e => setAgenda(e.target.value)} className="border rounded-lg px-3 py-2" />
        </div>
        <div className="mt-3">
          <button className="px-4 py-2 rounded-lg bg-primary text-white hover:bg-blue-700">Send Invites</button>
        </div>
      </form>

      <div className="border rounded-lg p-4 bg-white">
        <div className="font-semibold mb-3">Attendance</div>
        <div className="text-sm text-slate-600">Dummy data:</div>
        <ul className="list-disc pl-5 text-sm text-slate-700">
          <li>Chair • Present</li>
          <li>Ops Lead • Absent</li>
          <li>Safety Officer • Present</li>
        </ul>
      </div>
    </div>
  )
}

