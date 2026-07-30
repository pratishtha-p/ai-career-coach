import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import { motion } from "framer-motion"
import { Leaf, ArrowRight } from "lucide-react"
import { useAuth } from "../context/AuthContext.jsx"

export default function Login() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const { login } = useAuth()
  const navigate = useNavigate()

  function handleSubmit(e) {
    e.preventDefault()
    login(name, email)
    navigate("/dashboard")
  }

  function continueAsGuest() {
    login("Guest User", "guest@example.com")
    navigate("/dashboard")
  }

  return (
    <div className="min-h-screen bg-ink relative overflow-hidden flex items-center justify-center px-6">
      <div className="pointer-events-none absolute -top-32 -right-24 w-[420px] h-[420px] rounded-full bg-moss/30 blur-[110px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-24 w-[420px] h-[420px] rounded-full bg-bloom/20 blur-[110px]" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-sm"
      >
        <div className="flex items-center gap-2 justify-center mb-8">
          <Leaf className="text-bloom" size={22} />
          <span className="font-display font-bold text-lg text-white">
            AI Career Coach
          </span>
        </div>

        <div className="bg-surface rounded-3xl shadow-panel p-8">
          <h1 className="font-display text-xl font-bold text-ink">Welcome back</h1>
          <p className="text-sm text-slate mt-1 mb-6">
            Sign in to continue your placement prep.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-medium text-slate">Name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Pratishtha Parnami"
                className="mt-1 w-full border border-line rounded-xl px-3 py-2.5 text-sm focus-visible:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 w-full border border-line rounded-xl px-3 py-2.5 text-sm focus-visible:outline-none"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-slate">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="mt-1 w-full border border-line rounded-xl px-3 py-2.5 text-sm focus-visible:outline-none"
              />
              <p className="text-[11px] text-slate-soft mt-1">
                Demo only — any password works, nothing is checked.
              </p>
            </div>

            <button
              type="submit"
              className="mt-2 bg-moss text-white rounded-full py-2.5 text-sm font-medium hover:bg-moss-light transition-colors flex items-center justify-center gap-2"
            >
              Sign in <ArrowRight size={16} />
            </button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="h-px bg-line flex-1" />
            <span className="text-xs text-slate">or</span>
            <div className="h-px bg-line flex-1" />
          </div>

          <button
            onClick={continueAsGuest}
            className="w-full border border-line rounded-full py-2.5 text-sm font-medium text-ink hover:bg-cloud transition-colors"
          >
            Continue as guest
          </button>
        </div>

        <p className="text-center text-xs text-slate-soft mt-6">
          <Link to="/" className="hover:text-white transition-colors">
            ← Back to home
          </Link>
        </p>
      </motion.div>
    </div>
  )
}
