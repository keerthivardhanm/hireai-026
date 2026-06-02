import React, { useEffect } from 'react'
import {
  X,
  Star,
  Mail,
  Phone,
  Building2,
  MapPin,
  Briefcase,
  GraduationCap,
  CalendarDays,
  IndianRupee,
  Clock3,
} from 'lucide-react'
import Button from '../common/Button'

export default function CandidateDrawer({ candidate, onClose }) {
  if (!candidate) return null

  const skills = candidate.skills || []
  const score = candidate.score || 0

  const scoreColor =
    score >= 85
      ? 'text-emerald-600'
      : score >= 75
      ? 'text-blue-600'
      : score >= 60
      ? 'text-amber-600'
      : 'text-gray-700'

  useEffect(() => {
    // Prevent background scrolling while drawer is open (use html overflow to avoid layout jumps)
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'

    // stop wheel/touchmove bubbling from drawer to page
    const root = document.getElementById('candidate-drawer-root')
    const stop = e => e.stopPropagation()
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
    <div id="candidate-drawer-root" className="fixed inset-0 z-50 bg-black/30 flex justify-end">
      <div className="w-full max-w-3xl h-full max-h-screen bg-white shadow-2xl flex flex-col">
        {/* Header */}
        <div className="sticky top-0 z-30 shrink-0 border-b px-6 py-4 flex items-start justify-between bg-white">
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              {candidate.name || 'Unnamed Candidate'}
            </h2>
            <p className="text-sm text-gray-500">
              {candidate.role || 'Role not specified'} • {candidate.location || 'Location not specified'}
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700"
            aria-label="Close drawer"
          >
            <X size={18} />
          </button>
        </div>

        {/* Sticky summary */}
        <div className="sticky top-[72px] z-20 shrink-0 border-b bg-gray-50 px-6 py-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white border p-3">
              <p className="text-xs text-gray-400">Match Score</p>
              <div className="flex items-center gap-2 mt-1">
                <Star size={16} className="text-amber-500 fill-amber-400" />
                <p className={`text-lg font-bold ${scoreColor}`}>{score}%</p>
              </div>
            </div>

            <div className="rounded-xl bg-white border p-3">
              <p className="text-xs text-gray-400">Status</p>
              <p className="text-sm font-semibold text-gray-800 mt-1">
                {candidate.status || 'Applied'}
              </p>
            </div>

            <div className="rounded-xl bg-white border p-3">
              <p className="text-xs text-gray-400">Notice Period</p>
              <p className="text-sm font-semibold text-gray-800 mt-1">
                {candidate.noticePeriod || 'Not specified'}
              </p>
            </div>

            <div className="rounded-xl bg-white border p-3">
              <p className="text-xs text-gray-400">Expected CTC</p>
              <p className="text-sm font-semibold text-gray-800 mt-1">
                {candidate.expectedCTC || 'Not specified'}
              </p>
            </div>
          </div>

          <div className="flex gap-2 mt-4 flex-wrap">
            <Button size="sm" variant="primary">
              Shortlist
            </Button>
            <Button size="sm" variant="secondary">
              Schedule Interview
            </Button>
            <Button size="sm" variant="secondary">
              Download Resume
            </Button>
          </div>
        </div>

        {/* Scrollable details */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          <section>
            <h3 className="text-sm font-semibold text-gray-900 mb-2">Profile Summary</h3>
            <p className="text-sm text-gray-600">
              {candidate.summary || 'No summary available for this candidate.'}
            </p>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Contact</h3>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Mail size={15} className="text-gray-400" />
                <span>{candidate.email || 'Not available'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={15} className="text-gray-400" />
                <span>{candidate.phone || 'Not available'}</span>
              </div>
              <div className="flex items-center gap-2">
                <Building2 size={15} className="text-gray-400" />
                <span>{candidate.currentCompany || 'Not available'}</span>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-gray-900 mb-2">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {skills.length > 0 ? (
                skills.map((skill) => (
                  <span
                    key={skill}
                    className="bg-gray-100 text-gray-700 text-xs px-2.5 py-1 rounded-md"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <p className="text-sm text-gray-500">No skills listed</p>
              )}
            </div>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-gray-900 mb-2">Background</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl border p-3">
                <div className="flex items-center gap-2 text-gray-400 mb-1">
                  <Briefcase size={14} />
                  <p className="text-xs">Experience</p>
                </div>
                <p className="font-medium text-gray-800">
                  {candidate.experience ?? 'Not specified'} years
                </p>
              </div>

              <div className="rounded-xl border p-3">
                <div className="flex items-center gap-2 text-gray-400 mb-1">
                  <GraduationCap size={14} />
                  <p className="text-xs">Education</p>
                </div>
                <p className="font-medium text-gray-800">
                  {candidate.education || 'Not specified'}
                </p>
              </div>

              <div className="rounded-xl border p-3">
                <div className="flex items-center gap-2 text-gray-400 mb-1">
                  <CalendarDays size={14} />
                  <p className="text-xs">Applied Date</p>
                </div>
                <p className="font-medium text-gray-800">
                  {candidate.appliedDate || 'Not specified'}
                </p>
              </div>

              <div className="rounded-xl border p-3">
                <div className="flex items-center gap-2 text-gray-400 mb-1">
                  <Star size={14} />
                  <p className="text-xs">Fit Label</p>
                </div>
                <p className="font-medium text-gray-800">
                  {candidate.label || 'Not specified'}
                </p>
              </div>

              <div className="rounded-xl border p-3">
                <div className="flex items-center gap-2 text-gray-400 mb-1">
                  <MapPin size={14} />
                  <p className="text-xs">Location</p>
                </div>
                <p className="font-medium text-gray-800">
                  {candidate.location || 'Not specified'}
                </p>
              </div>

              <div className="rounded-xl border p-3">
                <div className="flex items-center gap-2 text-gray-400 mb-1">
                  <Clock3 size={14} />
                  <p className="text-xs">Notice Period</p>
                </div>
                <p className="font-medium text-gray-800">
                  {candidate.noticePeriod || 'Not specified'}
                </p>
              </div>

              <div className="rounded-xl border p-3 sm:col-span-2">
                <div className="flex items-center gap-2 text-gray-400 mb-1">
                  <IndianRupee size={14} />
                  <p className="text-xs">Expected CTC</p>
                </div>
                <p className="font-medium text-gray-800">
                  {candidate.expectedCTC || 'Not specified'}
                </p>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-gray-900 mb-2">Recruiter Notes</h3>
            <div className="rounded-xl bg-amber-50 border border-amber-100 p-4 text-sm text-gray-700">
              {candidate.notes || 'No recruiter notes added yet.'}
            </div>
          </section>

          {/* Advanced information sections */}
          <section>
            <h3 className="text-sm font-semibold text-gray-900 mb-2">Projects / Work Samples</h3>
            <div className="space-y-3 text-sm text-gray-700">
              {(candidate.projects || []).length > 0 ? (
                (candidate.projects || []).map((p, idx) => (
                  <div key={idx} className="border rounded-xl p-3 bg-white">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="font-medium text-gray-900">{p.title || `Project ${idx + 1}`}</p>
                        <p className="text-xs text-gray-500 mt-1">{p.summary || p.description || ''}</p>
                      </div>
                      {p.link && (
                        <a href={p.link} target="_blank" rel="noreferrer" className="text-xs text-blue-600">View</a>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500">No projects or work samples attached.</p>
              )}
            </div>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-gray-900 mb-2">Interview History</h3>
            <div className="space-y-2 text-sm text-gray-700">
              {(candidate.interviews || []).length > 0 ? (
                (candidate.interviews || []).map((iv, i) => (
                  <div key={i} className="flex items-start justify-between border rounded-xl p-3 bg-white">
                    <div>
                      <p className="font-medium text-gray-900">{iv.round || iv.stage || `Round ${i + 1}`}</p>
                      <p className="text-xs text-gray-500">{iv.date || iv.scheduled_at || ''}</p>
                      <p className="text-xs text-gray-600 mt-1">{iv.notes || iv.result || ''}</p>
                    </div>
                    <div className="text-xs text-gray-500">{iv.status || iv.result || ''}</div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500">No interviews recorded.</p>
              )}
            </div>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-gray-900 mb-2">Activity Feed</h3>
            <div className="space-y-2 text-sm text-gray-700">
              {(candidate.activities || []).length > 0 ? (
                (candidate.activities || []).map((a, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="text-xs text-gray-400">{a.ts || a.date || ''}</div>
                    <div className="flex-1 bg-white border rounded-xl p-3">{a.text || a.note}</div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500">No activity yet.</p>
              )}
            </div>
          </section>

          <section>
            <h3 className="text-sm font-semibold text-gray-900 mb-2">Attachments</h3>
            <div className="space-y-2 text-sm text-gray-700">
              {(candidate.attachments || []).length > 0 ? (
                (candidate.attachments || []).map((f, i) => (
                  <div key={i} className="flex items-center justify-between border rounded-xl p-3 bg-white">
                    <div className="truncate">{f.name || f.filename || `file-${i + 1}`}</div>
                    {f.url ? (
                      <a href={f.url} target="_blank" rel="noreferrer" className="text-xs text-blue-600">Download</a>
                    ) : (
                      <span className="text-xs text-gray-400">—</span>
                    )}
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500">No attachments uploaded.</p>
              )}
            </div>
          </section>

          <div className="h-8" />

          <section>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Projects & Work Samples</h3>
            {(candidate.projects && candidate.projects.length > 0) ? (
              <div className="space-y-3">
                {candidate.projects.map((p, idx) => (
                  <div key={idx} className="border rounded-xl p-3 bg-white">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{p.title}</p>
                        <p className="text-xs text-gray-500">{p.role || ''} • {p.duration || ''}</p>
                      </div>
                      {p.link && (
                        <a href={p.link} target="_blank" rel="noreferrer" className="text-sm text-blue-600">View</a>
                      )}
                    </div>
                    {p.summary && <p className="mt-2 text-sm text-gray-700">{p.summary}</p>}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">No projects listed.</p>
            )}
          </section>

          <section>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Interview History</h3>
            {(candidate.interviews && candidate.interviews.length > 0) ? (
              <div className="space-y-3">
                {candidate.interviews.map((it, idx) => (
                  <div key={idx} className="border rounded-xl p-3 bg-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{it.stage || 'Interview'}</p>
                        <p className="text-xs text-gray-500">{it.date || ''} • {it.interviewer || ''}</p>
                      </div>
                      <span className="text-xs text-gray-600">{it.result || 'Pending'}</span>
                    </div>
                    {it.notes && <p className="mt-2 text-sm text-gray-700">{it.notes}</p>}
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">No interviews recorded.</p>
            )}
          </section>

          <section>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Activity Timeline</h3>
            {(candidate.activities && candidate.activities.length > 0) ? (
              <ol className="space-y-3">
                {candidate.activities.map((a, idx) => (
                  <li key={idx} className="flex gap-3">
                    <div className="w-2.5 h-2.5 rounded-full bg-gray-300 mt-2" />
                    <div>
                      <p className="text-sm text-gray-700">{a.text}</p>
                      <p className="text-xs text-gray-400 mt-1">{a.ts || ''}</p>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="text-sm text-gray-500">No recent activity.</p>
            )}
          </section>

          <section>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Attachments</h3>
            {(candidate.attachments && candidate.attachments.length > 0) ? (
              <div className="flex flex-col gap-2">
                {candidate.attachments.map((att, idx) => (
                  <a key={idx} href={att.url} target="_blank" rel="noreferrer" className="text-sm text-blue-600">{att.name || `Attachment ${idx+1}`}</a>
                ))}
              </div>
            ) : (
              <p className="text-sm text-gray-500">No attachments available.</p>
            )}
          </section>

          <section>
            <h3 className="text-sm font-semibold text-gray-900 mb-3">Links & Profiles</h3>
            <div className="flex flex-wrap gap-3">
              {candidate.linkedin && (<a href={candidate.linkedin} target="_blank" rel="noreferrer" className="text-sm text-blue-600">LinkedIn</a>)}
              {candidate.github && (<a href={candidate.github} target="_blank" rel="noreferrer" className="text-sm text-blue-600">GitHub</a>)}
              {candidate.portfolio && (<a href={candidate.portfolio} target="_blank" rel="noreferrer" className="text-sm text-blue-600">Portfolio</a>)}
            </div>
            {(!candidate.linkedin && !candidate.github && !candidate.portfolio) && <p className="text-sm text-gray-500 mt-2">No profile links.</p>}
          </section>
        </div>
      </div>
    </div>
  )
}