import { useState } from "react"
import { Lightbulb, ArrowRight } from "lucide-react"
import AppLayout from "../components/AppLayout.jsx"
import { mockInterviewQuestions } from "../data/mockData.js"

export default function MockInterview() {
  const [index, setIndex] = useState(0)
  const [showTip, setShowTip] = useState(false)
  const current = mockInterviewQuestions[index]

  function next() {
    setShowTip(false)
    setIndex((i) => (i + 1) % mockInterviewQuestions.length)
  }

  return (
    <AppLayout>
      <h1 className="font-display text-3xl font-semibold text-ink mb-1.5">Mock Interview</h1>
      <p className="text-slate text-sm mb-6">
        Practice with a rotating set of behavioral and technical questions.
      </p>

      <div className="bg-surface border border-line rounded-2xl p-8 max-w-xl">
        <span className="text-xs text-slate">
          Question {index + 1} of {mockInterviewQuestions.length}
        </span>
        <h2 className="font-display text-xl font-bold text-ink mt-2">
          {current.question}
        </h2>

        {showTip ? (
          <p className="text-sm text-moss bg-moss/5 rounded-xl p-3.5 mt-4 flex items-start gap-2">
            <Lightbulb size={16} className="shrink-0 mt-0.5" />
            {current.tip}
          </p>
        ) : (
          <button
            onClick={() => setShowTip(true)}
            className="text-sm text-moss font-medium mt-4 hover:underline"
          >
            Show answer tip
          </button>
        )}

        <button
          onClick={next}
          className="flex items-center gap-2 mt-6 bg-ink text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-ink/90 transition-colors"
        >
          Next question <ArrowRight size={15} />
        </button>
      </div>
    </AppLayout>
  )
}
