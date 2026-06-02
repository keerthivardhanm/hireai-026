import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Demo user storage functions
const getStoredUsers = () => {
  const stored = localStorage.getItem('hireai-demo-users')
  if (stored) {
    return JSON.parse(stored)
  }
  // Default demo account
  return {
    'demo@hireai.com': {
      email: 'demo@hireai.com',
      password: 'demo123',
      name: 'Demo User',
      role: 'hr_manager',
    },
  }
}

const saveUser = (email, password, name, role) => {
  const users = getStoredUsers()
  users[email] = { email, password, name, role }
  localStorage.setItem('hireai-demo-users', JSON.stringify(users))
}

const verifyUser = (email, password) => {
  const users = getStoredUsers()
  const user = users[email]
  return user && user.password === password ? user : null
}

export const useAuthStore = create(
  persist(
    (set) => ({
      token: null,
      user: null,
      isAuthenticated: false,
      loading: false,
      error: null,

      setLogin: (token, user) =>
        set({ token, user, isAuthenticated: true, error: null }),

      setLogout: () =>
        set({ token: null, user: null, isAuthenticated: false, error: null }),

      setLoading: (loading) => set({ loading }),

      setError: (error) => set({ error }),

      clearError: () => set({ error: null }),

      // Demo authentication - verify credentials and login
      demoLogin: (email, password) => {
        const user = verifyUser(email, password)
        if (user) {
          const token = `demo-token-${Date.now()}`
          set({
            token,
            user: { name: user.name, email: user.email, role: user.role },
            isAuthenticated: true,
            error: null,
          })
          return true
        }
        set({ error: 'Invalid email or password', isAuthenticated: false })
        return false
      },

      // Demo registration - create new user and login
      demoRegister: (email, password, name, role) => {
        const users = getStoredUsers()
        if (users[email]) {
          set({ error: 'Email already registered', isAuthenticated: false })
          return false
        }
        saveUser(email, password, name, role)
        const token = `demo-token-${Date.now()}`
        set({
          token,
          user: { name, email, role },
          isAuthenticated: true,
          error: null,
        })
        return true
      },

      // Keep old names for backward compatibility
      login: (token, user) =>
        set({ token, user, isAuthenticated: true }),

      logout: () =>
        set({ token: null, user: null, isAuthenticated: false }),
    }),
    {
      name: 'hireai-auth',
    }
  )
)
