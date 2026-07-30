# AI Career Coach — Frontend Prototype

B.Tech Summer Training Project. A React + Vite + Tailwind frontend prototype
for an AI-assisted career preparation platform. All "AI" and backend data is
mocked (`src/data/mockData.js`) — see the PPT's Future Scope slide for the
real-integration plan.

## Run it tonight

You need [Node.js](https://nodejs.org) (v18+) installed.

```bash
npm install
npm run dev
```

Open the URL it prints (usually `http://localhost:5173`).

## Build for deployment (optional, matches PPT's "Vercel deployment")

```bash
npm run build
npm run preview   # sanity-check the production build locally
```

Then drag the project into [vercel.com/new](https://vercel.com/new), or run
`npx vercel` from this folder.

## Project structure

```
src/
  App.jsx              routes table
  main.jsx             React + Router entry point
  data/mockData.js      every "backend response" used across the app
  components/
    AppLayout.jsx       sidebar + content wrapper shared by all pages
    Sidebar.jsx         navigation
    StatCard.jsx        reusable stat card (Dashboard, Resume Analyzer)
    ReadinessRing.jsx   animated SVG progress ring (Dashboard signature element)
  pages/
    Landing.jsx
    Dashboard.jsx
    ResumeAnalyzer.jsx
    AIChat.jsx
    MockInterview.jsx
    JobTracker.jsx
    Roadmap.jsx
```
