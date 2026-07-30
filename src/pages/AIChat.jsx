import { useState, useRef, useEffect } from "react"
import { Send, Sparkles } from "lucide-react"
import AppLayout from "../components/AppLayout.jsx"
import { chatSeed, aiReplyBank, fallbackReply } from "../data/mockData.js"

// Picks a canned reply whose keywords appear in the user's message. This
// is the "AI" for the demo — swapping this function's body for a fetch()
// call to OpenAI/Gemini is the only change needed to go live.
function getMockReply(userText) {
  const lower = userText.toLowerCase()
  const found = aiReplyBank.find((entry) =>
    entry.match.some((keyword) => lower.includes(keyword))
  )
  return found ? found.reply : fallbackReply
}

export default function AIChat() {
  const [messages, setMessages] = useState(chatSeed)
  const [input, setInput] = useState("")
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  function sendMessage(e) {
    e.preventDefault()
    if (!input.trim()) return

    const userMsg = { id: Date.now(), from: "user", text: input }
    const aiMsg = { id: Date.now() + 1, from: "ai", text: getMockReply(input) }

    setMessages((prev) => [...prev, userMsg, aiMsg])
    setInput("")
  }

  return (
    <AppLayout>
      <h1 className="font-display text-3xl font-semibold text-ink mb-1.5">AI Career Chat</h1>
      <p className="text-slate text-sm mb-6">
        Ask about your resume, interview prep, or roadmap. Responses are mock data for this demo.
      </p>

      <div className="bg-surface border border-line rounded-2xl p-6 flex flex-col h-[60vh]">
        <div className="flex-1 overflow-y-auto thin-scroll flex flex-col gap-3 pr-2">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm flex items-start gap-2 ${
                m.from === "ai"
                  ? "bg-cloud text-ink self-start"
                  : "bg-moss text-white self-end"
              }`}
            >
              {m.from === "ai" && <Sparkles size={14} className="text-moss mt-0.5 shrink-0" />}
              {m.text}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        <form onSubmit={sendMessage} className="mt-4 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about resume, interview, or roadmap..."
            className="flex-1 border border-line rounded-xl px-4 py-2.5 text-sm focus-visible:outline-none"
          />
          <button
            type="submit"
            className="bg-moss text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-moss-light transition-colors flex items-center gap-1.5"
          >
            <Send size={15} /> Send
          </button>
        </form>
      </div>
    </AppLayout>
  )
}
