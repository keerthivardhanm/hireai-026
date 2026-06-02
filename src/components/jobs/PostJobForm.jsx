import { useState } from 'react'
import Button from '../common/Button'
import { jobService } from '../../api/services'

export default function PostJobForm({ onClose, onSaved }) {
  const [form, setForm] = useState({
    title: '',
    department: '',
    location: '',
    type: 'Full-time',
    skills: '',
    minExp: 1,
    description: '',
    active: true,
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(null)

  const handleChange = (key) => (e) => {
    setForm(prev => ({ ...prev, [key]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError(null)
    try {
      const payload = {
        ...form,
        skills: form.skills.split(',').map(s => s.trim()).filter(Boolean),
        minExp: Number(form.minExp) || 1,
      }
      const saved = await jobService.create(payload)
      onSaved && onSaved(saved)
      onClose && onClose()
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'Failed to post job')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <form onSubmit={handleSubmit} className="relative w-full md:w-2/3 lg:w-1/2 bg-white rounded-t-xl md:rounded-xl p-6 md:p-8 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold">Post a Job</h3>
          <button type="button" onClick={onClose} className="text-gray-500">Close</button>
        </div>
        {error && <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded mb-3">{error}</div>}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input placeholder="Job Title" value={form.title} onChange={handleChange('title')} className="px-3 py-2 border rounded" />
          <input placeholder="Department" value={form.department} onChange={handleChange('department')} className="px-3 py-2 border rounded" />
          <input placeholder="Location" value={form.location} onChange={handleChange('location')} className="px-3 py-2 border rounded" />
          <select value={form.type} onChange={handleChange('type')} className="px-3 py-2 border rounded">
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Contract</option>
            <option>Internship</option>
          </select>
          <input placeholder="Skills (comma separated)" value={form.skills} onChange={handleChange('skills')} className="px-3 py-2 border rounded md:col-span-2" />
          <input placeholder="Min Experience (years)" type="number" min="0" value={form.minExp} onChange={handleChange('minExp')} className="px-3 py-2 border rounded" />
          <textarea placeholder="Description" value={form.description} onChange={handleChange('description')} className="px-3 py-2 border rounded md:col-span-2" />
        </div>
        <div className="mt-4 flex items-center gap-3">
          <Button type="submit" variant="primary" disabled={saving}>{saving ? 'Posting...' : 'Post Job'}</Button>
          <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
        </div>
      </form>
    </div>
  )
}
