import { motion } from "framer-motion"
import { FileText, Mic, Kanban, Target } from "lucide-react"
import AppLayout from "../components/AppLayout.jsx"
import StatCard from "../components/StatCard.jsx"
import ReadinessRing from "../components/ReadinessRing.jsx"
import { user, dashboardStats, recentActivity } from "../data/mockData.js"

const icons = { "Resume Score": FileText, "Mock Interviews": Mic, Applications: Kanban, "Skill Gaps": Target }

export default function Dashboard() {
  return (
    <AppLayout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-2 bg-ink rounded-3xl p-7 flex items-center justify-between overflow-hidden relative"
        >
          <div className="pointer-events-none absolute -right-10 -top-16 w-56 h-56 rounded-full bg-moss/25 blur-[80px]" />
          <div className="relative">
            <p className="text-slate-soft text-sm">Welcome back</p>
            <h1 className="font-display italic text-3xl font-medium text-white mt-0.5">
              {user.name.split(" ")[0]}
            </h1>
            <p className="text-slate-soft text-sm mt-3">
              Target role: <span className="text-white">{user.targetRole}</span>
            </p>
          </div>
          <div className="relative">
            <ReadinessRing value={user.readiness} size={104} dark />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="bg-surface border border-line rounded-3xl p-6 flex flex-col justify-center"
        >
          <p className="text-sm text-slate">Readiness breakdown</p>
          <p className="text-sm text-ink mt-2 leading-relaxed">
            Resume and interview practice are pulling your score up — closing
            the <span className="text-coral font-medium">3 open skill gaps</span> is
            the fastest way to move it further.
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {dashboardStats.map((s) => (
          <StatCard key={s.id} title={s.label} value={s.value} trend={s.trend} icon={icons[s.label]} />
        ))}
      </div>

      <div className="bg-surface border border-line rounded-3xl p-6">
        <h2 className="font-display font-bold text-ink mb-4">Recent activity</h2>
        <ul className="flex flex-col divide-y divide-line">
          {recentActivity.map((a) => (
            <li key={a.id} className="flex items-center justify-between text-sm py-3 first:pt-0 last:pb-0">
              <span className="text-ink">{a.text}</span>
              <span className="text-slate text-xs shrink-0 ml-4">{a.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </AppLayout>
  )
}
