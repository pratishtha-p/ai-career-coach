import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { FileText, MessageSquare, Kanban, Map, Leaf, ArrowRight, TrendingUp } from "lucide-react"
import ReadinessRing from "../components/ReadinessRing.jsx"

const features = [
  { title: "Resume Analyzer", desc: "ATS-style score, missing keywords, and concrete fixes.", icon: FileText },
  { title: "AI Career Chat", desc: "Ask about roles, gaps, or interview prep, get structured guidance.", icon: MessageSquare },
  { title: "Job Tracker", desc: "A Kanban board for saved, applied, interview, and offer stages.", icon: Kanban },
  { title: "Career Roadmap", desc: "See exactly which skills stand between you and your target role.", icon: Map },
]

export default function Landing() {
  return (
    <div className="min-h-screen bg-cloud relative overflow-hidden">
      {/* faint organic blobs — sage, terracotta, gold, kept very soft */}
      <div className="pointer-events-none absolute -top-32 left-[8%] w-[420px] h-[420px] rounded-full bg-sage/20 blur-[110px]" />
      <div className="pointer-events-none absolute top-24 right-[6%] w-[380px] h-[380px] rounded-full bg-coral/10 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[520px] h-[300px] rounded-full bg-bloom/10 blur-[110px]" />

      <header className="relative max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2 font-display font-semibold text-lg text-ink">
          <div className="w-8 h-8 rounded-full bg-ink flex items-center justify-center">
            <Leaf className="text-bloom" size={16} />
          </div>
          AI Career Coach
        </div>
        <Link
          to="/login"
          className="text-sm font-medium text-ink px-5 py-2 rounded-full border border-line hover:bg-white hover:shadow-card transition-all"
        >
          Sign in
        </Link>
      </header>

      {/* signature hero — centered, editorial, quiet */}
      <section className="relative max-w-2xl mx-auto px-6 pt-16 pb-14 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <div className="w-px h-10 bg-line mb-6" />
          <div className="w-14 h-14 rounded-full bg-sage/15 flex items-center justify-center mb-6">
            <Leaf className="text-moss" size={24} />
          </div>

          <span className="text-xs font-medium tracking-[0.14em] uppercase text-slate-soft mb-4">
            B.Tech Summer Training Project
          </span>

          <h1 className="font-display italic text-5xl md:text-6xl font-medium text-ink leading-tight">
            Your Career Companion
          </h1>

          <p className="mt-6 font-display italic text-xl md:text-2xl text-slate max-w-md leading-snug">
            "Small progress every day leads to big opportunities."
          </p>

          <Link
            to="/login"
            className="inline-flex items-center gap-2 mt-9 bg-ink text-white px-8 py-3.5 rounded-full font-medium text-sm hover:bg-moss-light transition-colors shadow-lift"
          >
            Start Today <ArrowRight size={16} />
          </Link>

          <div className="w-px h-10 bg-line mt-14" />
        </motion.div>
      </section>

      {/* floating readiness preview — signature data element */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
        className="relative max-w-6xl mx-auto px-6 pb-20"
      >
        <div className="bg-ink rounded-3xl shadow-panel p-6 relative overflow-hidden max-w-sm mx-auto">
          <div className="pointer-events-none absolute -right-6 -top-10 w-40 h-40 rounded-full bg-bloom/20 blur-[60px]" />
          <p className="text-slate-soft text-xs relative">Placement readiness</p>
          <div className="flex items-center gap-4 mt-3 relative">
            <ReadinessRing value={68} size={88} dark />
            <div className="flex flex-col gap-2 text-xs text-slate-soft flex-1">
              <div className="flex items-center justify-between bg-white/5 rounded-lg px-3 py-2">
                <span>Resume score</span>
                <span className="text-white font-medium">78/100</span>
              </div>
              <div className="flex items-center justify-between bg-white/5 rounded-lg px-3 py-2">
                <span>Applications</span>
                <span className="text-white font-medium">12 active</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-sage mt-4 bg-sage/10 rounded-lg px-3 py-2 relative">
            <TrendingUp size={14} />
            +6 points this week
          </div>
        </div>
      </motion.div>

      <section className="relative max-w-6xl mx-auto px-6 pb-24">
        <p className="text-center text-xs font-medium tracking-[0.14em] uppercase text-slate-soft mb-8">
          Everything in one place
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {features.map((f, i) => {
            const Icon = f.icon
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08, ease: "easeOut" }}
                className="bg-surface border border-line rounded-3xl p-7 hover:shadow-lift hover:-translate-y-0.5 transition-all"
              >
                <div className="w-9 h-9 rounded-full bg-sage/15 flex items-center justify-center mb-4">
                  <Icon className="text-moss" size={17} strokeWidth={1.75} />
                </div>
                <h3 className="font-display text-lg font-semibold text-ink">{f.title}</h3>
                <p className="text-sm text-slate mt-1.5 leading-relaxed">{f.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
