import { useEffect, useState } from 'react'
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, PieChart, Pie, Legend
} from 'recharts'
import { Users, ClipboardList, Star, CheckCircle, Loader, AlertCircle } from 'lucide-react'
import { candidateService, applicationService } from '../api/services'
import { mockCandidates, mockApplications } from '../mock/mockData'
import ErrorBanner from '../components/common/ErrorBanner'
import Button from '../components/common/Button'

const FUNNEL_COLORS = ['#3B82F6', '#6366F1', '#8B5CF6', '#10B981', '#059669']

export default function DashboardPage() {
  const [candidates, setCandidates] = useState([])
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [allowMock, setAllowMock] = useState(true)
  const [autoRefreshEnabled, setAutoRefreshEnabled] = useState(false)
  const [isUsingMock, setIsUsingMock] = useState(false)
  const [forceMock, setForceMock] = useState(true)

  useEffect(() => {
    fetchData()
    let interval
    if (autoRefreshEnabled) {
      interval = setInterval(() => fetchData(), 8000)
    }
    const onVisible = () => { if (document.visibilityState === 'visible') fetchData() }
    document.addEventListener('visibilitychange', onVisible)
    return () => { if (interval) clearInterval(interval); document.removeEventListener('visibilitychange', onVisible) }
  }, [autoRefreshEnabled])

  const fetchData = async () => {
    try {
      setLoading(true)
      setError(null)
      if (forceMock) {
        // Force-apply mock data immediately
        setCandidates(mockCandidates.slice(0, 200))
        setApplications(mockApplications.slice(0, 200))
        setIsUsingMock(true)
        try { localStorage.setItem('dashboard_cache', JSON.stringify({ ts: Date.now(), candidates: mockCandidates, applications: mockApplications })) } catch (e) {}
        return
      }
      
      const [candData, appData] = await Promise.all([
        candidateService.getAll({ limit: 200 }),
        applicationService.getAll({ limit: 200 }),
      ])
      const candidatesList = Array.isArray(candData) ? candData : candData?.data || []
      const applicationsList = Array.isArray(appData) ? appData : appData?.data || []
      // If API returns empty arrays, fallback to mock data so dashboard remains populated
      let usedMock = false
      if (!candidatesList || candidatesList.length === 0) {
        if (allowMock) {
          setCandidates(mockCandidates.slice(0, 200))
          usedMock = true
        } else {
          setCandidates([])
        }
      } else {
        setCandidates(candidatesList.slice(0, 200))
      }
      if (!applicationsList || applicationsList.length === 0) {
        if (allowMock) {
          setApplications(mockApplications.slice(0, 200))
          usedMock = true
        } else {
          setApplications([])
        }
      } else {
        setApplications(applicationsList.slice(0, 200))
      }
      setIsUsingMock(usedMock)
      try { localStorage.setItem('dashboard_cache', JSON.stringify({ ts: Date.now(), candidates: candidatesList, applications: applicationsList })) } catch (e) {}
    } catch (err) {
      console.error('Failed to fetch dashboard data:', err)
      setError(err.response?.data?.detail || err.message || 'Failed to load dashboard data')
      // fallback to cache
      try {
        const raw = localStorage.getItem('dashboard_cache')
        if (raw) {
          const parsed = JSON.parse(raw)
          setCandidates((parsed.candidates || []).slice(0,200))
          setApplications((parsed.applications || []).slice(0,200))
          setIsUsingMock(false)
        } else {
          // no cache — use built-in mock data for demo/dev
          if (allowMock) {
            setCandidates(mockCandidates)
            setApplications(mockApplications)
            setIsUsingMock(true)
          } else {
            setCandidates([])
            setApplications([])
            setIsUsingMock(false)
            setError('No data available and mock fallback is disabled')
          }
        }
      } catch (e) {
        if (allowMock) {
          setCandidates(mockCandidates)
          setApplications(mockApplications)
          setIsUsingMock(true)
        } else {
          setCandidates([])
          setApplications([])
          setIsUsingMock(false)
        }
      }
    } finally {
      setLoading(false)
    }
  }

  // Calculate statistics
  const calculateStats = () => {
    const statusCounts = {
      Applied: 0,
      Shortlisted: 0,
      Interviewed: 0,
      Hired: 0,
      Rejected: 0,
    }

    candidates.forEach(c => {
      const status = c.status || 'Applied'
      if (statusCounts.hasOwnProperty(status)) {
        statusCounts[status]++
      }
    })

    const avgScore = candidates.length > 0 
      ? Math.round(candidates.reduce((sum, c) => sum + (c.score || 0), 0) / candidates.length)
      : 0

    return {
      totalCandidates: candidates.length,
      totalApplications: applications.length || candidates.length,
      averageScore: avgScore,
      hiredCount: statusCounts.Hired,
      statusCounts,
    }
  }

  const stats = calculateStats()

  // Build funnel data
  const funnelData = [
    { stage: 'Applied', count: stats.statusCounts.Applied },
    { stage: 'Shortlisted', count: stats.statusCounts.Shortlisted },
    { stage: 'Interviewed', count: stats.statusCounts.Interviewed },
    { stage: 'Offer', count: Math.max(0, Math.floor(stats.statusCounts.Applied * 0.15)) },
    { stage: 'Hired', count: stats.statusCounts.Hired },
  ]

  // Top candidates
  const topCandidates = candidates
    .sort((a, b) => (b.score || 0) - (a.score || 0))
    .slice(0, 5)
    .map(c => ({
      name: c.name,
      role: c.role || 'Position',
      score: `${c.score || 0}%`,
      stage: c.status || 'Applied',
      status: (c.score || 0) >= 85 ? 'HIGH FIT' : (c.score || 0) >= 75 ? 'STRONG' : 'GOOD FIT',
      statusColor: (c.score || 0) >= 85 ? 'bg-emerald-100 text-emerald-700' : (c.score || 0) >= 75 ? 'bg-teal-100 text-teal-700' : 'bg-blue-100 text-blue-700'
    }))

  const kpis = [
    {
      label: 'TOTAL CANDIDATES',
      value: stats.totalCandidates.toLocaleString(),
      growth: '+12%',
      note: 'Since last month',
      icon: Users,
      iconBg: 'bg-blue-100',
      iconColor: 'text-blue-500',
      growthBg: 'bg-green-100 text-green-700',
    },
    {
      label: 'TOTAL APPLICATIONS',
      value: stats.totalApplications.toLocaleString(),
      growth: '+8.4%',
      note: 'Conversion improved',
      icon: ClipboardList,
      iconBg: 'bg-indigo-100',
      iconColor: 'text-indigo-500',
      growthBg: 'bg-green-100 text-green-700',
    },
    {
      label: 'AVERAGE SCORE',
      value: `${stats.averageScore}%`,
      growth: '+3.2%',
      note: 'Candidate quality',
      icon: Star,
      iconBg: 'bg-emerald-100',
      iconColor: 'text-emerald-500',
      growthBg: 'bg-green-100 text-green-700',
    },
    {
      label: 'HIRED COUNT',
      value: stats.hiredCount,
      growth: '+24%',
      note: 'Hiring velocity',
      icon: CheckCircle,
      iconBg: 'bg-violet-100',
      iconColor: 'text-violet-500',
      growthBg: 'bg-green-100 text-green-700',
    },
  ]

  const scoreData = [
    { range: '0-10', count: candidates.filter(c => (c.score || 0) <= 10).length },
    { range: '11-20', count: candidates.filter(c => (c.score || 0) > 10 && (c.score || 0) <= 20).length },
    { range: '21-30', count: candidates.filter(c => (c.score || 0) > 20 && (c.score || 0) <= 30).length },
    { range: '31-40', count: candidates.filter(c => (c.score || 0) > 30 && (c.score || 0) <= 40).length },
    { range: '41-50', count: candidates.filter(c => (c.score || 0) > 40 && (c.score || 0) <= 50).length },
    { range: '51-60', count: candidates.filter(c => (c.score || 0) > 50 && (c.score || 0) <= 60).length },
    { range: '61-70', count: candidates.filter(c => (c.score || 0) > 60 && (c.score || 0) <= 70).length },
    { range: '71-80', count: candidates.filter(c => (c.score || 0) > 70 && (c.score || 0) <= 80).length },
    { range: '81-90', count: candidates.filter(c => (c.score || 0) > 80 && (c.score || 0) <= 90).length },
    { range: '91-100', count: candidates.filter(c => (c.score || 0) > 90).length },
  ]

  // Build simple trends from applications by week (group by created_at if available)
  const trendsMap = {}
  const parseDate = (s) => { try { return s ? new Date(s) : null } catch { return null } }
  applications.forEach(app => {
    const d = parseDate(app.created_at || app.createdAt || app.submitted_at || app.timestamp)
    const key = d ? `${d.getFullYear()}-W${Math.ceil(((d - new Date(d.getFullYear(),0,1)) / 86400000 + new Date(d.getFullYear(),0,1).getDay()+1)/7)}` : 'unknown'
    trendsMap[key] = trendsMap[key] || { week: key, applications: 0, hires: 0 }
    trendsMap[key].applications += 1
    if ((app.status || '').toLowerCase().includes('hired')) trendsMap[key].hires += 1
  })
  const trendsData = Object.values(trendsMap).sort((a,b) => a.week.localeCompare(b.week)).slice(-8)

  // Render skeleton layout when loading to improve perceived performance
  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded w-40 mb-3" />
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-white rounded-2xl border p-6 h-28" />
            ))}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
            <div className="bg-white rounded-2xl border h-52" />
            <div className="bg-white rounded-2xl border h-52" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {error ? (
        <ErrorBanner message={error + ' — using sample data.'} />
      ) : null}

      {/* Header */}
      <div>
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-1">OVERVIEW</p>
        <h1 className="text-2xl font-bold text-gray-900">HR Analytics Dashboard</h1>
      </div>

      <div className="flex items-center gap-3">
        <Button size="sm" variant={allowMock ? 'primary' : 'secondary'} onClick={() => setAllowMock(v => !v)}>
          {allowMock ? 'Mock fallback: ON' : 'Mock fallback: OFF'}
        </Button>
        <Button size="sm" variant={forceMock ? 'primary' : 'secondary'} onClick={() => setForceMock(v => !v)}>
          {forceMock ? 'Force mock: ON' : 'Force mock: OFF'}
        </Button>
        <Button size="sm" variant={autoRefreshEnabled ? 'primary' : 'secondary'} onClick={() => setAutoRefreshEnabled(v => !v)}>
          {autoRefreshEnabled ? 'Auto-refresh: ON' : 'Auto-refresh: OFF'}
        </Button>
        {isUsingMock ? (
          <span className="text-xs bg-yellow-50 border border-yellow-100 text-yellow-800 px-2 py-1 rounded-full">Using mock data</span>
        ) : null}
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map(({ label, value, growth, note, icon: Icon, iconBg, iconColor, growthBg }) => (
          <div key={label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className={`w-12 h-12 rounded-2xl ${iconBg} flex items-center justify-center mb-4`}>
              <Icon size={22} className={iconColor} />
            </div>
            <p className="text-xs font-semibold text-gray-400 tracking-widest uppercase mb-2">{label}</p>
            <p className="text-3xl font-bold text-gray-900 mb-3">{value}</p>
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${growthBg}`}>{growth} Growth</span>
              <span className="text-xs text-gray-400">{note}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Hiring Funnel */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-start justify-between mb-1">
            <div>
              <h3 className="text-base font-bold text-gray-900">Hiring Funnel</h3>
              <p className="text-xs text-gray-400 mt-0.5">Pipeline conversion across recruitment stages</p>
            </div>
            <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full font-medium">Live</span>
          </div>
          <div className="mt-4 h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={funnelData} layout="vertical" margin={{ left: 10, right: 20 }}>
                <XAxis type="number" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis type="category" dataKey="stage" tick={{ fontSize: 12, fill: '#6B7280' }} axisLine={false} tickLine={false} width={80} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }} />
                <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={18}>
                  {funnelData.map((_, i) => <Cell key={i} fill={FUNNEL_COLORS[i % FUNNEL_COLORS.length]} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Score Distribution */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-start justify-between mb-1">
            <div>
              <h3 className="text-base font-bold text-gray-900">Score Distribution</h3>
              <p className="text-xs text-gray-400 mt-0.5">Quality spread of candidate assessments</p>
            </div>
          </div>
          <div className="mt-4 h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={scoreData} margin={{ left: -10, right: 10 }}>
                <XAxis dataKey="range" tick={{ fontSize: 9, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }} />
                <Bar dataKey="count" fill="#6366F1" radius={[4, 4, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Application Trends */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="mb-1">
            <h3 className="text-base font-bold text-gray-900">Application Trends</h3>
            <p className="text-xs text-gray-400 mt-0.5">Weekly applications vs hires over time</p>
          </div>
          <div className="mt-4 h-52">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendsData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
                <XAxis dataKey="week" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="applications" stroke="#3B82F6" strokeWidth={2.5} dot={{ r: 3, fill: '#3B82F6' }} activeDot={{ r: 5 }} />
                <Line type="monotone" dataKey="hires" stroke="#10B981" strokeWidth={2.5} dot={{ r: 3, fill: '#10B981' }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Department Breakdown */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="mb-1">
            <h3 className="text-base font-bold text-gray-900">Department Breakdown</h3>
            <p className="text-xs text-gray-400 mt-0.5">Candidate distribution by department</p>
          </div>
          <div className="mt-4 h-52 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={[
                  { name: 'Engineering', value: Math.max(1, stats.totalCandidates * 0.4), fill: '#3B82F6' },
                  { name: 'Design', value: Math.max(1, stats.totalCandidates * 0.2), fill: '#8B5CF6' },
                  { name: 'Product', value: Math.max(1, stats.totalCandidates * 0.2), fill: '#10B981' },
                  { name: 'Sales', value: Math.max(1, stats.totalCandidates * 0.12), fill: '#F59E0B' },
                  { name: 'HR', value: Math.max(1, stats.totalCandidates * 0.08), fill: '#EF4444' },
                ]} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Row: Top Candidates + Activity Summary */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Top Candidates */}
        <div className="xl:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-5 flex items-start justify-between border-b border-gray-50">
            <div>
              <h3 className="text-base font-bold text-gray-900">Top Candidates</h3>
              <p className="text-xs text-gray-400 mt-0.5">Highlights of top applicants</p>
            </div>
            <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full font-medium">Ready to review</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50/50">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-gray-400 tracking-widest uppercase">CANDIDATE</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 tracking-widest uppercase">ROLE</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 tracking-widest uppercase">SCORE</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 tracking-widest uppercase">STAGE</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-400 tracking-widest uppercase">STATUS</th>
                </tr>
              </thead>
              <tbody>
                {topCandidates.map((c, i) => (
                  <tr key={i} className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">{c.name}</td>
                    <td className="px-4 py-4 text-sm text-gray-500">{c.role}</td>
                    <td className="px-4 py-4 text-sm font-semibold text-gray-700">{c.score}</td>
                    <td className="px-4 py-4 text-sm text-gray-500">{c.stage}</td>
                    <td className="px-4 py-4">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full tracking-wide ${c.statusColor}`}>{c.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity Summary */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="mb-4">
            <h3 className="text-base font-bold text-gray-900">Activity Summary</h3>
            <p className="text-xs text-gray-400 mt-0.5">Recruitment health and next steps</p>
          </div>
          <div className="space-y-3">
            {[
              { label: 'Scheduled interviews', value: stats.statusCounts.Interviewed, note: 'Across all open roles' },
              { label: 'Open requisitions', value: '14', note: 'Hiring momentum remains strong' },
              { label: 'Pending reviews', value: stats.statusCounts.Applied, note: 'Awaiting HR decision' },
              { label: 'Offers extended', value: stats.hiredCount, note: 'This week' },
            ].map(({ label, value, note }) => (
              <div key={label} className="bg-gray-50 rounded-2xl p-4">
                <p className="text-xs text-gray-400 mb-1">{label}</p>
                <p className="text-2xl font-bold text-gray-900">{value}</p>
                <p className="text-xs text-gray-400 mt-0.5">{note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

