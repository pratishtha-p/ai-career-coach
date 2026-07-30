import { CheckCircle2, CircleDashed, Circle } from "lucide-react"
import AppLayout from "../components/AppLayout.jsx"
import { roadmap } from "../data/mockData.js"

const statusMeta = {
  done: { label: "Done", style: "bg-sage/10 text-sage", icon: CheckCircle2 },
  "in-progress": { label: "In progress", style: "bg-bloom/10 text-bloom", icon: CircleDashed },
  todo: { label: "To do", style: "bg-slate-soft/10 text-slate", icon: Circle },
}

export default function Roadmap() {
  return (
    <AppLayout>
      <h1 className="font-display text-3xl font-semibold text-ink mb-1.5">Career Roadmap</h1>
      <p className="text-slate text-sm mb-6">
        The skill gaps between your resume today and your target role.
      </p>

      <div className="bg-surface border border-line rounded-2xl p-6 max-w-2xl">
        <ol className="flex flex-col divide-y divide-line">
          {roadmap.map((step, i) => {
            const meta = statusMeta[step.status]
            const Icon = meta.icon
            return (
              <li key={step.id} className="flex items-center gap-4 py-3.5 first:pt-0 last:pb-0">
                <span className="font-display text-xs font-bold text-slate-soft w-5">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <Icon size={16} className={meta.style.split(" ")[1]} />
                <span className="flex-1 text-sm text-ink">{step.title}</span>
                <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${meta.style}`}>
                  {meta.label}
                </span>
              </li>
            )
          })}
        </ol>
      </div>
    </AppLayout>
  )
}
