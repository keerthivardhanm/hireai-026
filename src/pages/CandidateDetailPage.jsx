import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Mail, Phone, MapPin, Briefcase, Code2, Award, Loader, AlertCircle } from 'lucide-react'
import { candidateService } from '../api/services'
import Button from '../components/common/Button'
import CandidateForm from '../components/candidates/CandidateForm'

export default function CandidateDetailPage() {
  const { candidateId } = useParams()
  const navigate = useNavigate()
  const [candidate, setCandidate] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [updating, setUpdating] = useState(false)
  const [selectedStatus, setSelectedStatus] = useState(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    fetchCandidate()
  }, [candidateId])

  const fetchCandidate = async () => {
    try {
      setLoading(true)
      setError(null)
      const data = await candidateService.getById(candidateId)
      setCandidate(data)
      setSelectedStatus(data.status || 'Applied')
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to load candidate details')
      console.error('Error fetching candidate:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleStatusUpdate = async (newStatus) => {
    try {
      setUpdating(true)
      await candidateService.updateStatus(candidateId, newStatus)
      setCandidate({ ...candidate, status: newStatus })
      setSelectedStatus(newStatus)
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to update status')
      console.error('Error updating status:', err)
    } finally {
      setUpdating(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="flex flex-col items-center gap-3">
          <Loader size={32} className="animate-spin text-blue-600" />
          <p className="text-gray-600">Loading candidate details...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={() => navigate('/candidates')}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 font-medium"
        >
          <ArrowLeft size={18} />
          Back to Candidates
        </button>
        <div className="bg-red-50 border border-red-200 rounded-2xl p-6 flex items-center gap-3">
          <AlertCircle size={24} className="text-red-600 flex-shrink-0" />
          <div>
            <h3 className="font-semibold text-red-900">Error Loading Candidate</h3>
            <p className="text-red-700 text-sm mt-1">{error}</p>
          </div>
        </div>
      </div>
    )
  }

  if (!candidate) {
    return (
      <div className="max-w-4xl mx-auto">
        <button 
          onClick={() => navigate('/candidates')}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 font-medium"
        >
          <ArrowLeft size={18} />
          Back to Candidates
        </button>
        <div className="text-center py-12">
          <p className="text-gray-600">Candidate not found</p>
        </div>
      </div>
    )
  }

  const STATUS_COLORS = {
    Applied: 'bg-gray-100 text-gray-600',
    Shortlisted: 'bg-blue-100 text-blue-700',
    Interviewed: 'bg-violet-100 text-violet-700',
    Hired: 'bg-emerald-100 text-emerald-700',
    Rejected: 'bg-red-100 text-red-600',
  }

  const STATUSES = ['Applied', 'Shortlisted', 'Interviewed', 'Hired', 'Rejected']
  const initials = candidate.name?.split(' ').map(n => n[0]).join('') || 'C'

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <button 
        onClick={() => navigate('/candidates')}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 font-medium"
      >
        <ArrowLeft size={18} />
        Back to Candidates
      </button>

      {/* Profile Card */}
      <div className="bg-white rounded-3xl border border-gray-100 shadow-lg overflow-hidden">
        {/* Header Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-12 flex items-end gap-6">
          <div className="w-24 h-24 rounded-2xl bg-white/20 backdrop-blur flex items-center justify-center text-white text-3xl font-bold border-2 border-white/30">
            {initials}
          </div>
          <div className="flex-1 pb-1">
            <h1 className="text-3xl font-bold text-white">{candidate.name}</h1>
            <p className="text-blue-100 text-lg mt-1">{candidate.role}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-8 space-y-8">
          {/* Contact & Score Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Contact Info */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest">Contact Information</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-700">
                  <Mail size={18} className="text-blue-600 flex-shrink-0" />
                  <span>{candidate.email}</span>
                </div>
                {candidate.phone && (
                  <div className="flex items-center gap-3 text-gray-700">
                    <Phone size={18} className="text-blue-600 flex-shrink-0" />
                    <span>{candidate.phone}</span>
                  </div>
                )}
                {candidate.location && (
                  <div className="flex items-center gap-3 text-gray-700">
                    <MapPin size={18} className="text-blue-600 flex-shrink-0" />
                    <span>{candidate.location}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Score & Status */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest">Assessment</h3>
              <div className="space-y-4">
                {candidate.score && (
                  <div>
                    <p className="text-xs text-gray-500 font-semibold mb-2">SCORE</p>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all"
                          style={{ width: `${candidate.score}%` }}
                        />
                      </div>
                      <span className="text-2xl font-bold text-gray-900">{candidate.score}%</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Status Update */}
          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4">Update Status</h3>
            <div className="flex flex-wrap gap-3">
              {STATUSES.map((status) => (
                <button
                  key={status}
                  onClick={() => handleStatusUpdate(status)}
                  disabled={updating || selectedStatus === status}
                  className={`px-4 py-2 rounded-xl font-medium text-sm transition-all ${
                    selectedStatus === status
                      ? `${STATUS_COLORS[status]} ring-2 ring-offset-2 ring-${status === 'Hired' ? 'emerald' : status === 'Rejected' ? 'red' : status === 'Interviewed' ? 'violet' : status === 'Shortlisted' ? 'blue' : 'gray'}-500`
                      : `${STATUS_COLORS[status]} hover:opacity-80 cursor-pointer`
                  } ${updating ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {updating && selectedStatus === status ? (
                    <Loader size={14} className="inline mr-2 animate-spin" />
                  ) : null}
                  {status}
                </button>
              ))}
            </div>
          </div>

          {/* Experience */}
          {candidate.experience && candidate.experience.length > 0 && (
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4">Experience</h3>
              <div className="space-y-4">
                {candidate.experience.map((exp, idx) => (
                  <div key={idx} className="p-4 bg-gray-50 rounded-xl">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <p className="font-semibold text-gray-900">{exp.title}</p>
                        <p className="text-sm text-gray-600">{exp.company}</p>
                      </div>
                      <span className="text-xs text-gray-500 font-medium">{exp.duration}</span>
                    </div>
                    {exp.description && (
                      <p className="text-sm text-gray-600 mt-2">{exp.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Skills */}
          {candidate.skills && candidate.skills.length > 0 && (
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Code2 size={16} />
                Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {candidate.skills.map((skill, idx) => (
                  <span 
                    key={idx}
                    className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium border border-blue-200"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Education */}
          {candidate.education && (
            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                <Award size={16} />
                Education
              </h3>
              <p className="text-gray-700">{candidate.education}</p>
            </div>
          )}

          {/* AI Explanation */}
          {candidate.ai_explanation && (
            <div className="border-t border-gray-200 pt-6 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl p-6">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-widest mb-3">AI Analysis</h3>
              <p className="text-gray-700 leading-relaxed text-sm">{candidate.ai_explanation}</p>
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex gap-3">
        <Button 
          variant="secondary"
          size="lg"
          onClick={() => setShowForm(true)}
        >
          Edit Candidate
        </Button>
        <Button 
          variant="danger"
          size="lg"
          onClick={async () => {
            if (!confirm('Delete this candidate? This action cannot be undone.')) return
            try {
              await candidateService.delete(candidateId)
              navigate('/candidates')
            } catch (err) {
              console.error('Failed to delete candidate', err)
              alert(err.response?.data?.detail || err.message || 'Delete failed')
            }
          }}
        >
          Delete
        </Button>
        <Button 
          variant="primary"
          size="lg"
          className="flex-1"
          onClick={() => navigate('/candidates')}
        >
          Back to List
        </Button>
      </div>
      {showForm && (
        <CandidateForm
          initialData={candidate}
          onClose={() => setShowForm(false)}
          onSaved={(saved) => {
            const updated = saved?.data || saved
            setCandidate(updated)
            setShowForm(false)
          }}
        />
      )}
    </div>
  )
}
