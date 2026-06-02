import { Navigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  Users,
  UserPlus,
  Zap,
  BarChart3,
  Brain,
} from 'lucide-react'
import { useAuthStore } from '../store/auth'
import RegisterForm from '../features/auth/RegisterForm'

const shellTransition = {
  duration: 0.65,
  ease: [0.16, 1, 0.3, 1],
}

const floatingA = {
  animate: {
    y: [0, -10, 0],
    transition: {
      duration: 4.8,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

const floatingB = {
  animate: {
    y: [0, 8, 0],
    transition: {
      duration: 5.8,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.12,
    },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: shellTransition,
  },
}

const stats = [
  { label: 'Teams onboarded', value: '2,400+' },
  { label: 'Hiring speed', value: '+38%' },
  { label: 'Screening accuracy', value: '94%' },
]

const features = [
  {
    icon: Brain,
    title: 'AI candidate screening',
    text: 'Auto-prioritize applicants with recruiter-friendly intelligence and summaries.',
  },
  {
    icon: Users,
    title: 'Collaborative hiring',
    text: 'Bring recruiters, interviewers, and hiring managers into one shared workflow.',
  },
  {
    icon: BarChart3,
    title: 'Live pipeline visibility',
    text: 'Track funnel movement, team activity, and hiring velocity in real time.',
  },
]

export default function RegisterPage() {
  const { isAuthenticated } = useAuthStore()

  if (isAuthenticated) return <Navigate to="/dashboard" replace />

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      {/* layered background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.16),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(59,130,246,0.18),transparent_28%),linear-gradient(135deg,#020617_0%,#0f172a_44%,#111827_100%)]" />
        <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:70px_70px]" />
        <div className="absolute left-[-8%] top-[8%] h-80 w-80 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute right-[-8%] bottom-[6%] h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
      </div>

      <div className="relative z-10 grid min-h-screen lg:grid-cols-[1.08fr_0.92fr]">
        {/* left content */}
        <motion.section
          variants={stagger}
          initial="hidden"
          animate="show"
          className="hidden lg:flex flex-col justify-between px-10 py-10 xl:px-16 xl:py-14"
        >
          <div>
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/8 px-4 py-3 backdrop-blur-xl shadow-2xl"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-500 shadow-lg shadow-cyan-900/40">
                <Zap size={20} className="text-white" strokeWidth={2.6} />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">HireAI Copilot</p>
                <p className="text-xs text-slate-400">Recruitment operating system</p>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="mt-12 max-w-2xl">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200 backdrop-blur-md">
                <Sparkles size={14} />
                Fast onboarding for modern teams
              </div>

              <h1 className="max-w-xl text-5xl font-bold leading-[1.05] tracking-tight text-white xl:text-6xl">
                Create your hiring workspace with clarity,
                <span className="block bg-gradient-to-r from-cyan-200 via-blue-200 to-white bg-clip-text text-transparent">
                  speed, and intelligence.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-slate-300 xl:text-lg">
                Launch your recruitment workflow, organize candidate pipelines,
                invite collaborators, and turn hiring into a structured AI-assisted process.
              </p>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-10 grid max-w-2xl grid-cols-3 gap-4"
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/6 px-5 py-4 backdrop-blur-xl"
                >
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="mt-1 text-xs uppercase tracking-[0.18em] text-slate-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div
              variants={stagger}
              className="mt-10 grid max-w-2xl gap-4"
            >
              {features.map(({ icon: Icon, title, text }) => (
                <motion.div
                  key={title}
                  variants={fadeUp}
                  className="group rounded-3xl border border-white/10 bg-white/6 p-5 backdrop-blur-xl transition-all duration-300 hover:border-cyan-300/30 hover:bg-white/10"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400/15 to-blue-500/15 ring-1 ring-white/10">
                      <Icon size={20} className="text-cyan-200" />
                    </div>

                    <div>
                      <h3 className="text-base font-semibold text-white">{title}</h3>
                      <p className="mt-1 text-sm leading-6 text-slate-300">{text}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          <motion.div
            variants={fadeUp}
            className="mt-12 rounded-3xl border border-white/10 bg-white/5 px-6 py-5 backdrop-blur-xl"
          >
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {['HR', 'TA', 'OP', 'AI'].map((init, i) => (
                  <div
                    key={init}
                    className={`flex h-11 w-11 items-center justify-center rounded-full border-2 border-slate-950 text-xs font-bold text-white ${
                      i % 2 === 0
                        ? 'bg-gradient-to-br from-cyan-400 to-blue-500'
                        : 'bg-gradient-to-br from-indigo-500 to-blue-700'
                    }`}
                  >
                    {init}
                  </div>
                ))}
              </div>

              <div>
                <p className="text-sm font-semibold text-white">
                  Built for HR, recruiters, and hiring managers
                </p>
                <p className="text-xs text-slate-400">
                  Unified access, collaboration, and pipeline visibility from the start.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.section>

        {/* right auth panel */}
        <section className="relative flex items-center justify-center px-5 py-8 sm:px-8 lg:px-10">
          {/* floating cards outside form bounds */}
          <motion.div
            variants={floatingA}
            animate="animate"
            className="pointer-events-none absolute left-6 top-16 hidden xl:block"
          >
            <div className="w-56 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-xl shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-emerald-400/15 p-2">
                  <CheckCircle2 size={18} className="text-emerald-300" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Workspace setup</p>
                  <p className="text-sm font-semibold text-white">Guided onboarding ready</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            variants={floatingB}
            animate="animate"
            className="pointer-events-none absolute bottom-16 right-6 hidden xl:block"
          >
            <div className="w-56 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-xl shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-cyan-400/15 p-2">
                  <UserPlus size={18} className="text-cyan-300" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Account access</p>
                  <p className="text-sm font-semibold text-white">Secure registration flow</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ rotateY: -90, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            transition={{ ...shellTransition, duration: 0.7 }}
            style={{ transformStyle: 'preserve-3d' }}
            className="relative w-full max-w-xl"
          >
            {/* mobile logo */}
            <div className="mb-6 flex items-center gap-3 lg:hidden">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-500 shadow-lg shadow-cyan-900/40">
                <Zap size={20} className="text-white" strokeWidth={2.6} />
              </div>
              <div>
                <p className="text-base font-bold text-white">HireAI Copilot</p>
                <p className="text-xs text-slate-400">Create your workspace</p>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-white/10 shadow-2xl backdrop-blur-2xl">
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.16),rgba(255,255,255,0.05),rgba(255,255,255,0.02))]" />
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/60 to-transparent" />

              <div className="relative p-6 sm:p-8 md:p-10">
                <div className="mb-8 flex items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                      <ShieldCheck size={14} />
                      Secure registration
                    </div>

                    <h2 className="mt-4 text-3xl font-bold tracking-tight text-white">
                      Create your account
                    </h2>
                    <p className="mt-2 max-w-sm text-sm leading-6 text-slate-300">
                      Start with a clean setup experience and bring your hiring process,
                      team collaboration, and intelligence into one platform.
                    </p>
                  </div>

                  <div className="hidden sm:flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10">
                    <Zap size={20} className="text-cyan-200" />
                  </div>
                </div>

                <div className="mb-6 grid grid-cols-3 gap-3">
                  <div className="rounded-2xl border border-white/8 bg-slate-900/30 px-4 py-3">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500">
                      AI
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">Enabled</p>
                  </div>
                  <div className="rounded-2xl border border-white/8 bg-slate-900/30 px-4 py-3">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500">
                      Team
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">Ready</p>
                  </div>
                  <div className="rounded-2xl border border-white/8 bg-slate-900/30 px-4 py-3">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500">
                      Access
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">Protected</p>
                  </div>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ ...shellTransition, delay: 0.12 }}
                  className="rounded-3xl border border-white/10 bg-slate-950/35 p-4 sm:p-5"
                >
                  <RegisterForm />
                </motion.div>

                <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-5 text-sm sm:flex-row">
                  <p className="text-slate-400">
                    Already have an account?
                  </p>

                  <Link
                    to="/login"
                    className="inline-flex items-center gap-2 font-medium text-cyan-300 transition hover:text-cyan-200"
                  >
                    Back to sign in
                    <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </div>
  )
}