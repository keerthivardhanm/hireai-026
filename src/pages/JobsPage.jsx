import { useEffect, useState } from 'react'
import { Search, Plus, Briefcase, Users, MapPin, Clock, ChevronRight, AlertCircle } from 'lucide-react'
import { jobService } from '../api/services'
import Button from '../components/common/Button'
import PostJobForm from '../components/jobs/PostJobForm'

const DEPT_COLORS = {
  Engineering: 'bg-blue-100 text-blue-700',
  'AI & Data': 'bg-violet-100 text-violet-700',
  Design: 'bg-pink-100 text-pink-700',
  Infrastructure: 'bg-orange-100 text-orange-700',
  Mobile: 'bg-cyan-100 text-cyan-700',
  Product: 'bg-emerald-100 text-emerald-700',
}

export default function JobsPage() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [search, setSearch] = useState('')
  const [filterDept, setFilterDept] = useState('All')
  const [filterActive, setFilterActive] = useState('All')
  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(25)
  const [selectedJob, setSelectedJob] = useState(null)
  const [showPostJob, setShowPostJob] = useState(false)

  useEffect(() => {
    fetchJobs()
    const interval = setInterval(() => fetchJobs(), 8000)
    const onVisible = () => {
      if (document.visibilityState === 'visible') fetchJobs()
    }

    document.addEventListener('visibilitychange', onVisible)

    return () => {
      clearInterval(interval)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [])

  useEffect(() => {
    fetchJobs()
  }, [page, limit])

  const fetchJobs = async () => {
    try {
      setLoading(true)
      setError(null)

      const params = { page, limit }
      if (search) params.q = search
      if (filterDept && filterDept !== 'All') params.department = filterDept
      if (filterActive && filterActive !== 'All') {
        params.active = filterActive === 'Active'
      }

      const jobsList = await jobService.getAll(params)
      setJobs(jobsList)

      try {
        localStorage.setItem('jobs_cache', JSON.stringify({ ts: Date.now(), data: jobsList }))
      } catch (e) {}
    } catch (err) {
      console.error('Failed to fetch jobs:', err)
      setError(err.response?.data?.detail || err.message || 'Failed to load jobs')

      try {
        const raw = localStorage.getItem('jobs_cache')
        if (raw) {
          const parsed = JSON.parse(raw)
          setJobs(parsed.data || [])
        } else {
          setJobs([])
        }
      } catch (e) {
        setJobs([])
      }
    } finally {
      setLoading(false)
    }
  }

  const depts = ['All', ...new Set(jobs.map(j => j.department || 'Other').filter(Boolean))]

  const filtered = jobs.filter(j => {
    const matchSearch =
      !search ||
      (j.title && j.title.toLowerCase().includes(search.toLowerCase())) ||
      (j.department && j.department.toLowerCase().includes(search.toLowerCase()))

    const matchDept = filterDept === 'All' || j.department === filterDept
    const matchActive = filterActive === 'All' || (filterActive === 'Active' ? j.active : !j.active)

    return matchSearch && matchDept && matchActive
  })

  return (
    <div className="space-y-6">
      {error && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 flex items-center gap-3">
          <AlertCircle size={20} className="text-yellow-600 flex-shrink-0" />
          <p className="text-sm text-yellow-800">Using sample job data</p>
          <Button
            size="sm"
            variant="secondary"
            onClick={fetchJobs}
            className="ml-auto"
          >
            Retry
          </Button>
        </div>
      )}

      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">
            JOBS
          </p>
          <h1 className="text-2xl font-bold text-gray-900">Job Board</h1>
        </div>

        <Button 
          variant="primary"
          size="md"
          className="flex items-center gap-2"
          onClick={() => setShowPostJob(true)}
        >
          <Plus size={15} />
          Post a Job
        </Button>
            {showPostJob && (
              <PostJobForm onClose={() => setShowPostJob(false)} onSaved={() => { setShowPostJob(false); fetchJobs() }} />
            )}
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search jobs..."
            className="pl-8 pr-4 py-2 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 w-56"
          />
        </div>

        <select
          value={filterDept}
          onChange={e => setFilterDept(e.target.value)}
          className="px-3 py-2 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-gray-700"
        >
          {depts.map(d => (
            <option key={d}>{d}</option>
          ))}
        </select>

        <select
          value={filterActive}
          onChange={e => setFilterActive(e.target.value)}
          className="px-3 py-2 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-gray-700"
        >
          <option>All</option>
          <option>Active</option>
          <option>Closed</option>
        </select>

        <div className="ml-auto flex items-center gap-1.5 text-sm text-gray-400">
          <span className="font-semibold text-gray-700">{filtered.length}</span> jobs found
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {loading ? (
          Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border shadow-sm p-5 animate-pulse">
              <div className="h-4 bg-gray-200 rounded w-32 mb-4" />
              <div className="h-3 bg-gray-100 rounded w-40 mb-2" />
              <div className="h-3 bg-gray-100 rounded w-28 mb-6" />
              <div className="flex gap-2">
                <div className="h-3 bg-gray-100 rounded w-16" />
                <div className="h-3 bg-gray-100 rounded w-10" />
              </div>
            </div>
          ))
        ) : (
          filtered.map(job => (
            <div
              key={job.id}
              onClick={() => setSelectedJob(selectedJob?.id === job.id ? null : job)}
              className={`bg-white rounded-2xl border shadow-sm p-5 cursor-pointer transition-all hover:shadow-md ${
                selectedJob?.id === job.id ? 'border-blue-300 ring-2 ring-blue-100' : 'border-gray-100'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center flex-shrink-0">
                  <Briefcase size={18} className="text-slate-500" />
                </div>
                <div className="flex items-center gap-2">
                  <span className={`w-2 h-2 rounded-full inline-block ${job.active !== false ? 'bg-emerald-400' : 'bg-gray-300'}`} />
                  <span className={`text-xs font-medium ${job.active !== false ? 'text-emerald-600' : 'text-gray-400'}`}>
                    {job.active !== false ? 'Active' : 'Closed'}
                  </span>
                </div>
              </div>

              <h3 className="text-sm font-bold text-gray-900 mb-1">{job.title}</h3>

              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${DEPT_COLORS[job.department] || 'bg-gray-100 text-gray-600'}`}>
                {job.department || 'Other'}
              </span>

              <div className="mt-3 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs text-gray-400">
                  <MapPin size={12} />
                  {job.location || 'Location TBD'}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-400">
                  <Clock size={12} />
                  {job.posted || 'Recently posted'} · {job.type || 'Full-time'}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-gray-400">
                  <Users size={12} />
                  {job.applicants || 0} applicants
                </div>
              </div>

              {job.skills && job.skills.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1">
                  {job.skills.slice(0, 3).map(s => (
                    <span key={s} className="bg-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded-md">
                      {s}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-4 flex items-center justify-between">
                <span className="text-xs text-gray-400">{job.minExp || 1}+ yrs exp.</span>
                <button className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700">
                  View details <ChevronRight size={13} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {filtered.length === 0 && !loading && (
        <div className="text-center py-20 text-gray-400">
          <Briefcase size={40} className="mx-auto mb-3 opacity-30" />
          <p className="text-sm">No jobs match your filters</p>
        </div>
      )}

      <div className="flex items-center justify-between mt-6">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage(p => Math.max(1, p - 1))}
            className="px-3 py-1 bg-white border rounded-md"
          >
            Prev
          </button>
          <span className="text-sm text-gray-600">Page {page}</span>
          <button
            onClick={() => setPage(p => p + 1)}
            className="px-3 py-1 bg-white border rounded-md"
          >
            Next
          </button>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-500">Per page</label>
          <select
            value={limit}
            onChange={e => setLimit(Number(e.target.value))}
            className="px-2 py-1 border rounded-md"
          >
            {[10, 25, 50, 100].map(n => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
      </div>
    </div>
  )
}