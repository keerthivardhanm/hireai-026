import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { useAuthStore } from '../../store/auth'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

export default function ProtectedLayout() {
  const { isAuthenticated } = useAuthStore()
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/30 z-20 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-y-auto">
          <div className="p-6 lg:p-8 max-w-screen-2xl mx-auto page-fade-in">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
