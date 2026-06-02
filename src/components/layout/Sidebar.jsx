import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Users, Briefcase, BarChart3, Star, Settings, X } from 'lucide-react'

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/candidates', icon: Users, label: 'Candidates' },
  { to: '/jobs', icon: Briefcase, label: 'Jobs' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
  { to: '/copilot', icon: Star, label: 'AI Copilot' },
  { to: '/settings', icon: Settings, label: 'Settings' },
]

export default function Sidebar({ isOpen, onClose }) {
  return (
    <aside className={`fixed lg:static inset-y-0 left-0 z-30 w-[260px] flex-shrink-0 bg-white border-r border-gray-100 flex flex-col transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
      <div className="flex items-center justify-between px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
            <span className="text-white text-sm font-bold">AI</span>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-400 tracking-widest uppercase leading-none">HIREAI</p>
            <p className="text-base font-bold text-gray-900 leading-tight">Copilot</p>
          </div>
        </div>
        <button onClick={onClose} className="lg:hidden p-1.5 rounded-lg text-gray-400 hover:bg-gray-100"><X size={16} /></button>
      </div>
      <nav className="flex-1 px-4 pb-4 space-y-1 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink key={to} to={to} onClick={onClose}
            className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-150 cursor-pointer ${isActive ? 'bg-slate-800 text-white shadow-sm' : 'text-gray-500 hover:bg-gray-50 hover:text-gray-800'}`}
          >
            {({ isActive }) => (<><Icon size={18} strokeWidth={isActive ? 2 : 1.75} /><span>{label}</span></>)}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
