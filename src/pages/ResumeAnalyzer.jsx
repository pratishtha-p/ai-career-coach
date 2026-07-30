import { useState } from "react"
import { UploadCloud } from "lucide-react"
import AppLayout from "../components/AppLayout.jsx"
import { resumeAnalysis } from "../data/mockData.js"

export default function ResumeAnalyzer() {
  const [fileName, setFileName] = useState(null)

  function handleUpload(e) {
    const file = e.target.files?.[0]
    if (file) setFileName(file.name)
    // No real parsing — the score/keywords below are the mock analysis
    // from mockData.js, standing in for a backend response.
  }

  return (
    <AppLayout>
      <h1 className="font-display text-3xl font-semibold text-ink mb-1.5">Resume Analyzer</h1>
      <p className="text-slate text-sm mb-6">
        Upload a resume to see an ATS-style score and improvement suggestions.
      </p>

      <div className="bg-surface border border-line rounded-2xl p-6 mb-6">
        <label className="flex flex-col items-center justify-center border-2 border-dashed border-line rounded-xl py-10 cursor-pointer hover:border-moss/50 hover:bg-moss/5 transition-colors">
          <UploadCloud className="text-moss mb-2" size={22} />
          <span className="text-sm font-medium text-ink">
            {fileName ? `Selected: ${fileName}` : "Click to upload resume (PDF)"}
          </span>
          <span className="text-xs text-slate mt-1">Demo only — analysis uses mock data</span>
          <input type="file" accept=".pdf" className="hidden" onChange={handleUpload} />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-ink rounded-2xl p-6 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="pointer-events-none absolute -right-8 -top-8 w-32 h-32 rounded-full bg-bloom/20 blur-[50px]" />
          <span className="text-sm text-slate-soft relative">ATS Score</span>
          <span className="font-display text-4xl font-bold text-white mt-1 relative">
            {resumeAnalysis.atsScore}
          </span>
          <span className="text-xs text-slate-soft relative">out of 100</span>
        </div>

        <div className="bg-surface border border-line rounded-2xl p-6">
          <h3 className="font-display font-bold text-ink mb-3 text-sm">Missing Keywords</h3>
          <ul className="flex flex-wrap gap-2">
            {resumeAnalysis.missingKeywords.map((k) => (
              <li key={k} className="text-xs bg-coral/10 text-coral px-2.5 py-1 rounded-full">
                {k}
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-surface border border-line rounded-2xl p-6">
          <h3 className="font-display font-bold text-ink mb-3 text-sm">Strengths</h3>
          <ul className="flex flex-wrap gap-2">
            {resumeAnalysis.strengths.map((s) => (
              <li key={s} className="text-xs bg-sage/10 text-sage px-2.5 py-1 rounded-full">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="bg-surface border border-line rounded-2xl p-6 mt-4">
        <h3 className="font-display font-bold text-ink mb-3 text-sm">Suggestions</h3>
        <ul className="list-disc list-inside text-sm text-ink space-y-1.5">
          {resumeAnalysis.suggestions.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
      </div>
    </AppLayout>
  )
}
