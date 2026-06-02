import { useEffect, useState } from 'react'
import { MoreHorizontal, Plus, Search, Filter, Loader, AlertCircle } from 'lucide-react'
import { candidateService } from '../api/services'
import Button from '../components/common/Button'

const STAGES = ['Applied', 'Shortlisted', 'Interviewed', 'Hired', 'Rejected']

const STAGE_COLORS = {
  Applied: { bg: 'bg-blue-50', badge: 'bg-blue-100 text-blue-700', dot: 'bg-blue-500', header: 'border-blue-200' },
  Shortlisted: { bg: 'bg-violet-50', badge: 'bg-violet-100 text-violet-700', dot: 'bg-violet-500', header: 'border-violet-200' },
  Interviewed: { bg: 'bg-amber-50', badge: 'bg-amber-100 text-amber-700', dot: 'bg-amber-500', header: 'border-amber-200' },
  Hired: { bg: 'bg-emerald-50', badge: 'bg-emerald-100 text-emerald-700', dot: 'bg-emerald-500', header: 'border-emerald-200' },
  Rejected: { bg: 'bg-red-50', badge: 'bg-red-100 text-red-700', dot: 'bg-red-400', header: 'border-red-200' },
}

function ScoreBadge({ score }) {
  const color = score >= 85 ? 'bg-emerald-100 text-emerald-700' : score >= 70 ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'
  return <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${color}`}>{score || 0}%</span>
}

function CandidateCard({ card, onMove, stages }) {
  const [showMenu, setShowMenu] = useState(false)
  const initials = card.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-3.5 cursor-grab active:cursor-grabbing hover:shadow-md transition-all">
      <div className="flex items-start justify-between mb-2.5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">{initials}</div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-gray-900 truncate">{card.name}</p>
            <p className="text-xs text-gray-400 truncate">{card.role || 'Candidate'}</p>
          </div>
        </div>
        <div className="relative">
          <button onClick={() => setShowMenu(!showMenu)} className="p-1 rounded-lg hover:bg-gray-100 text-gray-400 flex-shrink-0"><MoreHorizontal size={14} /></button>
          {showMenu && (
            <div className="absolute right-0 top-6 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-10 w-40" onMouseLeave={() => setShowMenu(false)}>
              {stages.filter(s => s !== card.status).map(s => (
                <button key={s} onClick={() => { onMove(card, s); setShowMenu(false) }} className="w-full text-left px-3 py-2 text-xs text-gray-600 hover:bg-gray-50 font-medium">
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
      {card.skills && card.skills.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2.5">
          {(typeof card.skills === 'string' ? card.skills.split(',') : card.skills).slice(0, 2).map((s, i) => (
            <span key={i} className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-md">{s.trim()}</span>
          ))}
        </div>
      )}
      <div className="flex items-center justify-between">
        <ScoreBadge score={card.score} />
        <span className="text-xs text-gray-400">Score</span>
      </div>
    </div>
  )
}

export default function PipelinePage() {
  const [columns, setColumns] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [toast, setToast] = useState(null)

  useEffect(() => {
    fetchCandidates()
    const interval = setInterval(() => fetchCandidates(), 8000)
    const onVisible = () => { if (document.visibilityState === 'visible') fetchCandidates() }
    document.addEventListener('visibilitychange', onVisible)
    return () => { clearInterval(interval); document.removeEventListener('visibilitychange', onVisible) }
  }, [])

  const fetchCandidates = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await candidateService.getAll({ limit: 200 })
      const candidates = Array.isArray(data) ? data : data.data || data?.candidates || []
      
      // Group candidates by status
      const grouped = {
        Applied: [],
        Shortlisted: [],
        Interviewed: [],
        Hired: [],
        Rejected: [],
      }
      
      candidates.forEach(c => {
        const status = c.status || 'Applied'
        if (grouped[status]) {
          grouped[status].push(c)
        } else {
          grouped['Applied'].push(c)
        }
      })
      
      setColumns(grouped)
      try { localStorage.setItem('pipeline_cache', JSON.stringify({ ts: Date.now(), data: candidates })) } catch (e) {}
    } catch (err) {
      console.warn('Failed to fetch candidates:', err)
      setError('Failed to load pipeline. Ensure backend APIs are available.')
      // try cache
      try {
        const raw = localStorage.getItem('pipeline_cache')
        if (raw) {
          const parsed = JSON.parse(raw)
          const cached = parsed.data || []
          const groupedCached = { Applied: [], Shortlisted: [], Interviewed: [], Hired: [], Rejected: [] }
          cached.forEach(c => {
            const status = c.status || 'Applied'
            if (groupedCached[status]) groupedCached[status].push(c)
            else groupedCached['Applied'].push(c)
          })
          setColumns(groupedCached)
        } else {
          setColumns({ Applied: [], Shortlisted: [], Interviewed: [], Hired: [], Rejected: [] })
        }
      } catch (e) {
        setColumns({ Applied: [], Shortlisted: [], Interviewed: [], Hired: [], Rejected: [] })
      }
    } finally {
      setLoading(false)
    }
  }

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  const moveCard = async (card, toStage) => {
    try {
      // Update in state immediately
      setColumns(prev => {
        const newCols = { ...prev }
        for (const stage of STAGES) {
          newCols[stage] = newCols[stage].filter(c => c.id !== card.id)
        }
        newCols[toStage] = [...newCols[toStage], { ...card }]
        return newCols
      })
      
      // Update on API
      await candidateService.updateStatus(card.id, toStage)
      showToast(`✓ Moved ${card.name} → ${toStage}`)
    } catch (err) {
      console.error('Failed to update status:', err)
      showToast('Failed to update status')
    }
  }

  const filtered = (cards) =>
    search ? cards.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.role.toLowerCase().includes(search.toLowerCase())) : cards

  // show skeleton columns while loading
  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="h-[520px] bg-white rounded-2xl border p-4 animate-pulse" />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">PIPELINE</p>
          <h1 className="text-2xl font-bold text-gray-900">Candidate Pipeline</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search candidates..." className="pl-8 pr-4 py-2 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 w-52" />
          </div>
          <Button variant="secondary" onClick={() => showToast('Add candidate feature coming soon')}>
            <Plus size={15} />Add Candidate
          </Button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div className="flex items-center gap-3 bg-amber-50 border border-amber-200 text-amber-700 px-4 py-3 rounded-xl">
          <AlertCircle size={16} className="flex-shrink-0" />
          <span className="text-sm">{error}</span>
          <button onClick={fetchCandidates} className="ml-auto text-sm font-medium hover:underline">Retry</button>
        </div>
      )}

      {/* Kanban Board */}
      <div className="flex gap-4 overflow-x-auto pb-4">
        {STAGES.map(stage => {
          const col = STAGE_COLORS[stage]
          const cards = filtered(columns[stage] || [])
          return (
            <div key={stage} className="flex-shrink-0 w-80">
              <div className={`rounded-2xl border ${col.header} ${col.bg} p-4 flex flex-col gap-3 min-h-[500px]`}>
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${col.dot}`} />
                    <span className="text-sm font-bold text-gray-900">{stage}</span>
                  </div>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${col.badge}`}>{cards.length}</span>
                </div>
                <div className="space-y-2">
                  {cards.map(card => (
                    <CandidateCard key={card.id} card={card} onMove={moveCard} stages={STAGES} />
                  ))}
                  {cards.length === 0 && (
                    <div className="flex items-center justify-center text-xs text-gray-400 py-12">No candidates</div>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 bg-slate-800 text-white text-sm px-5 py-3 rounded-xl shadow-lg z-50 animate-fade-in">
          {toast}
        </div>
      )}
    </div>
  )
}
