import { useEffect, useMemo, useState } from 'react'
import { Search, Filter, Loader, AlertCircle, MapPin, Briefcase, Calendar, IndianRupee, Phone, Mail } from 'lucide-react'
import { candidateService } from '../api/services'
import Button from '../components/common/Button'
import CandidateForm from '../components/candidates/CandidateForm'
import CandidateDrawer from '../components/candidates/CandidateDrawer'
import { mockCandidates } from '../mock/mockData'

const DEMO_MODE = true

const STATUS_COLORS = {
  Applied: 'bg-gray-100 text-gray-600',
  Shortlisted: 'bg-blue-100 text-blue-700',
  Interviewed: 'bg-violet-100 text-violet-700',
  Hired: 'bg-emerald-100 text-emerald-700',
  Rejected: 'bg-red-100 text-red-600',
}

const LABEL_COLORS = {
  'High Fit': 'bg-emerald-100 text-emerald-700',
  Strong: 'bg-teal-100 text-teal-700',
  'Good Fit': 'bg-blue-100 text-blue-700',
  Average: 'bg-amber-100 text-amber-700',
}

// Use centralized mock data for candidates

function CandidateDetailsContent({ candidate }) {
  if (!candidate) return null

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
          {candidate.name?.split(' ').map(n => n[0]).join('')}
        </div>
        <div className="min-w-0">
          <h2 className="text-xl font-bold text-gray-900">{candidate.name}</h2>
          <p className="text-sm text-gray-500">{candidate.role}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${STATUS_COLORS[candidate.status] || 'bg-gray-100 text-gray-600'}`}>
              {candidate.status || 'Applied'}
            </span>
            {candidate.label && (
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${LABEL_COLORS[candidate.label] || 'bg-gray-100 text-gray-600'}`}>
                {candidate.label}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wide mb-1">
            <Mail size={13} />
            Email
          </div>
          <p className="text-sm font-medium text-gray-900 break-all">{candidate.email || '—'}</p>
        </div>

        <div className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wide mb-1">
            <Phone size={13} />
            Phone
          </div>
          <p className="text-sm font-medium text-gray-900">{candidate.phone || '—'}</p>
        </div>

        <div className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wide mb-1">
            <MapPin size={13} />
            Location
          </div>
          <p className="text-sm font-medium text-gray-900">{candidate.location || '—'}</p>
        </div>

        <div className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wide mb-1">
            <Briefcase size={13} />
            Experience
          </div>
          <p className="text-sm font-medium text-gray-900">{candidate.experience ?? 0} years</p>
        </div>

        <div className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wide mb-1">
            <IndianRupee size={13} />
            Expected CTC
          </div>
          <p className="text-sm font-medium text-gray-900">{candidate.expectedCTC || '—'}</p>
        </div>

        <div className="bg-gray-50 rounded-xl p-4">
          <div className="flex items-center gap-2 text-gray-500 text-xs uppercase tracking-wide mb-1">
            <Calendar size={13} />
            Applied Date
          </div>
          <p className="text-sm font-medium text-gray-900">{candidate.appliedDate || '—'}</p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="border border-gray-100 rounded-xl p-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Profile</p>
          <div className="space-y-2 text-sm">
            <p><span className="text-gray-500">Current Company:</span> <span className="text-gray-900 font-medium">{candidate.currentCompany || '—'}</span></p>
            <p><span className="text-gray-500">Notice Period:</span> <span className="text-gray-900 font-medium">{candidate.noticePeriod || '—'}</span></p>
            <p><span className="text-gray-500">Education:</span> <span className="text-gray-900 font-medium">{candidate.education || '—'}</span></p>
            <p><span className="text-gray-500">Match Score:</span> <span className="text-gray-900 font-medium">{candidate.score ?? 0}%</span></p>
          </div>
        </div>

        <div className="border border-gray-100 rounded-xl p-4">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Skills</p>
          <div className="flex flex-wrap gap-2">
            {(candidate.skills || []).length > 0 ? (
              candidate.skills.map(skill => (
                <span key={skill} className="bg-gray-100 text-gray-700 text-xs px-2.5 py-1 rounded-md">
                  {skill}
                </span>
              ))
            ) : (
              <p className="text-sm text-gray-500">No skills listed</p>
            )}
          </div>
        </div>
      </div>

      <div className="border border-gray-100 rounded-xl p-4">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Professional Summary</p>
        <p className="text-sm text-gray-700 leading-6">{candidate.summary || 'No summary available.'}</p>
      </div>

      <div className="border border-gray-100 rounded-xl p-4">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Recruiter Notes</p>
        <p className="text-sm text-gray-700 leading-6">{candidate.notes || 'No notes available.'}</p>
      </div>
    </div>
  )
}

function normalizeCandidate(c) {
  return {
    ...c,
    appliedDate: c.appliedDate || c.created_at?.slice(0,10) || c.createdAt?.slice(0,10) || c.appliedDate,
    id: c.id ?? c._id ?? c.candidate_id ?? c.email ?? String(Math.random()).slice(2),
  }
}

export default function CandidatesPage() {
  const [candidates, setCandidates] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(25)
  const [selected, setSelected] = useState(new Set())
  const [updating, setUpdating] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [activeCandidate, setActiveCandidate] = useState(null)

  const fetchCandidates = async () => {
    try {
      setLoading(true)
      setError(null)

      if (DEMO_MODE) {
        await new Promise(resolve => setTimeout(resolve, 500))
        setCandidates(mockCandidates.map(normalizeCandidate))
        return
      }

      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error('Loading candidates took too long')), 3000)
      )

      const params = { limit, page }
      if (search) params.q = search
      if (filterStatus && filterStatus !== 'All') params.status = filterStatus

      const data = await Promise.race([
        candidateService.getAll(params),
        timeoutPromise,
      ])

      const candidatesList = Array.isArray(data) ? data : data?.data || data?.candidates || []
      const sliced = candidatesList.slice(0, 100)
      if (sliced.length) {
        setCandidates(sliced.map(normalizeCandidate))
      } else {
        setCandidates(mockCandidates.map(normalizeCandidate))
      }

      try {
        localStorage.setItem('candidates_cache', JSON.stringify({ ts: Date.now(), data: candidatesList }))
      } catch (e) {}
    } catch (err) {
      console.error('Failed to fetch candidates:', err)
      setError('Showing demo candidate data')
      setCandidates(mockCandidates.map(normalizeCandidate))
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCandidates()

    if (DEMO_MODE) return

    const interval = setInterval(() => fetchCandidates(), 8000)
    const onVisible = () => {
      if (document.visibilityState === 'visible') fetchCandidates()
    }

    document.addEventListener('visibilitychange', onVisible)

    return () => {
      clearInterval(interval)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [])

  useEffect(() => {
    if (!DEMO_MODE) fetchCandidates()
  }, [page, limit])

  const filtered = useMemo(() => {
    return candidates.filter(c => {
      const q = search.toLowerCase().trim()

      const matchSearch =
        !q ||
        c?.name?.toLowerCase().includes(q) ||
        c?.role?.toLowerCase().includes(q) ||
        c?.email?.toLowerCase().includes(q) ||
        c?.location?.toLowerCase().includes(q) ||
        (c?.skills && c.skills.some(s => s.toLowerCase().includes(q)))

      const matchStatus = filterStatus === 'All' || c?.status === filterStatus
      return matchSearch && matchStatus
    })
  }, [candidates, search, filterStatus])

  const paginated = useMemo(() => {
    const start = (page - 1) * limit
    return filtered.slice(start, start + limit)
  }, [filtered, page, limit])

  const totalPages = Math.max(1, Math.ceil(filtered.length / limit))

  useEffect(() => {
    if (page > totalPages) setPage(1)
  }, [page, totalPages])

  const handleSelectAll = () => {
    if (selected.size === paginated.length && paginated.length > 0) {
      setSelected(new Set())
    } else {
      setSelected(new Set(paginated.map(c => c.id)))
    }
  }

  const handleSelectOne = id => {
    const newSelected = new Set(selected)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setSelected(newSelected)
  }

  const handleBulkStatusUpdate = async newStatus => {
    if (selected.size === 0) return

    try {
      setUpdating(newStatus)

      if (!DEMO_MODE) {
        const promises = Array.from(selected).map(id =>
          candidateService.updateStatus(id, newStatus)
        )
        await Promise.all(promises)
      } else {
        await new Promise(resolve => setTimeout(resolve, 500))
      }

      setCandidates(prev =>
        prev.map(c => (selected.has(c.id) ? { ...c, status: newStatus } : c))
      )
      setSelected(new Set())
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to update candidates')
    } finally {
      setUpdating(null)
    }
  }

  return (
    <div className="space-y-6">
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3">
          <AlertCircle size={20} className="text-red-600 flex-shrink-0" />
          <div>
            <p className="text-sm font-medium text-red-900">Candidate data notice</p>
            <p className="text-xs text-red-700 mt-1">{error}</p>
          </div>
          <button
            onClick={fetchCandidates}
            className="ml-auto text-xs font-medium text-red-600 hover:text-red-700 px-3 py-1"
          >
            Retry
          </button>
        </div>
      )}

      <div className="flex items-center gap-4 flex-wrap">
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">CANDIDATES</p>
          <h1 className="text-2xl font-bold text-gray-900">Candidate Profiles</h1>
        </div>

        <div className="ml-auto flex items-center gap-4">
          <div className="text-sm text-gray-400">
            <span className="font-semibold text-gray-700">{filtered.length}</span> candidates
            {selected.size > 0 && (
              <span className="ml-3 font-semibold text-blue-600">{selected.size} selected</span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <Button onClick={() => setShowForm(true)} variant="primary">
              New Candidate
            </Button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Applied</p>
          <p className="text-2xl font-bold text-gray-900">
            {candidates.filter(c => c.status === 'Applied').length}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">In Progress</p>
          <p className="text-2xl font-bold text-gray-900">
            {candidates.filter(c => ['Shortlisted', 'Interviewed'].includes(c.status)).length}
          </p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Avg Score</p>
          <p className="text-2xl font-bold text-gray-900">
            {candidates.length
              ? Math.round(candidates.reduce((sum, c) => sum + (c.score || 0), 0) / candidates.length)
              : 0}
            %
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={e => {
              setSearch(e.target.value)
              setPage(1)
            }}
            placeholder="Search by name, role, skill, email..."
            className="pl-8 pr-4 py-2 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 w-72"
          />
        </div>

        <select
          value={filterStatus}
          onChange={e => {
            setFilterStatus(e.target.value)
            setPage(1)
          }}
          className="px-3 py-2 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none text-gray-700"
        >
          <option>All</option>
          <option>Applied</option>
          <option>Shortlisted</option>
          <option>Interviewed</option>
          <option>Hired</option>
          <option>Rejected</option>
        </select>

        <div className="ml-auto flex items-center gap-2 text-gray-400">
          <Filter size={16} />
          <span className="text-sm">Demo mode {DEMO_MODE ? 'enabled' : 'disabled'}</span>
        </div>
      </div>

      {selected.size > 0 && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-center gap-4 flex-wrap">
          <p className="text-sm font-medium text-blue-900">
            {selected.size} candidate{selected.size > 1 ? 's' : ''} selected
          </p>

          <div className="flex gap-2 ml-auto flex-wrap">
            {['Shortlisted', 'Interviewed', 'Hired', 'Rejected'].map(status => (
              <Button
                key={status}
                size="sm"
                variant="secondary"
                onClick={() => handleBulkStatusUpdate(status)}
                disabled={updating === status}
              >
                {updating === status ? (
                  <Loader size={14} className="animate-spin mr-1 inline" />
                ) : null}
                Mark as {status}
              </Button>
            ))}
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50/60 border-b border-gray-100">
                <th className="px-6 py-3.5">
                  <input
                    type="checkbox"
                    checked={selected.size === paginated.length && paginated.length > 0}
                    onChange={handleSelectAll}
                    className="w-4 h-4 rounded border-gray-300 text-blue-600 cursor-pointer"
                  />
                </th>
                <th className="text-left px-6 py-3.5 text-xs font-semibold text-gray-400 tracking-widest uppercase">Candidate</th>
                <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-400 tracking-widest uppercase hidden md:table-cell">Role</th>
                <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-400 tracking-widest uppercase hidden lg:table-cell">Skills</th>
                <th className="text-center px-4 py-3.5 text-xs font-semibold text-gray-400 tracking-widest uppercase">Score</th>
                <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-400 tracking-widest uppercase hidden sm:table-cell">Status</th>
                <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-400 tracking-widest uppercase">Action</th>
              </tr>
            </thead>

            <tbody>
              {loading ? (
                Array.from({ length: 8 }).map((_, i) => (
                  <tr key={i} className="border-t border-gray-50">
                    <td className="px-6 py-4">
                      <div className="w-4 h-4 rounded bg-gray-200 animate-pulse" />
                    </td>
                    <td className="px-6 py-4">
                      <div className="h-4 bg-gray-200 rounded w-40 animate-pulse" />
                      <div className="mt-2 h-3 bg-gray-100 rounded w-36 animate-pulse" />
                    </td>
                    <td className="px-4 py-4 hidden md:table-cell">
                      <div className="h-4 bg-gray-200 rounded w-24 animate-pulse" />
                    </td>
                    <td className="px-4 py-4 hidden lg:table-cell">
                      <div className="h-4 bg-gray-200 rounded w-28 animate-pulse" />
                    </td>
                    <td className="px-4 py-4 text-center">
                      <div className="h-4 bg-gray-200 rounded w-12 mx-auto animate-pulse" />
                    </td>
                    <td className="px-4 py-4 hidden sm:table-cell">
                      <div className="h-4 bg-gray-200 rounded w-20 animate-pulse" />
                    </td>
                    <td className="px-4 py-4">
                      <div className="h-8 bg-gray-200 rounded w-20 animate-pulse mx-auto" />
                    </td>
                  </tr>
                ))
              ) : (
                paginated.map(c => (
                  <tr key={c.id} className="border-t border-gray-50 hover:bg-blue-50/30 transition-colors">
                    <td className="px-6 py-4">
                      <input
                        type="checkbox"
                        checked={selected.has(c.id)}
                        onChange={() => handleSelectOne(c.id)}
                        className="w-4 h-4 rounded border-gray-300 text-blue-600 cursor-pointer"
                      />
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                          {c.name?.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-gray-900">{c.name}</p>
                          <p className="text-xs text-gray-400 truncate">{c.email}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{c.location}</p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4 text-sm text-gray-600 hidden md:table-cell">
                      <div>
                        <p className="font-medium text-gray-800">{c.role}</p>
                        <p className="text-xs text-gray-400">{c.experience ?? 0} yrs exp.</p>
                      </div>
                    </td>

                    <td className="px-4 py-4 hidden lg:table-cell">
                      <div className="flex flex-wrap gap-1">
                        {c.skills && c.skills.slice(0, 2).map(s => (
                          <span key={s} className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-md">
                            {s}
                          </span>
                        ))}
                        {c.skills && c.skills.length > 2 && (
                          <span className="text-xs text-gray-400">+{c.skills.length - 2}</span>
                        )}
                      </div>
                    </td>

                    <td className="px-4 py-4 text-center">
                      <div className="flex flex-col items-center gap-1">
                        <span className={`text-sm font-bold ${
                          c.score >= 85 ? 'text-emerald-600' : c.score >= 75 ? 'text-blue-600' : 'text-gray-700'
                        }`}>
                          {c.score || 0}%
                        </span>
                        {c.label && (
                          <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${LABEL_COLORS[c.label] || 'bg-gray-100 text-gray-600'}`}>
                            {c.label}
                          </span>
                        )}
                      </div>
                    </td>

                    <td className="px-4 py-4 hidden sm:table-cell">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${STATUS_COLORS[c.status] || 'bg-gray-100 text-gray-600'}`}>
                        {c.status || 'Applied'}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <Button
                        size="sm"
                        variant="secondary"
                        onClick={() => setActiveCandidate(c)}
                      >
                        View Profile
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {!loading && paginated.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-400 text-sm">No candidates found</p>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => {
                setSearch('')
                setFilterStatus('All')
              }}
              className="mt-4"
            >
              Clear filters
            </Button>
          </div>
        )}
      </div>

      {showForm && (
        <CandidateForm
          initialData={null}
          onClose={() => setShowForm(false)}
          onSaved={saved => {
            const newC = saved?.data || saved
            if (newC) {
              setCandidates(prev => [{ ...newC, id: Date.now() }, ...prev])
              setShowForm(false)
            }
          }}
        />
      )}

      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            disabled={page === 1}
            className="px-3 py-1 bg-white border rounded-md disabled:opacity-50"
          >
            Prev
          </button>
          <span className="text-sm text-gray-600">
            Page {page} of {totalPages}
          </span>
          <button
            onClick={() => setPage(p => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="px-3 py-1 bg-white border rounded-md disabled:opacity-50"
          >
            Next
          </button>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-500">Per page</label>
          <select
            value={limit}
            onChange={e => {
              setLimit(Number(e.target.value))
              setPage(1)
            }}
            className="px-2 py-1 border rounded-md"
          >
            {[10, 25, 50, 100].map(n => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
      </div>

      {activeCandidate && (
        <CandidateDrawer candidate={activeCandidate} onClose={() => setActiveCandidate(null)} />
      )}
    </div>
  )
}

export function CandidatesPageWrapper(props) {
  return <CandidatesPage {...props} />
}