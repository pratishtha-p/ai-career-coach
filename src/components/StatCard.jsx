// Reused across Dashboard, Resume Analyzer, and Job Tracker (see PPT
// Deep Dive slide). `icon` is optional so the component still works
// anywhere a plain stat is needed.
export default function StatCard({ title, value, trend, icon: Icon }) {
  return (
    <div className="bg-surface rounded-2xl border border-line p-5 flex flex-col gap-2 hover:shadow-lift hover:-translate-y-0.5 transition-all">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate">{title}</p>
        {Icon && (
          <div className="w-8 h-8 rounded-lg bg-moss/10 flex items-center justify-center">
            <Icon size={15} className="text-moss" />
          </div>
        )}
      </div>
      <h3 className="font-display text-2xl font-bold text-ink">{value}</h3>
      {trend && <span className="text-xs text-sage font-medium">{trend}</span>}
    </div>
  )
}
