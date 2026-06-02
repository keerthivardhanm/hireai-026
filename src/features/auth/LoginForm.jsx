import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { Mail, Lock, Eye, EyeOff, AlertCircle } from 'lucide-react'
import { useAuthStore } from '../../store/auth'
import { authService } from '../../api/services'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'

function validate(email, password) {
  const errors = {}
  if (!email) errors.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    errors.email = 'Please enter a valid email'
  if (!password) errors.password = 'Password is required'
  else if (password.length < 6)
    errors.password = 'Password must be at least 6 characters'
  return errors
}

export default function LoginForm() {
  const navigate = useNavigate()
  const { setLogin, setLoading, setError } = useAuthStore()
  const authError = useAuthStore((s) => s.error)
  const loading = useAuthStore((s) => s.loading)

  const [form, setForm] = useState({ email: '', password: '', rememberMe: false })
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
    if (authError) setError(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate(form.email, form.password)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await authService.login(form.email, form.password)
      
      // Extract token and user from response
      const token = response.access_token || response.token
      const user = response.user || {
        name: form.email.split('@')[0],
        email: form.email,
        role: 'hr_manager',
      }

      if (token) {
        setLogin(token, user)
        navigate('/dashboard')
      } else {
        setError('Invalid response from server')
      }
    } catch (err) {
      const msg = err?.response?.data?.message || err?.response?.data?.detail || err.message || 'Login failed'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">Welcome back</h2>
        <p className="text-slate-500 mt-1.5 text-sm">
          Sign in to your HireAI Copilot account
        </p>
      </div>

      {authError && (
        <div className="mb-4 flex items-center gap-2.5 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl text-sm">
          <AlertCircle size={16} className="flex-shrink-0" />
          {authError}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <Input
          label="Email address"
          name="email"
          type="email"
          placeholder="hr@company.com"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
          leftIcon={Mail}
          autoComplete="email"
          disabled={loading}
        />

        <Input
          label="Password"
          name="password"
          type={showPassword ? 'text' : 'password'}
          placeholder="••••••••"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
          leftIcon={Lock}
          autoComplete="current-password"
          disabled={loading}
          rightElement={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              disabled={loading}
              className="text-slate-400 hover:text-slate-600 transition-colors disabled:opacity-50"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          }
        />

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              name="rememberMe"
              checked={form.rememberMe}
              onChange={handleChange}
              disabled={loading}
              className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 disabled:opacity-50"
            />
            <span className="text-sm text-slate-600">Remember me</span>
          </label>
          <button 
            type="button" 
            disabled={loading}
            className="text-sm text-blue-600 hover:text-blue-700 font-medium disabled:opacity-50"
          >
            Forgot password?
          </button>
        </div>

        <Button type="submit" fullWidth loading={loading} size="lg" className="mt-2">
          Sign in
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Don't have an account?{' '}
        <Link to="/register" className="text-blue-600 hover:text-blue-700 font-medium">
          Create account
        </Link>
      </p>
    </div>
  )
}
