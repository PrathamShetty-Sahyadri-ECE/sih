export default function HomePage() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <section className="card p-4">
        <h2 className="mb-2 text-lg font-semibold text-primary">Circulars</h2>
        <ul className="list-disc pl-5 text-sm text-gray-700">
          <li>Annual Safety Review 2025</li>
          <li>Holiday Schedule Update</li>
        </ul>
      </section>
      <section className="card p-4">
        <h2 className="mb-2 text-lg font-semibold text-primary">News</h2>
        <p className="text-sm text-gray-700">New equipment procurement approved for Q4.</p>
      </section>
      <section className="card p-4">
        <h2 className="mb-2 text-lg font-semibold text-primary">HR Policies</h2>
        <p className="text-sm text-gray-700">Updated remote work policy effective next month.</p>
      </section>
      <section className="card p-4 md:col-span-2">
        <h2 className="mb-2 text-lg font-semibold text-primary">Incident Reports</h2>
        <p className="text-sm text-gray-700">View latest incident reports in the Incidents tab.</p>
      </section>
    </div>
  )
}

