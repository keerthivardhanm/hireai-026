import { useState, useEffect } from 'react'
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd'
import { CheckSquare, Square, User, X, Briefcase, Star } from 'lucide-react'
import { STAGES, STAGE_COLORS } from './mockData'
import { candidateService } from '../../api/services'

function getInitials(name) {
  return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
}

function ScoreBadge({ score }) {
  const color = score >= 90 ? 'bg-emerald-100 text-emerald-700' : score >= 80 ? 'bg-blue-100 text-blue-700' : score >= 70 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
  return <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${color}`}>{score}%</span>
}

function CandidateCard({ card, index, isSelected, onSelect, onClick }) {
  // Ensure draggableId is a string
  const draggableId = String(card.id)
  return (
    <Draggable draggableId={draggableId} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`bg-white rounded-2xl border p-3.5 mb-2.5 cursor-pointer select-none transition-all
            ${snapshot.isDragging ? 'shadow-xl rotate-1 border-blue-300' : 'border-gray-100 shadow-sm hover:shadow-md hover:border-gray-200'}
            ${isSelected ? 'ring-2 ring-blue-400 border-blue-300' : ''}
          `}
          onClick={() => onClick(card)}
        >
          <div className="flex items-start gap-2.5">
            <button
              onClick={(e) => { e.stopPropagation(); onSelect(card.id) }}
              className="mt-0.5 text-gray-300 hover:text-blue-500 transition-colors flex-shrink-0"
            >
              {isSelected ? <CheckSquare size={15} className="text-blue-500" /> : <Square size={15} />}
            </button>
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {getInitials(card.name)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">{card.name}</p>
              <p className="text-xs text-gray-400 truncate">{card.role}</p>
            </div>
            <ScoreBadge score={card.score} />
          </div>
          <div className="flex flex-wrap gap-1 mt-2.5 ml-7">
            {(card.skills || []).map(s => (
              <span key={s} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">{s}</span>
            ))}
          </div>
          <div className="flex items-center gap-1 mt-2 ml-7">
            <Briefcase size={10} className="text-gray-300" />
            <span className="text-xs text-gray-300">{card.job}</span>
          </div>
        </div>
      )}
    </Draggable>
  )
}

function Column({ stage, cards, selectedIds, onSelect, onCardClick }) {
  const colors = STAGE_COLORS[stage]
  return (
    <div className="flex-1 min-w-[220px] max-w-[280px] flex flex-col">
      {/* Column header */}
      <div className="flex items-center gap-2 mb-3 px-1">
        <span className={`w-2.5 h-2.5 rounded-full ${colors.dot}`} />
        <span className="text-sm font-semibold text-gray-800">{stage}</span>
        <span className={`ml-auto text-xs font-bold px-2 py-0.5 rounded-full ${colors.bg} ${colors.text}`}>
          {cards.length}
        </span>
      </div>

      {/* Drop zone */}
      <Droppable droppableId={stage}>
        {(provided, snapshot) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className={`flex-1 rounded-2xl p-2.5 min-h-[200px] transition-colors ${
              snapshot.isDraggingOver ? `${colors.bg} border-2 ${colors.border} border-dashed` : 'bg-gray-50 border-2 border-transparent'
            }`}
          >
            {cards.map((card, index) => (
              <CandidateCard
                key={card.id}
                card={card}
                index={index}
                isSelected={selectedIds.includes(card.id)}
                onSelect={onSelect}
                onClick={onCardClick}
              />
            ))}
            {provided.placeholder}
            {cards.length === 0 && (
              <div className="flex flex-col items-center justify-center h-24 text-gray-300">
                <User size={24} className="mb-1" />
                <p className="text-xs">Drop here</p>
              </div>
            )}
          </div>
        )}
      </Droppable>
    </div>
  )
}

function ProfileDrawer({ card, onClose }) {
  if (!card) return null
  return (
    <div className="fixed inset-0 z-50 flex">
      <div className="flex-1 bg-black/30" onClick={onClose} />
      <div className="w-full max-w-sm bg-white shadow-2xl flex flex-col animate-[slideInRight_0.25s_ease-out]">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h3 className="font-bold text-gray-900">Candidate Profile</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg text-gray-400 hover:bg-gray-100">
            <X size={16} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-slate-600 to-slate-800 flex items-center justify-center text-white text-lg font-bold">
              {getInitials(card.name)}
            </div>
            <div>
              <h4 className="font-bold text-gray-900 text-base">{card.name}</h4>
              <p className="text-sm text-gray-500">{card.role}</p>
              <p className="text-xs text-gray-400 mt-0.5">{card.job}</p>
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-4 border border-blue-100">
            <div className="flex items-center gap-2 mb-1">
              <Star size={14} className="text-blue-600" />
              <p className="text-xs font-semibold text-blue-700">AI Score</p>
            </div>
            <p className="text-3xl font-bold text-blue-900">{card.score}%</p>
            <div className="mt-2 bg-white/60 rounded-full h-2">
              <div className="h-2 rounded-full bg-blue-500" style={{ width: `${card.score}%` }} />
            </div>
            <p className="text-xs text-blue-600 mt-2">
              {card.score >= 90 ? 'Exceptional candidate — highly recommended' : card.score >= 80 ? 'Strong fit for this role' : 'Average fit — review carefully'}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Skills</p>
            <div className="flex flex-wrap gap-2">
              {(card.skills || []).map(s => (
                <span key={s} className="bg-gray-100 text-gray-700 text-xs font-medium px-3 py-1.5 rounded-full">{s}</span>
              ))}
            </div>
          </div>

          <div className="bg-gray-50 rounded-2xl p-4">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">XAI Explanation</p>
            <p className="text-sm text-gray-600 leading-relaxed">
              Candidate shows strong alignment with required skills ({card.skills[0]}, {card.skills[1]}). Experience score is above average. Project portfolio demonstrates practical knowledge. Recommend advancing to next stage.
            </p>
            <p className="text-xs text-gray-400 mt-2 italic">AI-generated — Week 5 integration with /api/explain</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function KanbanBoard({ jobFilter }) {
  const initialCols = Object.fromEntries(STAGES.map(s => [s, []]))
  const [columns, setColumns] = useState(initialCols)
  const [selectedIds, setSelectedIds] = useState([])
  const [activeCard, setActiveCard] = useState(null)
  const [toast, setToast] = useState(null)

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  useEffect(() => {
    let mounted = true
    const fetchCandidates = async () => {
      try {
        const data = await candidateService.getAll({ limit: 200 })
        const list = Array.isArray(data) ? data : data?.data || data?.candidates || []
        if (!mounted) return
        const grouped = Object.fromEntries(STAGES.map(s => [s, []]))
        list.forEach(c => {
          const stage = c.status || 'Applied'
          grouped[stage] = grouped[stage] || []
          grouped[stage].push({
            id: c.id,
            name: c.name,
            role: c.role || '',
            score: c.score || 0,
            skills: c.skills || [],
            job: c.job || c.job_id || '',
            raw: c,
          })
        })
        setColumns(grouped)
      } catch (err) {
        console.error('Failed to load candidates for Kanban:', err)
        setColumns(initialCols)
        showToast('Failed to load candidates', 'error')
      }
    }

    fetchCandidates()
    const interval = setInterval(fetchCandidates, 8000)
    const onVisible = () => { if (document.visibilityState === 'visible') fetchCandidates() }
    document.addEventListener('visibilitychange', onVisible)
    return () => { mounted = false; clearInterval(interval); document.removeEventListener('visibilitychange', onVisible) }
  }, [])

  const handleDragEnd = (result) => {
    const { source, destination } = result
    if (!destination) return
    if (source.droppableId === destination.droppableId && source.index === destination.index) return
    const srcCards = [...columns[source.droppableId]]
    const dstCards = source.droppableId === destination.droppableId ? srcCards : [...columns[destination.droppableId]]
    const [moved] = srcCards.splice(source.index, 1)
    dstCards.splice(destination.index, 0, moved)

    const updated = {
      ...columns,
      [source.droppableId]: srcCards,
      [destination.droppableId]: dstCards,
    }
    setColumns(updated)

    // Persist status change to API
    const newStatus = destination.droppableId
    if (moved && moved.id) {
      // Prefer updating application status if available
      const appId = moved.raw?.application_id || moved.raw?.application?.id
      if (appId) {
        // Use application-specific endpoint when possible
        import('../../api/services').then(({ applicationService, candidateService }) => {
          applicationService.updateStatusToEndpoint(appId, newStatus).catch(err => {
            console.error('Failed to update application status:', err)
            showToast('Failed to update status', 'error')
            // fallback: try candidate update
            candidateService.updateStatus(moved.id, newStatus).catch(() => {})
          })
        })
      } else {
        candidateService.updateStatus(moved.id, newStatus).catch(err => {
          console.error('Failed to update status:', err)
          showToast('Failed to update status', 'error')
        })
      }
    }
    showToast(`${moved.name} moved to ${destination.droppableId}`)
  }

  const toggleSelect = (id) => {
    setSelectedIds(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  const bulkAction = (action) => {
    if (selectedIds.length === 0) return
    const targetStage = action === 'shortlist' ? 'Shortlisted' : 'Rejected'
    setColumns(prev => {
      const newCols = { ...prev }
      const movedCards = []
      STAGES.forEach(stage => {
        newCols[stage] = prev[stage].filter(c => {
          if (selectedIds.includes(c.id)) { movedCards.push(c); return false }
          return true
        })
      })
      newCols[targetStage] = [...newCols[targetStage], ...movedCards]
      return newCols
    })
    showToast(`${selectedIds.length} candidates ${action === 'shortlist' ? 'shortlisted' : 'rejected'}`)
    setSelectedIds([])
  }

  const filteredColumns = jobFilter
    ? Object.fromEntries(STAGES.map(s => [s, columns[s].filter(c => c.job === jobFilter)]))
    : columns

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      {selectedIds.length > 0 && (
        <div className="flex items-center gap-3 mb-4 bg-blue-50 border border-blue-200 rounded-2xl px-4 py-3">
          <span className="text-sm font-medium text-blue-800">{selectedIds.length} selected</span>
          <button onClick={() => bulkAction('shortlist')} className="text-xs bg-blue-600 text-white font-semibold px-3 py-1.5 rounded-lg hover:bg-blue-700 transition-colors">
            Bulk Shortlist
          </button>
          <button onClick={() => bulkAction('reject')} className="text-xs bg-red-500 text-white font-semibold px-3 py-1.5 rounded-lg hover:bg-red-600 transition-colors">
            Bulk Reject
          </button>
          <button onClick={() => setSelectedIds([])} className="ml-auto text-blue-500 hover:text-blue-700">
            <X size={15} />
          </button>
        </div>
      )}

      {/* Board */}
      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="flex gap-4 overflow-x-auto pb-4 flex-1">
          {STAGES.map(stage => (
            <Column
              key={stage}
              stage={stage}
              cards={filteredColumns[stage]}
              selectedIds={selectedIds}
              onSelect={toggleSelect}
              onCardClick={setActiveCard}
            />
          ))}
        </div>
      </DragDropContext>

      {/* Toast */}
      {toast && (
        <div className={`fixed bottom-6 right-6 z-50 px-4 py-3 rounded-2xl shadow-xl text-sm font-medium text-white ${toast.type === 'error' ? 'bg-red-500' : 'bg-slate-800'}`}>
          {toast.msg}
        </div>
      )}

      {/* Profile Drawer */}
      <ProfileDrawer card={activeCard} onClose={() => setActiveCard(null)} />
    </div>
  )
}
