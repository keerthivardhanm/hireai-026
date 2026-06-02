import api from './client'

let _candidateAbortController = null
let _jobAbortController = null

// ==================== AUTH ====================
export const authService = {
  login: async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password })
    return data
  },

  register: async (email, password, name, role) => {
    const payload = { name, email, password }
    if (role) payload.role = role
    const { data } = await api.post('/auth/register', payload)
    return data
  },

  getCurrentUser: async () => {
    const { data } = await api.get('/auth/me')
    return data
  },
}

// ==================== CANDIDATES ====================
export const candidateService = {
  // Normalize backend candidate object to frontend shape
  _normalize: (c) => {
    if (!c) return null
    const id = c.id || c.candidate_id || c.candidateId || c._id
    // skills may be stored as JSON string or comma-separated
    let skills = []
    if (Array.isArray(c.skills)) skills = c.skills
    else if (typeof c.skills === 'string') {
      try { skills = JSON.parse(c.skills) } catch (e) { skills = c.skills.split(',').map(s => s.trim()).filter(Boolean) }
    }
    return {
      id,
      candidate_id: c.candidate_id,
      name: c.name,
      email: c.email,
      role: c.role || c.job_role || '',
      job: c.job || c.job_id || '',
      skills,
      score: c.score || c.ai_score || 0,
      status: c.status || c.stage || 'Applied',
      experience_years: c.experience_years || c.experience || null,
      education: c.education || c.degree || '',
      projects: c.projects || '',
      raw: c,
    }
  },

  getAll: async (filters = {}) => {
    try {
      // cancel previous request if still running
      if (_candidateAbortController) _candidateAbortController.abort()
      _candidateAbortController = new AbortController()
      const { data } = await api.get('/candidates', { params: filters, signal: _candidateAbortController.signal })
      const arr = Array.isArray(data) ? data : data?.data || data?.candidates || []
      return arr.map((c) => candidateService._normalize(c))
    } catch (err) {
      // Retry once for transient 5xx errors
      if (err.response?.status >= 500) {
        await new Promise(r => setTimeout(r, 500))
        if (_candidateAbortController) _candidateAbortController.abort()
        _candidateAbortController = new AbortController()
        const { data } = await api.get('/candidates', { params: filters, signal: _candidateAbortController.signal })
        const arr = Array.isArray(data) ? data : data?.data || data?.candidates || []
        return arr.map((c) => candidateService._normalize(c))
      }
      throw err
    }
  },

  getById: async (candidateId) => {
    const { data } = await api.get(`/candidates/${candidateId}`)
    const c = data?.data || data || null
    return candidateService._normalize(c)
  },

  create: async (candidateData) => {
    // Map frontend candidateData to backend expected schema
    const payload = {
      name: candidateData.name,
      email: candidateData.email,
      skills: Array.isArray(candidateData.skills) ? JSON.stringify(candidateData.skills) : (candidateData.skills || ''),
      experience_years: candidateData.experience_years || candidateData.experience || undefined,
      education: candidateData.education || undefined,
      projects: candidateData.projects || '',
      // keep other optional fields
      phone: candidateData.phone,
      role: candidateData.role,
      status: candidateData.status,
      score: candidateData.score,
    }
    try {
      const { data } = await api.post('/candidates', payload)
      const created = data?.data || data
      return candidateService._normalize(created)
    } catch (err) {
      if (err.response?.status >= 500) {
        await new Promise(r => setTimeout(r, 500))
        const { data } = await api.post('/candidates', payload)
        const created = data?.data || data
        return candidateService._normalize(created)
      }
      throw err
    }
  },

  update: async (candidateId, candidateData) => {
    const payload = {
      name: candidateData.name,
      email: candidateData.email,
      skills: Array.isArray(candidateData.skills) ? JSON.stringify(candidateData.skills) : (candidateData.skills || ''),
      experience_years: candidateData.experience_years || candidateData.experience || undefined,
      education: candidateData.education || undefined,
      projects: candidateData.projects || '',
      phone: candidateData.phone,
      role: candidateData.role,
      status: candidateData.status,
      score: candidateData.score,
    }
    try {
      const { data } = await api.patch(`/candidates/${candidateId}`, payload)
      const updated = data?.data || data
      return candidateService._normalize(updated)
    } catch (err) {
      if (err.response?.status >= 500) {
        await new Promise(r => setTimeout(r, 500))
        const { data } = await api.patch(`/candidates/${candidateId}`, payload)
        const updated = data?.data || data
        return candidateService._normalize(updated)
      }
      throw err
    }
  },

  delete: async (candidateId) => {
    try {
      const { data } = await api.delete(`/candidates/${candidateId}`)
      return data
    } catch (err) {
      // Some backends disallow DELETE; fallback to soft-delete by updating status
      if (err.response?.status === 405 || err.response?.status === 403) {
        try {
          const { data } = await api.patch(`/candidates/${candidateId}`, { status: 'Deleted' })
          return data
        } catch (e) {
          throw e
        }
      }
      throw err
    }
  },

  updateStatus: async (candidateId, status) => {
    const { data } = await api.patch(`/candidates/${candidateId}`, { status })
    return data
  },
}

// ==================== JOBS ====================
export const jobService = {
  getAll: async (filters = {}) => {
    try {
      if (_jobAbortController) _jobAbortController.abort()
      _jobAbortController = new AbortController()
      const { data } = await api.get('/jobs', { params: filters, signal: _jobAbortController.signal })
      // Normalize jobs to always return an array of job objects
      const arr = Array.isArray(data) ? data : data?.data || data?.jobs || []
      return arr.map((j) => jobService._normalize(j))
    } catch (err) {
      if (err.response?.status >= 500) {
        await new Promise(r => setTimeout(r, 500))
        if (_jobAbortController) _jobAbortController.abort()
        _jobAbortController = new AbortController()
        const { data } = await api.get('/jobs', { params: filters, signal: _jobAbortController.signal })
        const arr = Array.isArray(data) ? data : data?.data || data?.jobs || []
        return arr.map((j) => jobService._normalize(j))
      }
      throw err
    }
  },

  // Normalize backend job object to frontend shape
  _normalize: (j) => {
    if (!j) return null
    const id = j.id || j.job_id || j.jobId || j._id
    let skills = []
    if (Array.isArray(j.skills)) skills = j.skills
    else if (typeof j.skills === 'string') {
      try { skills = JSON.parse(j.skills) } catch (e) { skills = j.skills.split(',').map(s => s.trim()).filter(Boolean) }
    }
    return {
      id,
      job_id: j.job_id,
      title: j.title,
      department: j.department,
      location: j.location,
      type: j.type || 'Full-time',
      skills,
      minExp: j.minExp || j.min_exp || j.min_experience || 1,
      description: j.description || '',
      active: j.active !== undefined ? j.active : true,
      posted: j.posted || j.created_at || j.createdAt || '',
      applicants: j.applicants || j.num_applicants || 0,
      raw: j,
    }
  },

  getById: async (jobId) => {
    const { data } = await api.get(`/jobs/${jobId}`)
    return data
  },

  create: async (jobData) => {
    const { data } = await api.post('/jobs', jobData)
    return data
  },

  update: async (jobId, jobData) => {
    const { data } = await api.patch(`/jobs/${jobId}`, jobData)
    return data
  },
}

// ==================== APPLICATIONS ====================
export const applicationService = {
  getAll: async (filters = {}) => {
    const { data } = await api.get('/applications', { params: filters })
    return data
  },

  getById: async (applicationId) => {
    const { data } = await api.get(`/applications/${applicationId}`)
    return data
  },

  create: async (applicationData) => {
    const { data } = await api.post('/applications', applicationData)
    return data
  },

  updateStatus: async (applicationId, status) => {
    const { data } = await api.patch(`/applications/${applicationId}`, { status })
    return data
  },

  // Some backends expose a dedicated status endpoint
  updateStatusToEndpoint: async (applicationId, status) => {
    const { data } = await api.patch(`/applications/${applicationId}/status`, { status })
    return data
  },

  getByJobId: async (jobId) => {
    const { data } = await api.get('/applications', { params: { job_id: jobId } })
    return data
  },

  getByStatus: async (status) => {
    const { data } = await api.get('/applications', { params: { status } })
    return data
  },
}
