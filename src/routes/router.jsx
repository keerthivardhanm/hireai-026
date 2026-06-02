import { createBrowserRouter, Navigate } from 'react-router-dom'
import ProtectedLayout from '../components/layout/ProtectedLayout'
import LoginPage from '../pages/LoginPage'
import RegisterPage from '../pages/RegisterPage'
import DashboardPage from '../pages/DashboardPage'
import PipelinePage from '../pages/PipelinePage'
import JobsPage from '../pages/JobsPage'
import CandidatesPage from '../pages/CandidatesPage'
import CandidateDetailPage from '../pages/CandidateDetailPage'
import AnalyticsPage from '../pages/AnalyticsPage'
import CopilotPage from '../pages/CopilotPage'
import SettingsPage from '../pages/SettingsPage'

const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  {
    element: <ProtectedLayout />,
    children: [
      { path: '/', element: <Navigate to="/dashboard" replace /> },
      { path: '/dashboard', element: <DashboardPage /> },
      { path: '/pipeline', element: <PipelinePage /> },
      { path: '/jobs', element: <JobsPage /> },
      { path: '/candidates', element: <CandidatesPage /> },
      { path: '/candidates/:candidateId', element: <CandidateDetailPage /> },
      { path: '/analytics', element: <AnalyticsPage /> },
      { path: '/copilot', element: <CopilotPage /> },
      { path: '/settings', element: <SettingsPage /> },
    ],
  },
  { path: '*', element: <Navigate to="/dashboard" replace /> },
])

export default router
