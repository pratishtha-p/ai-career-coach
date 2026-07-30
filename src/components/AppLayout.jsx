import Sidebar from "./Sidebar.jsx"

// Wraps every screen except Landing/Login. The sidebar now floats with its
// own margin/rounded corners, so this flex row just needs matching padding
// on the content side to keep the rhythm consistent.
export default function AppLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-cloud">
      <Sidebar />
      <main className="flex-1 p-4 md:py-6 md:pr-6 max-w-6xl">{children}</main>
    </div>
  )
}
