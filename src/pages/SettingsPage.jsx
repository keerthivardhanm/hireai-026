import { useMemo, useState } from 'react'
import {
  User,
  Bell,
  Shield,
  Globe,
  Save,
  Check,
  Mail,
  Phone,
  Building2,
  Briefcase,
  Link2,
  Lock,
  ChevronRight,
  BadgeCheck,
  AlertCircle,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuthStore } from '../store/auth'

const sectionMotion = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } },
}

const defaultSocial = {
  facebook: { connected: false, accountName: '', pageUrl: '' },
  instagram: { connected: false, accountName: '', profileUrl: '' },
  linkedin: { connected: false, accountName: '', companyUrl: '' },
}

function Field({ label, icon: Icon, children, hint }) {
  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
        <Icon size={14} />
        {label}
      </label>
      {children}
      {hint ? <p className="text-xs text-slate-500">{hint}</p> : null}
    </div>
  )
}

function Input(props) {
  return (
    <input
      {...props}
      className={`h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10 ${props.className || ''}`}
    />
  )
}

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      onClick={onChange}
      className={`relative h-7 w-12 rounded-full transition-all duration-300 ${
        checked ? 'bg-blue-600 shadow-[0_8px_20px_rgba(37,99,235,0.25)]' : 'bg-slate-200'
      }`}
      aria-pressed={checked}
    >
      <span
        className={`absolute top-1 h-5 w-5 rounded-full bg-white shadow-md transition-transform duration-300 ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  )
}

function IntegrationCard({ title, subtitle, connected, fields, onToggle }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-slate-50/80 p-5">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">{title}</h4>
          <p className="mt-1 text-xs leading-5 text-slate-500">{subtitle}</p>
        </div>

        <button
          type="button"
          onClick={onToggle}
          className={`inline-flex h-10 items-center rounded-2xl px-4 text-sm font-semibold transition ${
            connected
              ? 'bg-emerald-600 text-white hover:bg-emerald-500'
              : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-slate-100'
          }`}
        >
          {connected ? 'Connected' : 'Connect'}
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">{fields}</div>
    </div>
  )
}

export default function SettingsPage() {
  const { user } = useAuthStore()

  const [saved, setSaved] = useState(false)
  const [profile, setProfile] = useState({
    name: user?.name || 'HR Manager',
    email: user?.email || 'hr@hireai.com',
    phone: '+91 98765 43210',
    department: 'Human Resources',
    roleTitle: 'Talent Operations Lead',
    company: 'HireAI Copilot',
    timezone: 'Asia/Kolkata',
    language: 'English (India)',
  })

  const [notifs, setNotifs] = useState({
    newApplication: true,
    statusChange: true,
    weeklyReport: true,
    aiInsights: false,
    securityAlerts: true,
    integrationHealth: true,
  })

  const [security, setSecurity] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  const [social, setSocial] = useState(() => {
    try {
      const raw = localStorage.getItem('settings_social')
      return raw ? JSON.parse(raw) : defaultSocial
    } catch {
      return defaultSocial
    }
  })

  const initials = useMemo(
    () =>
      profile.name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .slice(0, 2)
        .toUpperCase(),
    [profile.name]
  )

  const hasPasswordMismatch =
    security.newPassword &&
    security.confirmPassword &&
    security.newPassword !== security.confirmPassword

  const handleSave = () => {
    if (hasPasswordMismatch) return

    setSaved(true)
    setTimeout(() => setSaved(false), 2200)

    try {
      localStorage.setItem('settings_profile', JSON.stringify(profile))
      localStorage.setItem('settings_notifications', JSON.stringify(notifs))
      localStorage.setItem('settings_social', JSON.stringify(social))
    } catch {}
  }

  const updateProfile = (key, value) =>
    setProfile((prev) => ({ ...prev, [key]: value }))

  const updateNotif = (key) =>
    setNotifs((prev) => ({ ...prev, [key]: !prev[key] }))

  const updateSocial = (platform, key, value) =>
    setSocial((prev) => ({
      ...prev,
      [platform]: { ...prev[platform], [key]: value },
    }))

  const toggleSocial = (platform) =>
    setSocial((prev) => ({
      ...prev,
      [platform]: {
        ...prev[platform],
        connected: !prev[platform].connected,
      },
    }))

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      {/* header */}
      <motion.div
        {...sectionMotion}
        className="flex flex-col gap-4 rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm lg:flex-row lg:items-center lg:justify-between"
      >
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
            Settings
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-950">
            Workspace settings
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
            Manage profile information, notification behavior, social publishing
            connections, and account security from one structured dashboard.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 sm:flex sm:items-center sm:gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 text-sm font-bold text-white">
              {initials}
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">{profile.name}</p>
              <p className="text-xs text-slate-500">{profile.roleTitle}</p>
            </div>
          </div>

          <button
            onClick={handleSave}
            className={`inline-flex h-12 items-center gap-2 rounded-2xl px-5 text-sm font-semibold text-white transition ${
              saved
                ? 'bg-emerald-600'
                : 'bg-slate-900 hover:bg-slate-800'
            }`}
          >
            {saved ? <Check size={16} /> : <Save size={16} />}
            {saved ? 'Saved' : 'Save changes'}
          </button>
        </div>
      </motion.div>

      {/* top grid */}
      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        {/* profile */}
        <motion.section
          {...sectionMotion}
          transition={{ delay: 0.05, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <h2 className="flex items-center gap-2 text-base font-semibold text-slate-950">
                <User size={18} />
                Profile and workspace
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Update identity, contact details, organization info, and regional preferences.
              </p>
            </div>

            <div className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              {user?.role?.replace('_', ' ') || 'hr manager'}
            </div>
          </div>

          <div className="mb-6 flex items-center gap-4 rounded-3xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 to-indigo-700 text-xl font-bold text-white shadow-lg">
              {initials}
            </div>
            <div>
              <p className="text-base font-semibold text-slate-950">{profile.name}</p>
              <p className="text-sm text-slate-500">{profile.email}</p>
              <p className="mt-1 text-xs text-slate-400">
                Primary workspace administrator profile
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Full name" icon={User}>
              <Input
                value={profile.name}
                onChange={(e) => updateProfile('name', e.target.value)}
                placeholder="Enter full name"
              />
            </Field>

            <Field label="Email address" icon={Mail}>
              <Input
                type="email"
                value={profile.email}
                onChange={(e) => updateProfile('email', e.target.value)}
                placeholder="Enter email address"
              />
            </Field>

            <Field label="Phone number" icon={Phone}>
              <Input
                type="tel"
                value={profile.phone}
                onChange={(e) => updateProfile('phone', e.target.value)}
                placeholder="Enter phone number"
              />
            </Field>

            <Field label="Department" icon={Building2}>
              <Input
                value={profile.department}
                onChange={(e) => updateProfile('department', e.target.value)}
                placeholder="Human Resources"
              />
            </Field>

            <Field label="Role title" icon={Briefcase}>
              <Input
                value={profile.roleTitle}
                onChange={(e) => updateProfile('roleTitle', e.target.value)}
                placeholder="Talent Operations Lead"
              />
            </Field>

            <Field label="Company" icon={Building2}>
              <Input
                value={profile.company}
                onChange={(e) => updateProfile('company', e.target.value)}
                placeholder="Company name"
              />
            </Field>

            <Field label="Timezone" icon={Globe}>
              <select
                value={profile.timezone}
                onChange={(e) => updateProfile('timezone', e.target.value)}
                className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition-all focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10"
              >
                <option>Asia/Kolkata</option>
                <option>UTC</option>
                <option>Europe/London</option>
                <option>America/New_York</option>
              </select>
            </Field>

            <Field label="Language" icon={Globe}>
              <select
                value={profile.language}
                onChange={(e) => updateProfile('language', e.target.value)}
                className="h-12 w-full rounded-2xl border border-slate-200 bg-white px-4 text-sm text-slate-900 outline-none transition-all focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10"
              >
                <option>English (India)</option>
                <option>English (US)</option>
                <option>Hindi</option>
              </select>
            </Field>
          </div>
        </motion.section>

        {/* notifications */}
        <motion.section
          {...sectionMotion}
          transition={{ delay: 0.1, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="mb-6">
            <h2 className="flex items-center gap-2 text-base font-semibold text-slate-950">
              <Bell size={18} />
              Notification preferences
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Control alerts for recruiting workflow, AI updates, reporting, and security events.
            </p>
          </div>

          <div className="space-y-3">
            {[
              ['newApplication', 'New application received', 'Get notified when a candidate enters the pipeline.'],
              ['statusChange', 'Candidate status updates', 'Track stage movement and workflow changes.'],
              ['weeklyReport', 'Weekly analytics report', 'Receive a recurring hiring performance summary.'],
              ['aiInsights', 'AI Copilot insights', 'Enable proactive suggestions and recommendation alerts.'],
              ['securityAlerts', 'Security alerts', 'Receive alerts for sign-in anomalies and account changes.'],
              ['integrationHealth', 'Integration health', 'Get notified if connected channels need attention.'],
            ].map(([key, title, desc]) => (
              <div
                key={key}
                className="flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-4"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">{title}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">{desc}</p>
                </div>
                <Toggle checked={notifs[key]} onChange={() => updateNotif(key)} />
              </div>
            ))}
          </div>
        </motion.section>
      </div>

      {/* integrations */}
      <motion.section
        {...sectionMotion}
        transition={{ delay: 0.14, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 className="flex items-center gap-2 text-base font-semibold text-slate-950">
              <Link2 size={18} />
              Social and publishing integrations
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Connect official organization channels for sourcing, employer branding, and job distribution.
            </p>
          </div>

          <div className="hidden rounded-2xl bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600 sm:flex sm:items-center sm:gap-2">
            <BadgeCheck size={14} />
            OAuth-ready integrations
          </div>
        </div>

        <div className="grid gap-4 xl:grid-cols-3">
          <IntegrationCard
            title="Facebook"
            subtitle="Manage public hiring posts and company page distribution."
            connected={social.facebook.connected}
            onToggle={() => toggleSocial('facebook')}
            fields={
              <>
                <Field label="Account name" icon={User}>
                  <Input
                    value={social.facebook.accountName}
                    onChange={(e) => updateSocial('facebook', 'accountName', e.target.value)}
                    placeholder="Company page name"
                  />
                </Field>
                <Field label="Page URL" icon={Globe}>
                  <Input
                    value={social.facebook.pageUrl}
                    onChange={(e) => updateSocial('facebook', 'pageUrl', e.target.value)}
                    placeholder="https://facebook.com/company-page"
                  />
                </Field>
              </>
            }
          />

          <IntegrationCard
            title="Instagram"
            subtitle="Maintain employer brand presence and publishing metadata."
            connected={social.instagram.connected}
            onToggle={() => toggleSocial('instagram')}
            fields={
              <>
                <Field label="Account name" icon={User}>
                  <Input
                    value={social.instagram.accountName}
                    onChange={(e) => updateSocial('instagram', 'accountName', e.target.value)}
                    placeholder="Brand account name"
                  />
                </Field>
                <Field label="Profile URL" icon={Globe}>
                  <Input
                    value={social.instagram.profileUrl}
                    onChange={(e) => updateSocial('instagram', 'profileUrl', e.target.value)}
                    placeholder="https://instagram.com/company"
                  />
                </Field>
              </>
            }
          />

          <IntegrationCard
            title="LinkedIn"
            subtitle="Publish openings and connect employer identity to hiring campaigns."
            connected={social.linkedin.connected}
            onToggle={() => toggleSocial('linkedin')}
            fields={
              <>
                <Field label="Organization name" icon={Building2}>
                  <Input
                    value={social.linkedin.accountName}
                    onChange={(e) => updateSocial('linkedin', 'accountName', e.target.value)}
                    placeholder="Organization name"
                  />
                </Field>
                <Field label="Company URL" icon={Globe}>
                  <Input
                    value={social.linkedin.companyUrl}
                    onChange={(e) => updateSocial('linkedin', 'companyUrl', e.target.value)}
                    placeholder="https://linkedin.com/company/your-company"
                  />
                </Field>
              </>
            }
          />
        </div>
      </motion.section>

      {/* security */}
      <motion.section
        {...sectionMotion}
        transition={{ delay: 0.18, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm"
      >
        <div className="mb-6">
          <h2 className="flex items-center gap-2 text-base font-semibold text-slate-950">
            <Shield size={18} />
            Security and credentials
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Update password credentials and keep account access aligned with policy controls.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <Field label="Current password" icon={Lock}>
            <Input
              type="password"
              value={security.currentPassword}
              onChange={(e) => setSecurity((s) => ({ ...s, currentPassword: e.target.value }))}
              placeholder="Enter current password"
            />
          </Field>

          <Field label="New password" icon={Lock}>
            <Input
              type="password"
              value={security.newPassword}
              onChange={(e) => setSecurity((s) => ({ ...s, newPassword: e.target.value }))}
              placeholder="Enter new password"
            />
          </Field>

          <Field label="Confirm password" icon={Lock}>
            <Input
              type="password"
              value={security.confirmPassword}
              onChange={(e) => setSecurity((s) => ({ ...s, confirmPassword: e.target.value }))}
              placeholder="Confirm new password"
            />
          </Field>
        </div>

        <AnimatePresence>
          {hasPasswordMismatch && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              className="mt-4 flex items-center gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800"
            >
              <AlertCircle size={16} />
              New password and confirm password do not match.
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-5 flex flex-wrap items-center gap-3 text-xs text-slate-500">
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5">
            <BadgeCheck size={14} />
            Password policy enabled
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5">
            <Shield size={14} />
            Session protection active
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5">
            <ChevronRight size={14} />
            Recommended: enable 2FA in next step
          </div>
        </div>
      </motion.section>
    </div>
  )
}