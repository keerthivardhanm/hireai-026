import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { User, Mail, Lock, Eye, EyeOff, ChevronDown, AlertCircle } from 'lucide-react'
import { useAuthStore } from '../../store/auth'
import { authService } from '../../api/services'
import Button from '../../components/common/Button'
import Input from '../../components/common/Input'

const ROLES = [
  { value: 'recruiter', label: 'Recruiter' },
  { value: 'hr_manager', label: 'HR Manager' },
  { value: 'hiring_manager', label: 'Hiring Manager' },
]

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Full name is required'
  if (!form.email) errors.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = 'Please enter a valid email'
  if (!form.password) errors.password = 'Password is required'
  else if (form.password.length < 6)
    errors.password = 'Password must be at least 6 characters'
  if (!form.confirmPassword) errors.confirmPassword = 'Please confirm your password'
  else if (form.password !== form.confirmPassword)
    errors.confirmPassword = 'Passwords do not match'
  if (!form.role) errors.role = 'Please select a role'
  return errors
}

export default function RegisterForm() {
  const navigate = useNavigate()
  const { setLogin } = useAuthStore()
  const authError = useAuthStore((s) => s.error)
  const { setError } = useAuthStore()

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: '',
  })
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
    if (authError) setError(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setLoading(true)
    setError(null)

    try {
      // Try backend first
      const response = await authService.register(form.email, form.password, form.name, form.role)
      
      const token = response.access_token || response.token
      
      if (token) {
        const user = response.user || {
          name: form.name,
          email: form.email,
          role: form.role,
        }
        setLogin(token, user)
        navigate('/dashboard')
        // full reload to ensure app state and protected routes rehydrate
        try {
          window.location.reload()
        } catch (e) {
          // ignore if reload not allowed in some test envs
        }
      } else {
        navigate('/login', { state: { message: 'Registration successful! Please sign in.' } })
      }
    } catch (err) {
      const status = err?.response?.status
      const msg = err?.response?.data?.message || err?.response?.data?.detail || err.message || 'Registration failed'
      if (status === 422) {
        // validation error — show details if available
        setError(Array.isArray(err?.response?.data?.detail) ? (err.response.data.detail.map(d => d.msg).join('; ')) : msg)
      } else if (status === 409 || (msg && msg.toLowerCase().includes('already'))) {
        setError('Email already registered. Please login instead.')
      } else {
        setError(msg)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">Create account</h2>
        <p className="text-slate-500 mt-1.5 text-sm">
          Join HireAI Copilot to streamline recruitment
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
          label="Full name"
          name="name"
          type="text"
          placeholder="Jane Smith"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
          leftIcon={User}
          autoComplete="name"
          disabled={loading}
        />

        <Input
          label="Email address"
          name="email"
          type="email"
          placeholder="jane@company.com"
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
          placeholder="Min. 6 characters"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
          leftIcon={Lock}
          disabled={loading}
          rightElement={
            <button 
              type="button" 
              onClick={() => setShowPassword(!showPassword)}
              disabled={loading}
              className="text-slate-400 hover:text-slate-600 disabled:opacity-50"
            >
              {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          }
        />

        <Input
          label="Confirm password"
          name="confirmPassword"
          type={showConfirm ? 'text' : 'password'}
          placeholder="Repeat your password"
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
          leftIcon={Lock}
          disabled={loading}
          rightElement={
            <button 
              type="button" 
              onClick={() => setShowConfirm(!showConfirm)}
              disabled={loading}
              className="text-slate-400 hover:text-slate-600 disabled:opacity-50"
            >
              {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          }
        />

        {/* Role select */}
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium text-slate-700">Role</label>
          <div className="relative">
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              disabled={loading}
              className={`w-full px-3 py-2.5 text-sm border rounded-xl appearance-none cursor-pointer focus:outline-none focus:ring-2 transition-all pr-9 disabled:opacity-50 ${
                errors.role
                  ? 'border-red-300 bg-red-50 focus:border-red-400 focus:ring-red-500/20 text-red-800'
                  : form.role
                  ? 'border-slate-200 bg-white focus:border-blue-400 focus:ring-blue-500/20 text-slate-900'
                  : 'border-slate-200 bg-white text-slate-400 focus:border-blue-400 focus:ring-blue-500/20'
              }`}
            >
              <option value="" disabled>Select your role</option>
              {ROLES.map((r) => (
                <option key={r.value} value={r.value}>{r.label}</option>
              ))}
            </select>
            <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
          </div>
          {errors.role && <p className="text-xs text-red-600">{errors.role}</p>}
        </div>

        <Button type="submit" fullWidth loading={loading} size="lg" className="mt-2">
          Create account
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        Already have an account?{' '}
        <Link to="/login" className="text-blue-600 hover:text-blue-700 font-medium">
          Sign in
        </Link>
      </p>
    </div>
  )
}

