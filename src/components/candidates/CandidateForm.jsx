import { useEffect, useMemo, useState, useRef } from 'react'
import { X, Sparkles, CheckCircle2, AlertTriangle, User, Mail, Phone, MapPin, Briefcase, GraduationCap, CalendarDays, IndianRupee, FileText, Link as LinkIcon } from 'lucide-react'
import Button from '../common/Button'

const ROLE_SKILLS = {
  'Frontend Developer': ['React', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'Tailwind', 'Next.js'],
  'Backend Developer': ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Redis', 'REST API'],
  'Full Stack Developer': ['React', 'Node.js', 'MongoDB', 'PostgreSQL', 'TypeScript', 'Next.js'],
  'ML Engineer': ['Python', 'TensorFlow', 'PyTorch', 'Computer Vision', 'NLP', 'YOLO', 'Pandas'],
  'Data Analyst': ['SQL', 'Excel', 'Python', 'Power BI', 'Tableau', 'Statistics'],
  'UI/UX Designer': ['Figma', 'Wireframing', 'Prototyping', 'User Research', 'Design Systems'],
  'DevOps Engineer': ['AWS', 'Docker', 'Kubernetes', 'CI/CD', 'Linux', 'Terraform'],
  'Mobile Developer': ['React Native', 'Flutter', 'Android', 'iOS', 'Firebase'],
  'Product Manager': ['Roadmapping', 'Analytics', 'Stakeholder Management', 'User Stories'],
}

const STATUS_OPTIONS = ['Applied', 'Shortlisted', 'Interviewed', 'Hired', 'Rejected']
const COMMUNICATION_OPTIONS = ['Poor', 'Average', 'Good', 'Excellent']
const EDUCATION_OPTIONS = ['High School', 'Diploma', 'B.Tech/B.E', 'M.Tech/M.E', 'MBA', 'B.Sc', 'M.Sc', 'PhD']
const NOTICE_OPTIONS = ['Immediate', '15 days', '30 days', '45 days', '60+ days']
const LABEL_BY_SCORE = score =>
  score >= 85 ? 'High Fit' : score >= 75 ? 'Strong' : score >= 65 ? 'Good Fit' : 'Average'

const defaultForm = {
  name: '',
  email: '',
  phone: '',
  role: 'Frontend Developer',
  location: '',
  status: 'Applied',
  experience: '',
  currentCompany: '',
  currentCTC: '',
  expectedCTC: '',
  noticePeriod: '30 days',
  education: 'B.Tech/B.E',
  college: '',
  graduationYear: '',
  skillsInput: '',
  certifications: '',
  projectsCount: '',
  linkedin: '',
  github: '',
  portfolio: '',
  resumeSummary: '',
  communication: 'Good',
  willingToRelocate: false,
  internshipExperience: false,
  openToRemote: true,
  appliedDate: new Date().toISOString().slice(0, 10),
  notes: '',
}

function normalizeSkills(input) {
  return input
    .split(',')
    .map(s => s.trim())
    .filter(Boolean)
}

function getExperienceScore(years) {
  const y = Number(years || 0)
  if (y >= 5) return 20
  if (y >= 3) return 17
  if (y >= 2) return 14
  if (y >= 1) return 10
  if (y > 0) return 7
  return 3
}

function getRoleMatchScore(role, skills) {
  const expected = ROLE_SKILLS[role] || []
  if (!expected.length) return 8
  const matches = expected.filter(skill =>
    skills.some(s => s.toLowerCase() === skill.toLowerCase())
  ).length
  const ratio = matches / expected.length
  if (ratio >= 0.7) return 15
  if (ratio >= 0.5) return 12
  if (ratio >= 0.3) return 9
  if (ratio > 0) return 6
  return 3
}

function getTechnicalScore(role, skills) {
  const count = skills.length
  const roleExpected = ROLE_SKILLS[role] || []
  const matched = roleExpected.filter(skill =>
    skills.some(s => s.toLowerCase() === skill.toLowerCase())
  ).length

  let base = 0
  if (count >= 8) base = 20
  else if (count >= 6) base = 17
  else if (count >= 4) base = 14
  else if (count >= 2) base = 10
  else if (count >= 1) base = 6
  else base = 0

  const roleBonus = Math.min(10, matched * 2)
  return Math.min(30, base + roleBonus)
}

function getProjectsScore(projectsCount, github, portfolio) {
  const p = Number(projectsCount || 0)
  let score = 0
  if (p >= 5) score += 6
  else if (p >= 3) score += 4
  else if (p >= 1) score += 2

  if (github) score += 2
  if (portfolio) score += 2

  return Math.min(10, score)
}

function getCommunicationScore(level) {
  if (level === 'Excellent') return 10
  if (level === 'Good') return 8
  if (level === 'Average') return 5
  return 2
}

function getEducationScore(education, certifications, internshipExperience) {
  let score = 0
  if (['PhD', 'M.Tech/M.E', 'MBA', 'M.Sc'].includes(education)) score += 3
  else if (['B.Tech/B.E', 'B.Sc'].includes(education)) score += 2
  else score += 1

  const certCount = certifications
    .split(',')
    .map(c => c.trim())
    .filter(Boolean).length

  if (certCount >= 3) score += 2
  else if (certCount >= 1) score += 1

  if (internshipExperience) score += 1

  return Math.min(5, score)
}

function getAvailabilityScore(noticePeriod, openToRemote, willingToRelocate) {
  let score = 0
  if (noticePeriod === 'Immediate') score += 3
  else if (noticePeriod === '15 days') score += 2
  else if (noticePeriod === '30 days') score += 1

  if (openToRemote) score += 1
  if (willingToRelocate) score += 1

  return Math.min(5, score)
}

function getCompletenessScore(form, skills) {
  const fields = [
    form.name,
    form.email,
    form.phone,
    form.role,
    form.location,
    form.experience,
    form.currentCompany,
    form.expectedCTC,
    form.education,
    form.resumeSummary,
    form.linkedin,
    form.notes,
  ]

  let filled = fields.filter(Boolean).length
  if (skills.length >= 3) filled += 2
  if (form.github) filled += 1
  if (form.portfolio) filled += 1

  if (filled >= 13) return 5
  if (filled >= 10) return 4
  if (filled >= 8) return 3
  if (filled >= 5) return 2
  return 1
}

function buildInsights(form, scoreParts, skills) {
  const strengths = []
  const concerns = []

  if (scoreParts.technical >= 22) strengths.push('Strong technical stack for the selected role')
  if (scoreParts.roleMatch >= 12) strengths.push('Skills align well with role requirements')
  if (scoreParts.experience >= 14) strengths.push('Solid experience level for this opening')
  if (scoreParts.projects >= 6) strengths.push('Good project depth with visible work samples')
  if (scoreParts.communication >= 8) strengths.push('Strong communication potential')
  if (form.noticePeriod === 'Immediate' || form.noticePeriod === '15 days') strengths.push('Can join quickly')

  if (skills.length < 3) concerns.push('Limited listed skills')
  if (Number(form.experience || 0) < 1) concerns.push('Low practical experience')
  if (!form.github && !form.portfolio) concerns.push('No work samples or profile links shared')
  if (!form.resumeSummary) concerns.push('Resume summary is missing')
  if (form.communication === 'Poor' || form.communication === 'Average') concerns.push('Communication may need further assessment')
  if (form.noticePeriod === '60+ days') concerns.push('Long notice period')

  let recommendation = 'Review'
  if (scoreParts.total >= 85) recommendation = 'Strongly Recommend'
  else if (scoreParts.total >= 75) recommendation = 'Recommend'
  else if (scoreParts.total >= 65) recommendation = 'Consider'
  else recommendation = 'Needs Review'

  return { strengths, concerns, recommendation }
}

function calculateCandidateScore(form) {
  const skills = normalizeSkills(form.skillsInput)

  const technical = getTechnicalScore(form.role, skills)
  const experience = getExperienceScore(form.experience)
  const roleMatch = getRoleMatchScore(form.role, skills)
  const projects = getProjectsScore(form.projectsCount, form.github, form.portfolio)
  const communication = getCommunicationScore(form.communication)
  const education = getEducationScore(form.education, form.certifications, form.internshipExperience)
  const availability = getAvailabilityScore(form.noticePeriod, form.openToRemote, form.willingToRelocate)
  const completeness = getCompletenessScore(form, skills)

  const total = technical + experience + roleMatch + projects + communication + education + availability + completeness
  const label = LABEL_BY_SCORE(total)
  const insights = buildInsights(
    form,
    { technical, experience, roleMatch, projects, communication, education, availability, completeness, total },
    skills
  )

  return {
    total,
    label,
    skills,
    breakdown: {
      technical,
      experience,
      roleMatch,
      projects,
      communication,
      education,
      availability,
      completeness,
    },
    ...insights,
  }
}

function ScoreBar({ label, value, max, color = 'bg-blue-500' }) {
  const percent = Math.max(0, Math.min(100, (value / max) * 100))
  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <span className="text-xs font-medium text-gray-600">{label}</span>
        <span className="text-xs font-semibold text-gray-900">{value}/{max}</span>
      </div>
      <div className="h-2 rounded-full bg-gray-100 overflow-hidden">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}

export default function CandidateForm({ initialData = null, onClose, onSaved }) {
  const [form, setForm] = useState(defaultForm)
  const [saving, setSaving] = useState(false)
  const formRef = useRef(null)
  const modalRootRef = useRef(null)

  useEffect(() => {
    if (initialData) {
      setForm({
        ...defaultForm,
        ...initialData,
        skillsInput: Array.isArray(initialData.skills) ? initialData.skills.join(', ') : (initialData.skillsInput || ''),
      })
    }
  }, [initialData])

  // expose form ref for header create button
  useEffect(() => {
    if (!formRef.current) return
  }, [formRef])

  const scoreData = useMemo(() => calculateCandidateScore(form), [form])

  const updateField = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    setSaving(true)

    const candidatePayload = {
      id: initialData?.id || Date.now(),
      name: form.name,
      email: form.email,
      phone: form.phone,
      role: form.role,
      location: form.location,
      status: form.status,
      experience: Number(form.experience || 0),
      currentCompany: form.currentCompany,
      currentCTC: form.currentCTC,
      expectedCTC: form.expectedCTC,
      noticePeriod: form.noticePeriod,
      education: form.education,
      college: form.college,
      graduationYear: form.graduationYear,
      certifications: form.certifications
        .split(',')
        .map(v => v.trim())
        .filter(Boolean),
      projectsCount: Number(form.projectsCount || 0),
      linkedin: form.linkedin,
      github: form.github,
      portfolio: form.portfolio,
      resumeSummary: form.resumeSummary,
      communication: form.communication,
      willingToRelocate: form.willingToRelocate,
      internshipExperience: form.internshipExperience,
      openToRemote: form.openToRemote,
      appliedDate: form.appliedDate,
      notes: form.notes,
      skills: scoreData.skills,
      score: scoreData.total,
      label: scoreData.label,
      strengths: scoreData.strengths,
      concerns: scoreData.concerns,
      recommendation: scoreData.recommendation,
      scoreBreakdown: scoreData.breakdown,
      summary: form.resumeSummary,
    }

    await new Promise(resolve => setTimeout(resolve, 500))
    onSaved?.(candidatePayload)
    setSaving(false)
    onClose?.()
  }

  const handleHeaderSubmit = () => {
    if (!formRef.current) return
    if (typeof formRef.current.requestSubmit === 'function') {
      formRef.current.requestSubmit()
    } else {
      formRef.current.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }))
    }
  }

  useEffect(() => {
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'

    // prevent wheel/touch events from bubbling to page (avoid page scroll while modal open)
    const root = modalRootRef.current
    const stop = e => {
      e.stopPropagation()
    }
    if (root) {
      root.addEventListener('wheel', stop, { passive: false, capture: true })
      root.addEventListener('touchmove', stop, { passive: false, capture: true })
    }

    return () => {
      document.documentElement.style.overflow = prev || ''
      if (root) {
        root.removeEventListener('wheel', stop, { capture: true })
        root.removeEventListener('touchmove', stop, { capture: true })
      }
    }
  }, [])

  return (
    <div ref={modalRootRef} className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[2px] flex items-end md:items-center justify-center p-4">
      <div className="w-full md:max-w-3xl bg-white shadow-2xl border border-gray-200 overflow-hidden max-h-[92vh] md:rounded-3xl rounded-t-3xl h-[92vh] md:h-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b bg-gradient-to-r from-slate-50 to-blue-50">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">Candidate panel</p>
            <h2 className="text-xl font-bold text-gray-900">
              {initialData ? 'Edit Candidate' : 'New Candidate Evaluation'}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="primary"
              onClick={handleHeaderSubmit}
              disabled={saving}
              className="hidden sm:inline-flex"
            >
              {saving ? 'Saving...' : (initialData ? 'Save' : 'Create')}
            </Button>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full hover:bg-gray-100 flex items-center justify-center text-gray-500"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-[1fr_0.65fr] h-full min-h-0">
          <div className="overflow-y-auto p-6 h-full min-h-0 overscroll-contain">
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-8 min-h-0">
              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <User size={16} className="text-blue-600" />
                  <h3 className="text-sm font-bold text-gray-900">Basic information</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="Full name" value={form.name} onChange={v => updateField('name', v)} placeholder="Enter full name" required />
                  <Input label="Email" type="email" icon={<Mail size={14} />} value={form.email} onChange={v => updateField('email', v)} placeholder="name@example.com" required />
                  <Input label="Phone" type="tel" icon={<Phone size={14} />} value={form.phone} onChange={v => updateField('phone', v)} placeholder="+91 98765 43210" required />
                  <Input label="Location" icon={<MapPin size={14} />} value={form.location} onChange={v => updateField('location', v)} placeholder="Hyderabad, India" />
                  <Select label="Role" value={form.role} onChange={v => updateField('role', v)} options={Object.keys(ROLE_SKILLS)} />
                  <Select label="Status" value={form.status} onChange={v => updateField('status', v)} options={STATUS_OPTIONS} />
                </div>
              </section>

              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <Briefcase size={16} className="text-blue-600" />
                  <h3 className="text-sm font-bold text-gray-900">Work profile</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input label="Experience (years)" type="number" value={form.experience} onChange={v => updateField('experience', v)} placeholder="2" />
                  <Input label="Current company" value={form.currentCompany} onChange={v => updateField('currentCompany', v)} placeholder="Current employer" />
                  <Input label="Current CTC" value={form.currentCTC} onChange={v => updateField('currentCTC', v)} placeholder="8 LPA" />
                  <Input label="Expected CTC" icon={<IndianRupee size={14} />} value={form.expectedCTC} onChange={v => updateField('expectedCTC', v)} placeholder="12 LPA" />
                  <Select label="Notice period" value={form.noticePeriod} onChange={v => updateField('noticePeriod', v)} options={NOTICE_OPTIONS} />
                  <Input label="Applied date" type="date" icon={<CalendarDays size={14} />} value={form.appliedDate} onChange={v => updateField('appliedDate', v)} />
                </div>
              </section>

              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <GraduationCap size={16} className="text-blue-600" />
                  <h3 className="text-sm font-bold text-gray-900">Education and skills</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Select label="Education" value={form.education} onChange={v => updateField('education', v)} options={EDUCATION_OPTIONS} />
                  <Input label="College / University" value={form.college} onChange={v => updateField('college', v)} placeholder="Institution name" />
                  <Input label="Graduation year" value={form.graduationYear} onChange={v => updateField('graduationYear', v)} placeholder="2025" />
                  <Input label="Projects completed" type="number" value={form.projectsCount} onChange={v => updateField('projectsCount', v)} placeholder="3" />
                </div>

                <Textarea
                  label="Skills"
                  value={form.skillsInput}
                  onChange={v => updateField('skillsInput', v)}
                  placeholder="React, Node.js, MongoDB, Tailwind"
                  help="Separate skills with commas."
                  rows={3}
                />

                <Textarea
                  label="Certifications"
                  value={form.certifications}
                  onChange={v => updateField('certifications', v)}
                  placeholder="AWS Cloud Practitioner, Google Data Analytics"
                  help="Separate certifications with commas."
                  rows={2}
                />
              </section>

              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <LinkIcon size={16} className="text-blue-600" />
                  <h3 className="text-sm font-bold text-gray-900">Links and narrative</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Input label="LinkedIn URL" value={form.linkedin} onChange={v => updateField('linkedin', v)} placeholder="https://linkedin.com/in/..." />
                  <Input label="GitHub URL" value={form.github} onChange={v => updateField('github', v)} placeholder="https://github.com/..." />
                  <Input label="Portfolio URL" value={form.portfolio} onChange={v => updateField('portfolio', v)} placeholder="https://portfolio.com" />
                </div>

                <Textarea
                  label="Resume summary"
                  value={form.resumeSummary}
                  onChange={v => updateField('resumeSummary', v)}
                  placeholder="Summarize the candidate's background, strengths, and project impact..."
                  rows={4}
                />

                <Textarea
                  label="Recruiter notes"
                  value={form.notes}
                  onChange={v => updateField('notes', v)}
                  placeholder="Observations, red flags, strengths, next steps..."
                  rows={3}
                />
              </section>

              <section className="space-y-4">
                <div className="flex items-center gap-2">
                  <FileText size={16} className="text-blue-600" />
                  <h3 className="text-sm font-bold text-gray-900">Assessment inputs</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Select label="Communication" value={form.communication} onChange={v => updateField('communication', v)} options={COMMUNICATION_OPTIONS} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <Checkbox
                    label="Open to remote"
                    checked={form.openToRemote}
                    onChange={v => updateField('openToRemote', v)}
                  />
                  <Checkbox
                    label="Willing to relocate"
                    checked={form.willingToRelocate}
                    onChange={v => updateField('willingToRelocate', v)}
                  />
                  <Checkbox
                    label="Has internship experience"
                    checked={form.internshipExperience}
                    onChange={v => updateField('internshipExperience', v)}
                  />
                </div>
              </section>

              <div className="sticky bottom-0 bg-white pt-2">
                <div className="flex items-center justify-end gap-3 border-t pt-4">
                  <Button type="button" variant="secondary" onClick={onClose}>
                    Cancel
                  </Button>
                  <Button id="candidate-form-submit" type="submit" variant="primary" disabled={saving}>
                    {saving ? 'Saving...' : (initialData ? 'Save Candidate' : 'Create Candidate')}
                  </Button>
                </div>
              </div>
            </form>
          </div>

          <aside className="border-l bg-slate-50/80 overflow-y-auto p-6 space-y-6 w-full h-full min-h-0 overscroll-contain">
            <div className="bg-white border rounded-2xl p-5 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-400">Estimated fit score</p>
                  <div className="mt-2 flex items-end gap-3">
                    <span className="text-4xl font-black text-gray-900">{scoreData.total}</span>
                    <span className="text-sm text-gray-500 mb-1">/100</span>
                  </div>
                </div>
                <div className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold bg-blue-100 text-blue-700">
                  <Sparkles size={13} />
                  {scoreData.label}
                </div>
              </div>

              <div className="mt-4 h-3 rounded-full bg-gray-100 overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    scoreData.total >= 85 ? 'bg-emerald-500' :
                    scoreData.total >= 75 ? 'bg-blue-500' :
                    scoreData.total >= 65 ? 'bg-amber-500' : 'bg-gray-400'
                  }`}
                  style={{ width: `${scoreData.total}%` }}
                />
              </div>

              <div className="mt-4 text-sm text-gray-600">
                Recommendation: <span className="font-semibold text-gray-900">{scoreData.recommendation}</span>
              </div>
            </div>

            <div className="bg-white border rounded-2xl p-5 shadow-sm space-y-4">
              <h4 className="text-sm font-bold text-gray-900">Score breakdown</h4>
              <ScoreBar label="Technical fit" value={scoreData.breakdown.technical} max={30} color="bg-emerald-500" />
              <ScoreBar label="Experience" value={scoreData.breakdown.experience} max={20} color="bg-blue-500" />
              <ScoreBar label="Role match" value={scoreData.breakdown.roleMatch} max={15} color="bg-violet-500" />
              <ScoreBar label="Projects" value={scoreData.breakdown.projects} max={10} color="bg-cyan-500" />
              <ScoreBar label="Communication" value={scoreData.breakdown.communication} max={10} color="bg-indigo-500" />
              <ScoreBar label="Education" value={scoreData.breakdown.education} max={5} color="bg-amber-500" />
              <ScoreBar label="Availability" value={scoreData.breakdown.availability} max={5} color="bg-pink-500" />
              <ScoreBar label="Completeness" value={scoreData.breakdown.completeness} max={5} color="bg-slate-500" />
            </div>

            <div className="bg-white border rounded-2xl p-5 shadow-sm">
              <h4 className="text-sm font-bold text-gray-900 mb-3">Role-matched skills</h4>
              <div className="flex flex-wrap gap-2">
                {(ROLE_SKILLS[form.role] || []).map(skill => {
                  const selected = scoreData.skills.some(s => s.toLowerCase() === skill.toLowerCase())
                  return (
                    <span
                      key={skill}
                      className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                        selected ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'
                      }`}
                    >
                      {skill}
                    </span>
                  )
                })}
              </div>
            </div>

            <div className="bg-white border rounded-2xl p-5 shadow-sm">
              <h4 className="text-sm font-bold text-gray-900 mb-3">Strengths</h4>
              <div className="space-y-2">
                {scoreData.strengths.length ? scoreData.strengths.map(item => (
                  <div key={item} className="flex items-start gap-2 text-sm text-gray-700">
                    <CheckCircle2 size={16} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                )) : (
                  <p className="text-sm text-gray-500">Add more candidate details to generate stronger evaluation signals.</p>
                )}
              </div>
            </div>

            <div className="bg-white border rounded-2xl p-5 shadow-sm">
              <h4 className="text-sm font-bold text-gray-900 mb-3">Concerns</h4>
              <div className="space-y-2">
                {scoreData.concerns.length ? scoreData.concerns.map(item => (
                  <div key={item} className="flex items-start gap-2 text-sm text-gray-700">
                    <AlertTriangle size={16} className="text-amber-600 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </div>
                )) : (
                  <p className="text-sm text-gray-500">No immediate concerns detected from current inputs.</p>
                )}
              </div>
            </div>

            <div className="bg-white border rounded-2xl p-5 shadow-sm">
              <h4 className="text-sm font-bold text-gray-900 mb-3">Preview payload</h4>
              <div className="space-y-2 text-sm text-gray-600">
                <p><span className="font-medium text-gray-900">Candidate:</span> {form.name || '—'}</p>
                <p><span className="font-medium text-gray-900">Role:</span> {form.role || '—'}</p>
                <p><span className="font-medium text-gray-900">Experience:</span> {form.experience || 0} years</p>
                <p><span className="font-medium text-gray-900">Skills:</span> {scoreData.skills.join(', ') || '—'}</p>
                <p><span className="font-medium text-gray-900">Expected CTC:</span> {form.expectedCTC || '—'}</p>
                <p><span className="font-medium text-gray-900">Notice:</span> {form.noticePeriod || '—'}</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

function Input({ label, value, onChange, help, icon = null, ...props }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-gray-700 mb-1.5">{label}</span>
      <div className="relative">
        {icon ? (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">{icon}</span>
        ) : null}
        <input
          {...props}
          value={value}
          onChange={e => onChange(e.target.value)}
          className={`w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-400 ${icon ? 'pl-9' : ''}`}
        />
      </div>
      {help ? <span className="mt-1 block text-xs text-gray-400">{help}</span> : null}
    </label>
  )
}

function Textarea({ label, value, onChange, rows = 4, help }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-gray-700 mb-1.5">{label}</span>
      <textarea
        rows={rows}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-400 resize-none"
      />
      {help ? <span className="mt-1 block text-xs text-gray-400">{help}</span> : null}
    </label>
  )
}

function Select({ label, value, onChange, options }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-gray-700 mb-1.5">{label}</span>
      <select
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-900 outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-400"
      >
        {options.map(option => (
          <option key={option} value={option}>{option}</option>
        ))}
      </select>
    </label>
  )
}

function Checkbox({ label, checked, onChange }) {
  return (
    <label className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={e => onChange(e.target.checked)}
        className="w-4 h-4 rounded border-gray-300 text-blue-600"
      />
      <span className="text-sm text-gray-700">{label}</span>
    </label>
  )
}