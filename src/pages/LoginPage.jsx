import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import {
  motion,
  AnimatePresence,
} from 'framer-motion'
import {
  ArrowLeft,
  CheckCircle2,
  Loader2,
  LockKeyhole,
  Mail,
  ShieldCheck,
  Zap,
} from 'lucide-react'
import { useAuthStore } from '../store/auth'
import { authService } from '../api/services'

const shellTransition = {
  duration: 0.55,
  ease: [0.16, 1, 0.3, 1],
}

const panelVariants = {
  initial: { opacity: 0, y: 18, scale: 0.985 },
  animate: { opacity: 1, y: 0, scale: 1, transition: shellTransition },
  exit: { opacity: 0, y: -12, scale: 0.985, transition: { duration: 0.28 } },
}

function AuthInput({ icon: Icon, type = 'text', placeholder, value, onChange, name }) {
  return (
    <label className="group relative block">
      <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors duration-200 group-focus-within:text-cyan-300">
        <Icon size={18} />
      </div>

      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="h-14 w-full rounded-2xl border border-white/10 bg-white/5 pl-12 pr-4 text-sm text-white outline-none backdrop-blur-md transition-all duration-300 placeholder:text-slate-500 focus:border-cyan-300/50 focus:bg-white/[0.07] focus:shadow-[0_0_0_4px_rgba(34,211,238,0.10)]"
      />
    </label>
  )
}

function LoginView({ onForgot }) {
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ email: '', password: '' })
  const navigate = useNavigate()
  const setLogin = useAuthStore((s) => s.setLogin)
  const setError = useAuthStore((s) => s.setError)
  const authError = useAuthStore((s) => s.error)

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const data = await authService.login(form.email, form.password)
      const token = data?.access_token || data?.token || data?.accessToken
      const user = data?.user || data
      if (token) {
        setLogin(token, user)
        navigate('/dashboard')
      } else {
        setError('Authentication failed. Contact admin for assistance.')
      }
    } catch (err) {
      const status = err?.response?.status
      if (status === 401 || status === 403) {
        setError('Invalid credentials — authentication failed. Contact admin for assistance.')
      } else {
        const msg = err?.response?.data?.detail || err?.response?.data?.message || err.message || 'Login failed'
        setError(msg)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      key="login"
      variants={panelVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-6"
    >
      <div className="space-y-2 text-center sm:text-left">
        <h2 className="text-3xl font-bold tracking-tight text-white">Welcome back</h2>
        <p className="text-sm leading-6 text-slate-300">
          Sign in to continue managing candidates, hiring pipelines, and AI insights.
        </p>
      </div>

      {authError ? (
        <div className="rounded-md bg-red-50 border border-red-100 p-3 text-sm text-red-700">
          {authError}
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthInput
          icon={Mail}
          name="email"
          type="email"
          placeholder="Work email"
          value={form.email}
          onChange={handleChange}
        />

        <AuthInput
          icon={LockKeyhole}
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />

        <div className="flex items-center justify-between gap-3 text-sm">
          <label className="flex items-center gap-2 text-slate-400">
            <input type="checkbox" className="h-4 w-4 rounded border-white/10 bg-white/5" />
            Remember me
          </label>

          <button
            type="button"
            onClick={onForgot}
            className="font-medium text-cyan-300 transition hover:text-cyan-200"
          >
            Forgot password?
          </button>
        </div>

        <motion.button
          whileHover={{ y: -1, scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          type="submit"
          disabled={loading}
          className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-900/30 transition disabled:cursor-not-allowed disabled:opacity-80"
        >
          {loading ? <Loader2 size={18} className="animate-spin" /> : null}
          {loading ? 'Signing in...' : 'Sign in'}
        </motion.button>
      </form>
    </motion.div>
  )
}

function ForgotPasswordView({ email, setEmail, onBack, onSuccess }) {
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      // integrate backend call here
      // await sendPasswordResetEmail(email)
      await new Promise((r) => setTimeout(r, 1300))
      onSuccess()
    } finally {
      setLoading(false)
    }
  }

  return (
    <motion.div
      key="forgot"
      variants={panelVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-6"
    >
      <div className="space-y-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to sign in
        </button>

        <div className="space-y-2 text-center sm:text-left">
          <h2 className="text-3xl font-bold tracking-tight text-white">Forgot password</h2>
          <p className="text-sm leading-6 text-slate-300">
            Enter your account email and we’ll send a secure reset link.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthInput
          icon={Mail}
          name="forgotEmail"
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <motion.button
          whileHover={{ y: -1, scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          type="submit"
          disabled={loading || !email}
          className="flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-900/30 transition disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? <Loader2 size={18} className="animate-spin" /> : null}
          {loading ? 'Sending reset link...' : 'Send reset link'}
        </motion.button>
      </form>
    </motion.div>
  )
}

function EmailSentView({ email, onBack }) {
  return (
    <motion.div
      key="sent"
      variants={panelVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-6 text-center sm:text-left"
    >
      <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-emerald-400/10 ring-1 ring-emerald-400/20">
        <CheckCircle2 size={30} className="text-emerald-300" />
      </div>

      <div className="space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-white">Check your email</h2>
        <p className="text-sm leading-6 text-slate-300">
          We sent a password reset link to <span className="font-medium text-white">{email}</span>.
        </p>
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-300">
        Use the link in the email to open the reset-password page and set a new password.
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onBack}
          className="h-12 rounded-2xl border border-white/10 bg-white/5 px-5 text-sm font-medium text-white transition hover:bg-white/10"
        >
          Back to sign in
        </button>

        <button
          type="button"
          className="h-12 rounded-2xl px-5 text-sm font-medium text-cyan-300 transition hover:text-cyan-200"
        >
          Resend email
        </button>
      </div>
    </motion.div>
  )
}

export default function LoginPage() {
  const { isAuthenticated } = useAuthStore()
  const [mode, setMode] = useState('login')
  const [forgotEmail, setForgotEmail] = useState('')

  if (isAuthenticated) return <Navigate to="/dashboard" replace />

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(6,182,212,0.14),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.16),transparent_30%),linear-gradient(135deg,#020617_0%,#0f172a_45%,#111827_100%)]" />
      <div className="absolute inset-0 opacity-[0.08] bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:64px_64px]" />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid w-full max-w-7xl items-center gap-8 lg:grid-cols-[1.1fr_520px]">
          {/* left content */}
          <div className="hidden lg:block">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={shellTransition}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/8 px-4 py-3 backdrop-blur-xl">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-500 shadow-lg">
                  <Zap size={20} className="text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">HireAI Copilot</p>
                  <p className="text-xs text-slate-400">AI-powered hiring workflow</p>
                </div>
              </div>

              <h1 className="mt-8 text-5xl font-bold leading-tight tracking-tight text-white">
                Perfectly aligned hiring workflows for modern HR teams.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-8 text-slate-300">
                Streamline candidate screening, recruiter collaboration, password recovery,
                and secure access in one integrated experience.
              </p>

              <div className="mt-8 grid max-w-xl grid-cols-1 gap-4">
                {[
                  'Unified login and password recovery workflow',
                  'Motion-based transitions for seamless auth states',
                  'Consistent panel alignment across every form state',
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 backdrop-blur-xl"
                  >
                    <CheckCircle2 size={18} className="text-emerald-300" />
                    <span className="text-sm text-slate-200">{point}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* auth card */}
          <motion.div
            layout
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={shellTransition}
            className="relative mx-auto w-full max-w-[520px]"
          >
            <div className="rounded-[32px] border border-white/10 bg-white/10 p-3 shadow-2xl backdrop-blur-2xl">
              <div className="rounded-[28px] border border-white/10 bg-slate-950/50 p-6 sm:p-8">
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 to-blue-500">
                      <Zap size={18} className="text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">Secure access</p>
                      <p className="text-xs text-slate-400">Authentication workflow</p>
                    </div>
                  </div>

                  <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                    <div className="flex items-center gap-1.5">
                      <ShieldCheck size={14} />
                      Protected
                    </div>
                  </div>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  {mode === 'login' && (
                    <LoginView onForgot={() => setMode('forgot')} />
                  )}

                  {mode === 'forgot' && (
                    <ForgotPasswordView
                      email={forgotEmail}
                      setEmail={setForgotEmail}
                      onBack={() => setMode('login')}
                      onSuccess={() => setMode('email-sent')}
                    />
                  )}

                  {mode === 'email-sent' && (
                    <EmailSentView
                      email={forgotEmail}
                      onBack={() => setMode('login')}
                    />
                  )}
                </AnimatePresence>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
                  className="mt-6 rounded-3xl border-t border-white/10 pt-5 text-sm text-slate-400"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-center sm:text-left">
                      New to HireAI? Create your free workspace and start hiring faster.
                    </p>
                    <Link
                      to="/register"
                      className="inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-900/25 transition hover:brightness-110"
                    >
                      Create account
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}