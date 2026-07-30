// Local objects that stand in for real API responses (see PPT slide 5:
// "State + Mock Data" layer). Every screen reads from here instead of
// a server, which is the whole point of a frontend-first prototype.

export const user = {
  name: "Pratishtha Parnami",
  targetRole: "Frontend Developer",
  readiness: 68, // overall placement-readiness score shown on the dashboard ring
}

export const dashboardStats = [
  { id: 1, label: "Resume Score", value: "78 / 100", trend: "+6 this week" },
  { id: 2, label: "Mock Interviews", value: "5 completed", trend: "+2 this week" },
  { id: 3, label: "Applications", value: "12 active", trend: "3 in interview stage" },
  { id: 4, label: "Skill Gaps", value: "3 open", trend: "REST APIs, Testing, SQL" },
]

export const recentActivity = [
  { id: 1, text: "Resume re-scanned against 'Frontend Developer' JD", time: "2h ago" },
  { id: 2, text: "Completed mock interview: React fundamentals", time: "1d ago" },
  { id: 3, text: "Moved 'Razorpay' application to Interview stage", time: "2d ago" },
  { id: 4, text: "Roadmap step 'System Design basics' marked done", time: "3d ago" },
]

export const resumeAnalysis = {
  atsScore: 78,
  missingKeywords: ["REST APIs", "Unit Testing", "CI/CD"],
  strengths: ["Clear project descriptions", "Consistent formatting", "Quantified impact in 2 projects"],
  suggestions: [
    "Add measurable outcomes to every project bullet",
    "Use stronger action verbs (built, shipped, optimized)",
    "Mention testing tools you've used, even briefly",
  ],
}

export const chatSeed = [
  {
    id: 1,
    from: "ai",
    text: "Hi Pratishtha! I looked at your resume — your React projects are strong. Want tips on the REST APIs gap first, or should we prep interview answers?",
  },
]

// Canned responses keyed by rough intent, used by the mock AI chat.
// A real integration would replace this whole file with an API call
// to OpenAI/Gemini (see PPT slide 12, Future Scope).
export const aiReplyBank = [
  {
    match: ["resume", "ats", "score"],
    reply:
      "Your ATS score is 78/100. The biggest lever right now is adding REST APIs and testing keywords naturally into your project bullets — not just listing them.",
  },
  {
    match: ["interview", "practice", "mock"],
    reply:
      "Let's do a quick round: 'Tell me about a time you debugged a tricky issue.' Structure it as Situation → Action → Result, and keep it under 90 seconds.",
  },
  {
    match: ["roadmap", "learn", "skill"],
    reply:
      "Based on your target role, prioritize: 1) REST API integration, 2) basic testing (Jest), 3) one system design fundamentals video. That closes your top 3 gaps.",
  },
]

export const fallbackReply =
  "Good question — for the demo, I'm using structured mock responses so the flow is clear. In the full version, this would call a real AI API (see Future Scope)."

export const jobColumns = [
  {
    id: "saved",
    title: "Saved",
    jobs: [
      { id: 1, company: "Zoho", role: "Frontend Developer Intern" },
      { id: 2, company: "Freshworks", role: "React Developer" },
    ],
  },
  {
    id: "applied",
    title: "Applied",
    jobs: [
      { id: 3, company: "Razorpay", role: "SDE Intern - Frontend" },
      { id: 4, company: "Swiggy", role: "Frontend Engineer" },
      { id: 5, company: "CRED", role: "UI Engineer Intern" },
    ],
  },
  {
    id: "interview",
    title: "Interview",
    jobs: [{ id: 6, company: "Razorpay", role: "SDE Intern - Frontend" }],
  },
  {
    id: "offer",
    title: "Offer",
    jobs: [],
  },
]

export const roadmap = [
  { id: 1, title: "React fundamentals", status: "done" },
  { id: 2, title: "React Router + component patterns", status: "done" },
  { id: 3, title: "REST API integration (fetch/axios)", status: "in-progress" },
  { id: 4, title: "Unit testing with Jest", status: "todo" },
  { id: 5, title: "System design basics", status: "in-progress" },
  { id: 6, title: "SQL fundamentals", status: "todo" },
]

export const mockInterviewQuestions = [
  {
    id: 1,
    question: "Tell me about a project you're most proud of and why.",
    tip: "Lead with the problem, then your specific contribution, then the measurable outcome.",
  },
  {
    id: 2,
    question: "How would you optimize a React app that's re-rendering too much?",
    tip: "Mention React.memo, useMemo/useCallback, and splitting state — not just 'use memo'.",
  },
  {
    id: 3,
    question: "Describe a time you disagreed with a teammate's technical decision.",
    tip: "Show you argued with data, not ego, and stayed collaborative regardless of outcome.",
  },
]
