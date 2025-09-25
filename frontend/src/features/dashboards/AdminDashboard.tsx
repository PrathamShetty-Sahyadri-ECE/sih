export default function AdminDashboard() {
  return (
    <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      <Card title="Circulars" />
      <Card title="News" />
      <Card title="HR Policies" />
      <Card title="Incident Reports" />
      <Card title="Documents" />
      <Card title="Board Meetings" />
    </div>
  )
}

function Card({ title }: { title: string }) {
  return (
    <div className="border rounded-lg p-4 bg-white">
      <div className="font-semibold text-slate-800 mb-2">{title}</div>
      <div className="text-sm text-slate-600">No data yet.</div>
    </div>
  )
}

