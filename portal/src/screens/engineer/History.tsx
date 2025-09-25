function History() {
  const items = [
    { id: 'R-5501', title: 'Overhead line inspection', status: 'Resolved' },
    { id: 'R-5502', title: 'Track clearance follow-up', status: 'Acknowledged' },
  ];
  return (
    <div className="grid gap-3">
      {items.map((x) => (
        <div key={x.id} className="bg-white border rounded p-3">
          <div className="font-medium text-sky-800">{x.id} — {x.title}</div>
          <div className="text-sm text-slate-600">{x.status}</div>
        </div>
      ))}
    </div>
  );
}

export default History;

