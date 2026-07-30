import { NavLink, useNavigate } from "react-router-dom"
import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  Mic,
  Kanban,
  Map,
  LogOut,
  Leaf,
} from "lucide-react"
import { useAuth } from "../context/AuthContext.jsx"

const links = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/resume", label: "Resume Analyzer", icon: FileText },
  { to: "/chat", label: "AI Chat", icon: MessageSquare },
  { to: "/interview", label: "Mock Interview", icon: Mic },
  { to: "/tracker", label: "Job Tracker", icon: Kanban },
  { to: "/roadmap", label: "Roadmap", icon: Map },
]

export default function Sidebar() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate("/login")
  }

  return (
    <aside className="hidden md:flex md:w-64 md:shrink-0 p-4">
      <div className="flex flex-col w-full bg-ink text-cloud rounded-3xl p-5 shadow-panel">
        <div className="flex items-center gap-2 font-display font-bold text-base mb-8 px-1">
          <div className="w-7 h-7 rounded-lg bg-bloom/15 flex items-center justify-center">
            <Leaf className="text-bloom" size={16} />
          </div>
          AI Career Coach
        </div>

        <nav className="flex flex-col gap-1">
          {links.map((link) => {
            const Icon = link.icon
            return (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-white/10 text-white"
                      : "text-slate-soft hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon size={16} className={isActive ? "text-bloom" : ""} />
                    {link.label}
                  </>
                )}
              </NavLink>
            )
          })}
        </nav>

        <div className="mt-auto pt-5 border-t border-white/10">
          <p className="text-sm font-medium text-white truncate">{user?.name}</p>
          <p className="text-xs text-slate-soft truncate mb-3">{user?.email}</p>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-xs text-slate-soft hover:text-white transition-colors"
          >
            <LogOut size={14} /> Sign out
          </button>
        </div>
      </div>
    </aside>
  )
}
