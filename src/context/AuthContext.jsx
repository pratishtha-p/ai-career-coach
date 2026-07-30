import { createContext, useContext, useState } from "react"

// Mock authentication — no backend call, no password check. This exists
// to demonstrate the "protected-screen structure" mentioned on the PPT's
// Engineering slide. Swapping in real auth later (Clerk/Firebase, per
// Future Scope) means replacing login()/logout() here — nothing in the
// pages or routes needs to change.
const AuthContext = createContext(null)

const STORAGE_KEY = "ai-career-coach.user"

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : null
  })

  function login(name, email) {
    const nextUser = { name: name || "Guest User", email: email || "guest@example.com" }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(nextUser))
    setUser(nextUser)
  }

  function logout() {
    localStorage.removeItem(STORAGE_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}
