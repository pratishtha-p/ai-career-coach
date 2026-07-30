import { Routes, Route } from "react-router-dom"
import Landing from "./pages/Landing.jsx"
import Login from "./pages/Login.jsx"
import Dashboard from "./pages/Dashboard.jsx"
import ResumeAnalyzer from "./pages/ResumeAnalyzer.jsx"
import AIChat from "./pages/AIChat.jsx"
import MockInterview from "./pages/MockInterview.jsx"
import JobTracker from "./pages/JobTracker.jsx"
import Roadmap from "./pages/Roadmap.jsx"
import ProtectedRoute from "./components/ProtectedRoute.jsx"

// Route table (PPT "Deep Dive" slide). Everything past /login is wrapped
// in ProtectedRoute, which redirects to /login if there's no mock session —
// this is the "protected-screen structure" the Engineering slide mentions.
export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/resume"
        element={
          <ProtectedRoute>
            <ResumeAnalyzer />
          </ProtectedRoute>
        }
      />
      <Route
        path="/chat"
        element={
          <ProtectedRoute>
            <AIChat />
          </ProtectedRoute>
        }
      />
      <Route
        path="/interview"
        element={
          <ProtectedRoute>
            <MockInterview />
          </ProtectedRoute>
        }
      />
      <Route
        path="/tracker"
        element={
          <ProtectedRoute>
            <JobTracker />
          </ProtectedRoute>
        }
      />
      <Route
        path="/roadmap"
        element={
          <ProtectedRoute>
            <Roadmap />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}
