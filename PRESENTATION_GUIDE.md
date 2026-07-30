# Presentation Guide — AI Career Coach

Use this alongside your PPT. Left column = what's on the slide, right column
= what to say / show in the code.

## Slide-by-slide talking points

**Slide 1-2 (Intro / Problem)**
Say: "Students juggle resume tools, generic career sites, and manual interview
prep with no single personalized workflow. AI Career Coach brings resume
analysis, interview practice, application tracking, and a skill roadmap into
one dashboard."

**Slide 3 (Motivation)**
Say: "I built the frontend first, before any backend or real AI, so the full
product flow is demonstrable today. The 'AI' responses are realistic mock
data — that's a deliberate choice for a summer training project, not a
shortcut: it lets me prove the UX before investing in a backend."

**Slide 4 (Objectives)**
Point at the 6 live pages you built (Landing, Dashboard, Resume Analyzer, AI
Chat, Mock Interview, Job Tracker, Roadmap) — all 8 PPT objectives are
covered except real backend/API integration, which is explicitly Future
Scope.

**Slide 5 (Architecture)**
Say, pointing at each PPT box while opening the matching file:
- "User Interface" → `src/pages/*.jsx`
- "Routing Layer" → `src/App.jsx` (React Router's `<Routes>`)
- "State + Mock Data" → `src/data/mockData.js`
- "AI Feature Modules" → `ResumeAnalyzer.jsx`, `AIChat.jsx`, `MockInterview.jsx`
- "Dashboard Analytics" → `Dashboard.jsx` + `ReadinessRing.jsx`
- "Responsive Styling" → Tailwind classes throughout (`md:`, `sm:`, `lg:` prefixes)
- "Future API Layer" → not built; explain what would replace mock data
- "Deployed Frontend" → `npm run build` output, deployable to Vercel

**Slide 6 (Workflow / 9 steps)**
Say: "I followed this order exactly: routes and pages first, then Tailwind
setup, then each feature screen, finishing with responsive polish."

**Slide 7 (Engineering / file structure)**
Open `src/App.jsx` and `src/components/AppLayout.jsx` live — show how every
page shares one sidebar instead of repeating it.

**Slide 8 (Stack)**
React, Vite, Tailwind, React Router are all actually used and running.
Framer Motion powers the fade-in animations and the readiness ring.
Recharts is listed in the PPT as a dependency; in this build the one chart-like
element (the readiness ring) is done in plain SVG for full control — mention
this honestly if asked, see Q&A below.

**Slide 9 (Deep dive snippets)**
This is real code in this project, not pseudocode — open the actual files:
`App.jsx` for routes, `StatCard.jsx` for the reusable card,
`data/mockData.js` for the mock analysis object.

**Slide 10 (Results)**
Run `npm run dev` and click through Dashboard → Resume Analyzer → AI Chat →
Job Tracker → Roadmap live, instead of showing static images.

**Slide 11 (Challenges)**
Talk through real ones you hit: keeping the sidebar/layout consistent across
7 pages (`AppLayout.jsx`), making the AI Chat's mock replies feel intentional
rather than random (`aiReplyBank` keyword matching in `mockData.js`), and
Tailwind's responsive grid classes for the Job Tracker board on mobile.

**Slide 12 (Future scope)**
Say: "The only code change needed to go live is inside `getMockReply()` in
`AIChat.jsx` — replace the keyword lookup with a `fetch` call to Gemini or
OpenAI. Everything else (routes, layout, components) stays the same."

**Slide 13 (Conclusion)**
Restate: frontend-complete prototype, real hands-on practice with React
components/routing/Tailwind, directly useful for your own placement prep.

## Likely questions & how to answer them

**"Why frontend-only? Where's the AI?"**
"This is a summer training project scoped as a frontend prototype. The mock
data in `mockData.js` is structured exactly like what a real API would
return, so swapping in a real AI call later doesn't require restructuring
any component — just replacing one function."

**"How does routing work?"**
"`react-router-dom`'s `<BrowserRouter>` wraps the app in `main.jsx`. `App.jsx`
declares a `<Routes>` table mapping each URL to a page component. `Sidebar.jsx`
uses `<NavLink>`, which auto-highlights the active route without me tracking
state manually."

**"Why Tailwind instead of plain CSS?"**
"Utility classes let me build responsive layouts (`grid-cols-1 md:grid-cols-4`)
inline without writing and naming a separate CSS rule for every breakpoint —
faster iteration for a prototype with 7 screens."

**"What does `useState`/`useEffect` do in your AI Chat?"**
"`useState` holds the message list and the input box's text. `useEffect`
auto-scrolls to the newest message whenever `messages` changes — that's the
dependency array `[messages]`."

**"Is the data persisted? What happens on refresh?"**
"No — state lives in memory via `useState`, so it resets on refresh. That's
intentional for a demo; persistence would come with the backend in Future
Scope (PostgreSQL, per the PPT)."

**"How would you actually connect a real AI API?"**
"Replace `getMockReply()` in `AIChat.jsx` with an async function that calls
`fetch('https://api.openai.com/...')` or the Gemini endpoint, await the
response, and set it as the AI message instead of a canned string."

**"Why is the readiness ring plain SVG instead of Recharts?"**
"Recharts is great for bar/line/pie charts with real datasets, but a single
circular progress indicator is simpler and more controllable as raw SVG with
Framer Motion animating the stroke — no need for a charting library's
overhead for one shape."

**"Is this responsive?"**
"Yes — the sidebar collapses on small screens (`hidden md:flex`), and all
grids drop from 4 columns to 1 using Tailwind's `sm:`/`md:`/`lg:` prefixes.
Resize the browser live to show it."

**"What was the hardest part?"**
Answer honestly from Slide 11's four challenges — pick the one you actually
found hardest while building tonight.
