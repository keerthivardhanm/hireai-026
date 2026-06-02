import axios from 'axios'
import { useAuthStore } from '../store/auth'

const DEFAULT_BASE = 'https://hire-ai-webdev-w4.onrender.com/api'
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || DEFAULT_BASE,
  timeout: 15000,
})

// Request interceptor: Add JWT token
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor: Handle errors and token refresh
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      // Token expired or invalid
      useAuthStore.getState().logout()
      window.location.href = '/login'
    }
    return Promise.reject(err)
  }
)

export default api
