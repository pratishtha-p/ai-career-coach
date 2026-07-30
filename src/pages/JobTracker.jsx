import AppLayout from "../components/AppLayout.jsx"
import { jobColumns } from "../data/mockData.js"

const columnAccent = {
  saved: "bg-slate-soft/10 text-slate",
  applied: "bg-moss/10 text-moss",
  interview: "bg-bloom/10 text-bloom",
  offer: "bg-sage/10 text-sage",
}

export default function JobTracker() {
  return (
    <AppLayout>
      <h1 className="font-display text-3xl font-semibold text-ink mb-1.5">Job Application Tracker</h1>
      <p className="text-slate text-sm mb-6">
        A Kanban view of every application, from saved to offer.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {jobColumns.map((col) => (
          <div key={col.id} className="bg-surface border border-line rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display font-bold text-ink text-sm">{col.title}</h3>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${columnAccent[col.id]}`}>
                {col.jobs.length}
              </span>
            </div>
            <div className="flex flex-col gap-2">
              {col.jobs.length === 0 && (
                <p className="text-xs text-slate italic">No applications yet</p>
              )}
              {col.jobs.map((job) => (
                <div
                  key={job.id}
                  className="border border-line rounded-xl p-3 hover:border-moss/40 hover:shadow-lift transition-all"
                >
                  <p className="text-sm font-medium text-ink">{job.company}</p>
                  <p className="text-xs text-slate">{job.role}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </AppLayout>
  )
}
