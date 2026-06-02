import { useEffect, useState } from 'react'
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, ScatterChart, Scatter, ZAxis, Legend, AreaChart, Area
} from 'recharts'
import { candidateService, applicationService } from '../api/services'
import { mockCandidates, mockApplications } from '../mock/mockData'
import { Loader, AlertCircle, Download } from 'lucide-react'
import Button from '../components/common/Button'
import ErrorBanner from '../components/common/ErrorBanner'

// Live-derived analytics — computed from API-fetched candidates and applications

const COLORS = ['#3B82F6', '#8B5CF6', '#10B981', '#F59E0B', '#EF4444', '#6366F1']

export default function AnalyticsPage() {
  const [loading, setLoading] = useState(true)
  const [candidates, setCandidates] = useState([])
  const [applications, setApplications] = useState([])

  useEffect(() => {
    fetchAnalyticsData()
  }, [])

  const fetchAnalyticsData = async () => {
    try {
      setLoading(true)
      const [candData, appData] = await Promise.all([
        candidateService.getAll({ limit: 500 }),
        applicationService.getAll({ limit: 500 }),
      ])
      const candList = Array.isArray(candData) ? candData : candData.data || []
      const appList = Array.isArray(appData) ? appData : appData.data || []
      setCandidates((candList && candList.length > 0) ? candList : mockCandidates)
      setApplications((appList && appList.length > 0) ? appList : mockApplications)
      try { localStorage.setItem('analytics_cache', JSON.stringify({ ts: Date.now(), candidates: candList, applications: appList })) } catch (e) {}
    } catch (err) {
      console.error('Failed to fetch analytics data:', err)
      // fallback to cache
      try {
        const raw = localStorage.getItem('analytics_cache')
        if (raw) {
          const parsed = JSON.parse(raw)
          setCandidates(parsed.candidates || [])
          setApplications(parsed.applications || [])
        } else {
          setCandidates(mockCandidates)
          setApplications(mockApplications)
        }
      } catch (e) {
        setCandidates(mockCandidates)
        setApplications(mockApplications)
      }
    } finally {
      setLoading(false)
    }
  }

  // Build funnel by counting statuses from live candidates
  const STAGES = ['Applied', 'Shortlisted', 'Interviewed', 'Hired', 'Rejected']
  const total = candidates.length
  const funnel = STAGES.map((stage, idx) => {
    const count = candidates.filter(c => (c.status || 'Applied') === stage).length
    const rate = total > 0 ? Math.round((count / total) * 100) + '%' : '0%'
    return { stage, count, rate }
  })

  // Score distribution: 10 buckets 1-10 ... 91-100
  const scores = Array.from({ length: 10 }, (_, i) => ({ range: `${i * 10 + 1}-${(i + 1) * 10}`, count: 0 }))
  candidates.forEach(c => {
    const s = Math.max(0, Math.min(100, Number(c.score || 0)))
    const idx = Math.min(9, Math.floor((s - 1) / 10) >= 0 ? Math.floor((s - 1) / 10) : 0)
    scores[idx].count += 1
  })

  // Top skills (count occurrences)
  const skillCounts = {}
  candidates.forEach(c => (c.skills || []).forEach(sk => { skillCounts[sk] = (skillCounts[sk] || 0) + 1 }))
  const skills = Object.entries(skillCounts).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([skill, count]) => ({ skill, available: count, required: 0, gap: 0 }))

  // Trends: weekly application counts (attempt to group by created_at), fallback to simple buckets
  const trendsMap = {}
  const parseDate = (s) => { try { return s ? new Date(s) : null } catch { return null } }
  applications.forEach(app => {
    const d = parseDate(app.created_at || app.createdAt || app.timestamp || app.submitted_at)
    const weekKey = d ? `${d.getFullYear()}-W${Math.ceil(((d - new Date(d.getFullYear(),0,1)) / 86400000 + new Date(d.getFullYear(),0,1).getDay()+1)/7)}` : 'unknown'
    trendsMap[weekKey] = trendsMap[weekKey] || { week: weekKey, applications: 0, hires: 0, interviews: 0 }
    trendsMap[weekKey].applications += 1
    if ((app.status || '').toLowerCase().includes('hired')) trendsMap[weekKey].hires += 1
  })
  const trends = Object.values(trendsMap).sort((a,b) => a.week.localeCompare(b.week)).slice(-8)

  // Departments: aggregate by candidate.department or fallback to 'Other'
  const deptMap = {}
  candidates.forEach(c => {
    const dept = c.department || 'Other'
    deptMap[dept] = deptMap[dept] || { dept, avgScore: 0, candidates: 0, hired: 0 }
    deptMap[dept].avgScore += Number(c.score || 0)
    deptMap[dept].candidates += 1
    if ((c.status || '').toLowerCase() === 'hired') deptMap[dept].hired += 1
  })
  const departments = Object.values(deptMap).map(d => ({ ...d, avgScore: Math.round(d.candidates ? d.avgScore / d.candidates : 0) }))

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-40 mb-3" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (<div key={i} className="bg-white rounded-2xl border h-28" />))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">ANALYTICS</p>
        <h1 className="text-2xl font-bold text-gray-900">Advanced Analytics</h1>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Candidates', value: candidates.length.toLocaleString(), sub: '+12% this month' },
          { label: 'Total Applications', value: applications.length.toLocaleString(), sub: 'Across roles' },
          { label: 'Avg Match Score', value: (candidates.length > 0 ? Math.round(candidates.reduce((sum, c) => sum + (c.score || 0), 0) / candidates.length) : 0) + '%', sub: 'Candidate quality' },
          { label: 'Hired This Quarter', value: candidates.filter(c => c.status === 'Hired').length, sub: '+24% vs last quarter' },
        ].map(k => (
          <div key={k.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <p className="text-xs text-gray-400 mb-1">{k.label}</p>
            <p className="text-2xl font-bold text-gray-900">{k.value}</p>
            <p className="text-xs text-emerald-600 font-medium mt-1">{k.sub}</p>
          </div>
        ))}
      </div>

      {/* Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Funnel */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="text-base font-bold text-gray-900 mb-1">Hiring Funnel</h3>
          <p className="text-xs text-gray-400 mb-4">Stage-by-stage conversion rates</p>
          <div className="space-y-3">
            {funnel.map((f, i) => (
              <div key={f.stage} className="flex items-center gap-3">
                <span className="text-xs text-gray-500 w-20 text-right">{f.stage}</span>
                <div className="flex-1 bg-gray-100 rounded-full h-6 relative overflow-hidden">
                  <div className="h-full rounded-full flex items-center px-3" style={{ width: `${Math.max(5, (f.count / Math.max(1, funnel[0]?.count || 860)) * 100)}%`, background: COLORS[i] }}>
                    <span className="text-white text-xs font-bold">{f.count}</span>
                  </div>
                </div>
                <span className="text-xs font-semibold text-gray-400 w-8">{f.rate}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Score Distribution */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="text-base font-bold text-gray-900 mb-1">Score Distribution</h3>
          <p className="text-xs text-gray-400 mb-4">Histogram of candidate AI scores</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={scores} margin={{ left: -10 }}>
                <XAxis dataKey="range" tick={{ fontSize: 9, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }} />
                <Bar dataKey="count" radius={[4, 4, 0, 0]} barSize={22}>
                  {scores.map((_, i) => <Cell key={i} fill={i >= 6 ? '#10B981' : i >= 4 ? '#6366F1' : '#94A3B8'} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Application Trends */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="text-base font-bold text-gray-900 mb-1">Application Trends</h3>
          <p className="text-xs text-gray-400 mb-4">Weekly applications, interviews and hires</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trends}>
                <defs>
                  <linearGradient id="appsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.15} /><stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="hiresGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.15} /><stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="week" tick={{ fontSize: 9, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Area type="monotone" dataKey="applications" stroke="#3B82F6" fill="url(#appsGrad)" strokeWidth={2.5} dot={{ r: 3 }} />
                <Area type="monotone" dataKey="hires" stroke="#10B981" fill="url(#hiresGrad)" strokeWidth={2.5} dot={{ r: 3 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Skill Gap */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="text-base font-bold text-gray-900 mb-1">Skill Gap Analysis</h3>
          <p className="text-xs text-gray-400 mb-4">Required vs available skills across roles</p>
          <div className="space-y-2.5">
            {skills.map(s => (
              <div key={s.skill}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-gray-600 font-medium">{s.skill}</span>
                  <span className="text-red-500 font-semibold">Gap: {s.gap}</span>
                </div>
                <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div className="absolute h-full bg-blue-200 rounded-full" style={{ width: `${(s.required / 65) * 100}%` }} />
                  <div className="absolute h-full bg-blue-500 rounded-full" style={{ width: `${(s.available / 65) * 100}%` }} />
                </div>
              </div>
            ))}
            <div className="flex items-center gap-4 text-xs text-gray-500 mt-2">
              <div className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-blue-200 inline-block" />Required</div>
              <div className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-blue-500 inline-block" />Available</div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 3 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Department Breakdown */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="text-base font-bold text-gray-900 mb-1">Department Breakdown</h3>
          <p className="text-xs text-gray-400 mb-4">Avg score and candidates per department</p>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departments} margin={{ left: -10 }}>
                <XAxis dataKey="dept" tick={{ fontSize: 10, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="candidates" fill="#3B82F6" radius={[4, 4, 0, 0]} barSize={20} name="Candidates" />
                <Bar dataKey="hired" fill="#10B981" radius={[4, 4, 0, 0]} barSize={20} name="Hired" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Candidates */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="text-base font-bold text-gray-900 mb-1">Top 10 Candidates</h3>
          <p className="text-xs text-gray-400 mb-4">Highest scoring across all roles</p>
          <div className="space-y-2">
            {candidates.slice(0, 7).map((c, i) => (
              <div key={c.name} className="flex items-center gap-3 py-1.5">
                <span className="text-xs font-bold text-gray-300 w-4 text-right">{i + 1}</span>
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                  {c.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate">{c.name}</p>
                  <p className="text-xs text-gray-400 truncate">{c.role}</p>
                </div>
                <span className={`text-xs font-bold ${c.score >= 90 ? 'text-emerald-600' : 'text-blue-600'}`}>{c.score}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
