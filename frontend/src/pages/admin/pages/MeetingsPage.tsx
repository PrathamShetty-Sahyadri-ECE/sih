import { useMemo, useState } from 'react'

interface Member { name: string; email: string }

const MEMBERS: Member[] = [
  { name: 'Alice Thomas', email: 'alice@gov.example' },
  { name: 'Binu Kumar', email: 'binu@gov.example' },
  { name: 'Chitra Nair', email: 'chitra@gov.example' },
  { name: 'Dinesh Rao', email: 'dinesh@gov.example' },
]

export default function MeetingsPage() {
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [agenda, setAgenda] = useState('')
  const [selected, setSelected] = useState<string[]>([])
  const [attendance] = useState<Array<{ name: string; email: string; present: boolean }>>([
    { name: 'Alice Thomas', email: 'alice@gov.example', present: true },
    { name: 'Binu Kumar', email: 'binu@gov.example', present: false },
  ])

  const toggle = (email: string) => setSelected(prev => prev.includes(email) ? prev.filter(e => e !== email) : [...prev, email])

  const sendInvites = () => {
    alert(`Invites sent to: ${selected.join(', ')}\nAgenda: ${agenda}\n${date} ${time}`)
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <section className="card p-4">
        <h2 className="mb-3 text-lg font-semibold text-primary">Board Members</h2>
        <ul className="space-y-2">
          {MEMBERS.map(m => (
            <li key={m.email} className="flex items-center justify-between rounded-md border p-2">
              <div>
                <div className="font-medium">{m.name}</div>
                <div className="text-xs text-gray-500">{m.email}</div>
              </div>
              <label className="inline-flex items-center gap-2 text-sm">
                <input type="checkbox" checked={selected.includes(m.email)} onChange={() => toggle(m.email)} /> Select
              </label>
            </li>
          ))}
        </ul>
      </section>
      <section className="card p-4">
        <h2 className="mb-3 text-lg font-semibold text-primary">Schedule Meeting</h2>
        <div className="space-y-3">
          <input type="date" className="input" value={date} onChange={e => setDate(e.target.value)} />
          <input type="time" className="input" value={time} onChange={e => setTime(e.target.value)} />
          <textarea className="input h-24" placeholder="Agenda" value={agenda} onChange={e => setAgenda(e.target.value)} />
          <button className="btn" onClick={sendInvites} disabled={selected.length === 0 || !date || !time || !agenda}>Send Invites</button>
        </div>
      </section>
      <section className="card p-4 md:col-span-2">
        <h2 className="mb-3 text-lg font-semibold text-primary">Attendance (Dummy)</h2>
        <div className="overflow-x-auto">
          <table className="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {attendance.map(a => (
                <tr key={a.email}>
                  <td>{a.name}</td>
                  <td>{a.email}</td>
                  <td>{a.present ? 'Present' : 'Absent'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

