import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from 'recharts'
import { AlertCircle } from 'lucide-react'

const FUNNEL_COLORS = ['#3B82F6', '#6366F1', '#8B5CF6', '#10B981', '#059669']

// KPI Card Component
export function KPICard({ label, value, growth, note, icon: Icon, iconBg, iconColor, growthBg }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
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
  )
}

// Hiring Funnel Chart Component
export function HiringFunnelChart({ data }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-start justify-between mb-1">
        <div>
          <h3 className="text-base font-bold text-gray-900">Hiring Funnel</h3>
          <p className="text-xs text-gray-400 mt-0.5">Pipeline conversion across recruitment stages</p>
        </div>
        <span className="text-xs bg-gray-100 text-gray-600 px-3 py-1.5 rounded-full font-medium">Live insights</span>
      </div>
      <div className="mt-4 h-52">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ left: 10, right: 20 }}>
            <XAxis type="number" tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="stage" tick={{ fontSize: 12, fill: '#6B7280' }} axisLine={false} tickLine={false} width={80} />
            <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }} />
            <Bar dataKey="count" radius={[0, 6, 6, 0]} barSize={18}>
              {data.map((_, i) => <Cell key={i} fill={FUNNEL_COLORS[i % FUNNEL_COLORS.length]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

// Score Distribution Chart Component
export function ScoreDistributionChart({ data }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <div className="flex items-start justify-between mb-1">
        <div>
          <h3 className="text-base font-bold text-gray-900">Score Distribution</h3>
          <p className="text-xs text-gray-400 mt-0.5">Quality spread of candidate assessments</p>
        </div>
      </div>
      <div className="mt-4 h-52">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ left: -10, right: 10 }}>
            <XAxis dataKey="range" tick={{ fontSize: 9, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#9CA3AF' }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }} />
            <Bar dataKey="count" fill="#6366F1" radius={[4, 4, 0, 0]} barSize={20} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

// Application Trends Chart Component
export function ApplicationTrendsChart({ data }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <div className="mb-1">
        <h3 className="text-base font-bold text-gray-900">Application Trends</h3>
        <p className="text-xs text-gray-400 mt-0.5">Weekly applications vs hires over time</p>
      </div>
      <div className="mt-4 h-52">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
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
  )
}

// Department Breakdown Chart Component
export function DepartmentBreakdownChart({ data, totalCandidates }) {
  const pieData = [
    { name: 'Engineering', value: Math.max(1, totalCandidates * 0.4), fill: '#3B82F6' },
    { name: 'Design', value: Math.max(1, totalCandidates * 0.2), fill: '#8B5CF6' },
    { name: 'Product', value: Math.max(1, totalCandidates * 0.2), fill: '#10B981' },
    { name: 'Sales', value: Math.max(1, totalCandidates * 0.12), fill: '#F59E0B' },
    { name: 'HR', value: Math.max(1, totalCandidates * 0.08), fill: '#EF4444' },
  ]

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
      <div className="mb-1">
        <h3 className="text-base font-bold text-gray-900">Department Breakdown</h3>
        <p className="text-xs text-gray-400 mt-0.5">Candidate distribution by department</p>
      </div>
      <div className="mt-4 h-52 flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={pieData} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value"></Pie>
            <Tooltip contentStyle={{ borderRadius: 12, border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)', fontSize: 12 }} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

// Top Candidates Table Component
export function TopCandidatesTable({ candidates }) {
  return (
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
          <tbody className="divide-y divide-gray-100">
            {candidates.map(({ name, role, score, stage, status, statusColor }) => (
              <tr key={name} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{name}</td>
                <td className="px-4 py-4 text-sm text-gray-600">{role}</td>
                <td className="px-4 py-4 text-sm font-semibold text-gray-900">{score}</td>
                <td className="px-4 py-4 text-sm text-gray-600">{stage}</td>
                <td className="px-4 py-4">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColor}`}>
                    {status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
