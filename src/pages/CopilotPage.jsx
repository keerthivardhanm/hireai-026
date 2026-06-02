import { useState, useRef, useEffect } from 'react'
import { Send, Sparkles, Copy, RotateCcw, ChevronRight } from 'lucide-react'
import api from '../api/client'

const SUGGESTED = [
  'Show top 5 Python developers for JOB0012',
  'Who has React and Node.js with 2+ years experience?',
  'Compare top 3 candidates for the ML Engineer role',
  'List all High Fit candidates for JOB0003',
  'Which roles have the biggest skill gap right now?',
]

// Copilot will call the backend endpoint `/api/copilot` to get AI responses.
// The backend should accept { query } and return a structured response.

const LABEL_COLORS = {
  'High Fit': 'bg-emerald-100 text-emerald-700',
  Strong: 'bg-teal-100 text-teal-700',
  'Good Fit': 'bg-blue-100 text-blue-700',
}

function MessageBubble({ msg }) {
  const [copied, setCopied] = useState(false)
  const copyText = () => {
    navigator.clipboard.writeText(typeof msg.content === 'string' ? msg.content : msg.content.summary || '')
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  if (msg.role === 'user') {
    return (
      <div className="flex justify-end">
        <div className="max-w-sm bg-slate-800 text-white text-sm rounded-2xl rounded-tr-sm px-4 py-3">
          {msg.content}
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center flex-shrink-0 mt-0.5">
        <Sparkles size={14} className="text-white" />
      </div>
      <div className="flex-1 max-w-2xl">
        {msg.content.type === 'text' && (
          <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
            <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">{msg.content.text}</p>
            <div className="flex items-center gap-2 mt-2 pt-2 border-t border-gray-50">
              <button onClick={copyText} className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-gray-600 transition-colors">
                <Copy size={11} />{copied ? 'Copied!' : 'Copy'}
              </button>
              <span className="text-gray-200">·</span>
              <span className="text-xs text-gray-300">{msg.timestamp}</span>
            </div>
          </div>
        )}
        {msg.content.type === 'structured' && (
          <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm shadow-sm overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-50">
              <p className="text-sm text-gray-700">{msg.content.summary}</p>
              <p className="text-xs text-gray-400 mt-1 italic">Query: "{msg.content.query_interpreted}"</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="text-left px-4 py-2 text-gray-400 font-semibold uppercase tracking-wide">Candidate</th>
                    <th className="text-left px-3 py-2 text-gray-400 font-semibold uppercase tracking-wide">Score</th>
                    <th className="text-left px-3 py-2 text-gray-400 font-semibold uppercase tracking-wide hidden sm:table-cell">Top Skills</th>
                    <th className="text-left px-3 py-2 text-gray-400 font-semibold uppercase tracking-wide">Fit</th>
                    <th className="px-3 py-2"></th>
                  </tr>
                </thead>
                <tbody>
                  {msg.content.candidates.map((c, i) => (
                    <tr key={i} className="border-t border-gray-50 hover:bg-blue-50/30 transition-colors">
                      <td className="px-4 py-2.5 font-semibold text-gray-900">{c.name}</td>
                      <td className="px-3 py-2.5 font-bold text-blue-600">{c.score}%</td>
                      <td className="px-3 py-2.5 hidden sm:table-cell">
                        <div className="flex gap-1 flex-wrap">
                          {c.skills.slice(0, 2).map(s => <span key={s} className="bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">{s}</span>)}
                        </div>
                      </td>
                      <td className="px-3 py-2.5">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${LABEL_COLORS[c.label] || 'bg-gray-100 text-gray-600'}`}>{c.label}</span>
                      </td>
                      <td className="px-3 py-2.5">
                        <button className="text-blue-500 hover:text-blue-700 flex items-center gap-0.5"><ChevronRight size={13} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="px-4 py-2 border-t border-gray-50 flex items-center justify-between">
              <button onClick={copyText} className="flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600"><Copy size={10} />{copied ? 'Copied!' : 'Copy'}</button>
              <span className="text-xs text-gray-300">{msg.timestamp}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function TypingIndicator() {
  return (
    <div className="flex items-start gap-3">
      <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
        <Sparkles size={14} className="text-white" />
      </div>
      <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3.5 shadow-sm">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-gray-400 typing-dot" />
          <div className="w-2 h-2 rounded-full bg-gray-400 typing-dot" />
          <div className="w-2 h-2 rounded-full bg-gray-400 typing-dot" />
        </div>
      </div>
    </div>
  )
}

export default function CopilotPage() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const sendMessage = async (text) => {
    const query = text || input.trim()
    if (!query) return
    setInput('')
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    setMessages(prev => [...prev, { role: 'user', content: query, timestamp: now, id: Date.now() }])
    setIsTyping(true)
    try {
      const res = await api.post('/copilot', { query })
      const body = res.data || res
      setIsTyping(false)
      setMessages(prev => [...prev, { role: 'assistant', content: body, timestamp: now, id: Date.now() + 1 }])
    } catch (err) {
      setIsTyping(false)
      setMessages(prev => [...prev, { role: 'assistant', content: { type: 'text', text: 'Copilot service unavailable. Please ensure backend /api/copilot is enabled.' }, timestamp: now, id: Date.now() + 1 }])
    }
  }

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-4">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">AI COPILOT</p>
        <h1 className="text-2xl font-bold text-gray-900">AI Recruitment Copilot</h1>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-1 pb-2">
        {messages.map(msg => <MessageBubble key={msg.id} msg={msg} />)}
        {isTyping && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>

      {/* Suggested queries */}
      <div className="py-3">
        <div className="flex gap-2 flex-wrap">
          {SUGGESTED.slice(0, 3).map(q => (
            <button key={q} onClick={() => sendMessage(q)}
              className="text-xs bg-white border border-gray-200 text-gray-600 px-3 py-1.5 rounded-xl hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50 transition-all truncate max-w-[240px]">
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Input box */}
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm flex items-end gap-3 px-4 py-3">
        <textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage() } }}
          placeholder="Ask about candidates, roles, or skill gaps..."
          rows={1}
          className="flex-1 resize-none text-sm text-gray-800 placeholder-gray-400 focus:outline-none leading-relaxed"
          style={{ maxHeight: 120 }}
        />
        <button
          onClick={() => sendMessage()}
          disabled={!input.trim() || isTyping}
          className="w-9 h-9 bg-slate-800 hover:bg-slate-700 disabled:bg-gray-200 disabled:cursor-not-allowed text-white rounded-xl flex items-center justify-center transition-colors flex-shrink-0"
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  )
}
