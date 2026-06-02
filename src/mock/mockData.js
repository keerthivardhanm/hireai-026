// Rich mock data for ATS dashboard development and UI fallbacks

const now = new Date()
const daysAgo = (d) => new Date(now.getTime() - d * 24 * 60 * 60 * 1000).toISOString()
const daysFromNow = (d) => new Date(now.getTime() + d * 24 * 60 * 60 * 1000).toISOString()

const recruiters = [
  { id: 'r_1', name: 'Maya Singh', email: 'maya@hireai.com', role: 'Lead Recruiter' },
  { id: 'r_2', name: 'Arjun Mehta', email: 'arjun@hireai.com', role: 'Talent Partner' },
  { id: 'r_3', name: 'Sophia Reed', email: 'sophia@hireai.com', role: 'HR Manager' },
  { id: 'r_4', name: 'Daniel Kim', email: 'daniel@hireai.com', role: 'Technical Recruiter' },
]

export const mockJobs = [
  {
    id: 'j_1',
    title: 'Software Engineer',
    department: 'Engineering',
    location: 'Bengaluru, India',
    type: 'Full-time',
    work_mode: 'Hybrid',
    openings: 3,
    salary_min: 1200000,
    salary_max: 2200000,
    status: 'Open',
  },
  {
    id: 'j_2',
    title: 'Product Designer',
    department: 'Design',
    location: 'Remote',
    type: 'Full-time',
    work_mode: 'Remote',
    openings: 1,
    salary_min: 1000000,
    salary_max: 1800000,
    status: 'Open',
  },
  {
    id: 'j_3',
    title: 'Data Scientist',
    department: 'Product',
    location: 'Hyderabad, India',
    type: 'Full-time',
    work_mode: 'Hybrid',
    openings: 2,
    salary_min: 1400000,
    salary_max: 2400000,
    status: 'Open',
  },
  {
    id: 'j_4',
    title: 'Sales Manager',
    department: 'Sales',
    location: 'Mumbai, India',
    type: 'Full-time',
    work_mode: 'On-site',
    openings: 2,
    salary_min: 900000,
    salary_max: 1600000,
    status: 'Open',
  },
  {
    id: 'j_5',
    title: 'HR Operations Specialist',
    department: 'HR',
    location: 'Chennai, India',
    type: 'Full-time',
    work_mode: 'Hybrid',
    openings: 1,
    salary_min: 700000,
    salary_max: 1200000,
    status: 'Open',
  },
]

const baseCandidates = [
  {
    name: 'Alice Johnson',
    role: 'Software Engineer',
    department: 'Engineering',
    skills: ['React', 'Node.js', 'TypeScript', 'PostgreSQL'],
    score: 92,
    status: 'Hired',
    source: 'LinkedIn',
    experience_years: 5,
    location: 'Bengaluru, India',
    notice_period_days: 30,
    salary_expectation: 2100000,
    current_company: 'CodeCraft Labs',
    education: 'B.Tech Computer Science',
    recruiter_id: 'r_4',
  },
  {
    name: 'Bob Martinez',
    role: 'Product Designer',
    department: 'Design',
    skills: ['Figma', 'Design Systems', 'UX Research', 'Prototyping'],
    score: 78,
    status: 'Interviewed',
    source: 'Dribbble',
    experience_years: 4,
    location: 'Remote',
    notice_period_days: 15,
    salary_expectation: 1500000,
    current_company: 'PixelFoundry',
    education: 'B.Des Interaction Design',
    recruiter_id: 'r_1',
  },
  {
    name: 'Carla Gomez',
    role: 'Data Scientist',
    department: 'Product',
    skills: ['Python', 'Pandas', 'ML', 'SQL', 'XGBoost'],
    score: 85,
    status: 'Shortlisted',
    source: 'Referral',
    experience_years: 6,
    location: 'Hyderabad, India',
    notice_period_days: 45,
    salary_expectation: 2300000,
    current_company: 'InsightForge',
    education: 'M.Tech Data Science',
    recruiter_id: 'r_2',
  },
  {
    name: 'Daniel Lee',
    role: 'Sales Manager',
    department: 'Sales',
    skills: ['CRM', 'Negotiation', 'Forecasting', 'Team Leadership'],
    score: 64,
    status: 'Applied',
    source: 'Company Website',
    experience_years: 7,
    location: 'Mumbai, India',
    notice_period_days: 60,
    salary_expectation: 1400000,
    current_company: 'GrowthLane',
    education: 'MBA Marketing',
    recruiter_id: 'r_3',
  },
  {
    name: 'Esha Patel',
    role: 'Backend Engineer',
    department: 'Engineering',
    skills: ['Go', 'Docker', 'Microservices', 'Redis'],
    score: 88,
    status: 'Interviewed',
    source: 'LinkedIn',
    experience_years: 5,
    location: 'Pune, India',
    notice_period_days: 30,
    salary_expectation: 2000000,
    current_company: 'ScaleGrid',
    education: 'B.Tech Information Technology',
    recruiter_id: 'r_4',
  },
  {
    name: 'Farhan Ali',
    role: 'Mobile Engineer',
    department: 'Engineering',
    skills: ['React Native', 'Expo', 'Firebase', 'JavaScript'],
    score: 73,
    status: 'Applied',
    source: 'Naukri',
    experience_years: 3,
    location: 'Delhi, India',
    notice_period_days: 20,
    salary_expectation: 1300000,
    current_company: 'AppNova',
    education: 'BCA',
    recruiter_id: 'r_1',
  },
  {
    name: 'Gina Rossi',
    role: 'UX Researcher',
    department: 'Design',
    skills: ['User Research', 'Journey Mapping', 'Surveys', 'Usability Testing'],
    score: 81,
    status: 'Shortlisted',
    source: 'Referral',
    experience_years: 4,
    location: 'Remote',
    notice_period_days: 30,
    salary_expectation: 1450000,
    current_company: 'HumanLayer',
    education: 'M.A. Human Factors',
    recruiter_id: 'r_2',
  },
  {
    name: 'Hiro Tanaka',
    role: 'Data Engineer',
    department: 'Engineering',
    skills: ['Spark', 'SQL', 'Airflow', 'ETL'],
    score: 69,
    status: 'Applied',
    source: 'Indeed',
    experience_years: 5,
    location: 'Hyderabad, India',
    notice_period_days: 90,
    salary_expectation: 1900000,
    current_company: 'DataSpring',
    education: 'B.E. Computer Engineering',
    recruiter_id: 'r_4',
  },
  {
    name: 'Ivy Chen',
    role: 'Product Manager',
    department: 'Product',
    skills: ['Roadmapping', 'Analytics', 'Stakeholder Management'],
    score: 90,
    status: 'Hired',
    source: 'Referral',
    experience_years: 8,
    location: 'Bengaluru, India',
    notice_period_days: 30,
    salary_expectation: 2600000,
    current_company: 'Northstar Tech',
    education: 'MBA Product Management',
    recruiter_id: 'r_3',
    summary: 'Experienced product manager with strong GTM and analytics background.',
    phone: '+91 98123 45678',
    noticePeriod: '30 days',
    expectedCTC: '26 LPA',
    label: 'High Fit',
    notes: 'Auto-generated demo note for Ivy Chen.',
  },
  {
    name: 'Jon Snow',
    role: 'DevOps Engineer',
    department: 'Engineering',
    skills: ['Kubernetes', 'AWS', 'Terraform', 'CI/CD'],
    score: 76,
    status: 'Interviewed',
    source: 'LinkedIn',
    experience_years: 6,
    location: 'Chennai, India',
    notice_period_days: 45,
    salary_expectation: 1950000,
    current_company: 'CloudForge',
    education: 'B.Tech Computer Science',
    recruiter_id: 'r_2',
  },
]

const rolePool = [
  'Software Engineer',
  'Frontend Engineer',
  'Backend Engineer',
  'Data Scientist',
  'Data Analyst',
  'DevOps Engineer',
  'Product Designer',
  'UX Researcher',
  'Product Manager',
  'Sales Executive',
  'HR Specialist',
  'Talent Sourcer',
]

const deptPool = ['Engineering', 'Design', 'Product', 'Sales', 'HR']
const sourcePool = ['LinkedIn', 'Referral', 'Company Website', 'Naukri', 'Indeed', 'Instahyre']
const statusPool = ['Applied', 'Shortlisted', 'Interviewed', 'Offer', 'Hired', 'Rejected']
const locationPool = [
  'Bengaluru, India',
  'Hyderabad, India',
  'Chennai, India',
  'Pune, India',
  'Mumbai, India',
  'Delhi, India',
  'Remote',
]
const skillPool = {
  Engineering: ['React', 'Node.js', 'TypeScript', 'Python', 'Docker', 'AWS', 'Kubernetes', 'Go'],
  Design: ['Figma', 'Design Systems', 'Prototyping', 'User Research', 'Accessibility'],
  Product: ['Roadmapping', 'Analytics', 'SQL', 'A/B Testing', 'Stakeholder Management'],
  Sales: ['CRM', 'Lead Generation', 'Negotiation', 'Forecasting', 'Pipeline Management'],
  HR: ['Recruiting', 'Onboarding', 'Interview Coordination', 'HRIS', 'Compliance'],
}

const firstNames = [
  'Nina', 'Omar', 'Priya', 'Quinn', 'Rahul', 'Sara', 'Tanya', 'Umar', 'Vikram', 'Wendy',
  'Xavier', 'Yara', 'Zane', 'Aarav', 'Bhavna', 'Celine', 'Deepak', 'Elena', 'Fiona', 'Gautam',
  'Harper', 'Ishaan', 'Jiya', 'Kabir', 'Lena', 'Mohan', 'Nora', 'Ovi', 'Parth', 'Rhea',
]
const lastNames = [
  'Sharma', 'Kapoor', 'Reddy', 'Nair', 'Bose', 'Verma', 'Roy', 'Kulkarni', 'Mishra', 'Dutta',
  'Malhotra', 'Iyer', 'Patel', 'Singh', 'Chopra', 'Khan', 'Das', 'Agarwal', 'Thomas', 'Jain',
]

function randomFrom(arr, i) {
  return arr[i % arr.length]
}

function makeEmail(name) {
  return `${name.toLowerCase().replace(/[^a-z]+/g, '.').replace(/^\.+|\.+$/g, '')}@example.com`
}

function mapRoleToJobId(role) {
  if (role.includes('Designer') || role.includes('Researcher')) return 'j_2'
  if (role.includes('Data')) return 'j_3'
  if (role.includes('Sales')) return 'j_4'
  if (role.includes('HR') || role.includes('Talent')) return 'j_5'
  return 'j_1'
}

function buildStageHistory(status, createdAt) {
  const base = new Date(createdAt).getTime()
  const mk = (days, stage) => ({
    stage,
    at: new Date(base + days * 24 * 60 * 60 * 1000).toISOString(),
  })

  const stages = [mk(0, 'Applied')]
  if (['Shortlisted', 'Interviewed', 'Offer', 'Hired'].includes(status)) stages.push(mk(2, 'Shortlisted'))
  if (['Interviewed', 'Offer', 'Hired'].includes(status)) stages.push(mk(5, 'Interviewed'))
  if (['Offer', 'Hired'].includes(status)) stages.push(mk(8, 'Offer'))
  if (['Hired'].includes(status)) stages.push(mk(12, 'Hired'))
  if (['Rejected'].includes(status)) stages.push(mk(4, 'Rejected'))
  return stages
}

export const mockCandidates = [
  ...baseCandidates.map((c, i) => {
    const id = `c_${i + 1}`
    const created_at = daysAgo(5 + i)
    const job_id = mapRoleToJobId(c.role)
    return {
      id,
      name: c.name,
      email: makeEmail(c.name),
      phone: `+91 98${(10000000 + i * 23457).toString().slice(0, 8)}`,
      avatar: null,
      role: c.role,
      department: c.department,
      current_company: c.current_company,
      current_title: c.role,
      location: c.location,
      work_preference: c.location === 'Remote' ? 'Remote' : 'Hybrid',
      experience_years: c.experience_years,
      education: c.education,
      skills: c.skills,
      top_skills: c.skills.slice(0, 3),
      score: c.score,
      status: c.status,
      source: c.source,
      source_details: c.source === 'Referral' ? 'Employee referral' : `${c.source} inbound`,
      recruiter_id: c.recruiter_id,
      job_id,
      salary_expectation: c.salary_expectation,
      notice_period_days: c.notice_period_days,
      availability_date: daysFromNow(c.notice_period_days),
      visa_required: false,
      relocation_open: i % 3 === 0,
      portfolio_url: c.department === 'Design' ? 'https://portfolio.example.com' : '',
      linkedin_url: `https://linkedin.com/in/${c.name.toLowerCase().replace(/[^a-z]+/g, '-')}`,
      github_url: c.department === 'Engineering' ? `https://github.com/${c.name.toLowerCase().replace(/[^a-z]+/g, '')}` : '',
      resume_url: `/resumes/${id}.pdf`,
      summary: `${c.name} is a ${c.role} candidate with ${c.experience_years} years of experience in ${c.skills.slice(0, 2).join(' and ')}.`,
      strengths: c.skills.slice(0, 3),
      concerns: c.notice_period_days > 60 ? ['Long notice period'] : [],
      tags: [
        c.score >= 85 ? 'High Match' : 'Needs Review',
        c.source,
        c.department,
      ],
      rating: Math.min(5, Math.max(3.2, c.score / 20)),
      last_activity_at: daysAgo(Math.max(1, i % 6)),
      created_at,
      updated_at: daysAgo(Math.max(0, i % 4)),
      stage_history: buildStageHistory(c.status, created_at),
    }
  }),
]

// Extend to ~60 candidates with richer synthetic entries
for (let i = mockCandidates.length; i < 60; i++) {
  const name = `${randomFrom(firstNames, i)} ${randomFrom(lastNames, i + 3)}`
  const department = randomFrom(deptPool, i)
  const role = randomFrom(rolePool, i)
  const score = 48 + ((i * 9) % 49)
  const status = randomFrom(statusPool, i)
  const source = randomFrom(sourcePool, i)
  const recruiter = randomFrom(recruiters, i)
  const created_at = daysAgo(i + 2)
  const skills = skillPool[department].slice(0, 2 + (i % 3))
  const id = `c_${i + 1}`
  const notice = [15, 30, 45, 60, 90][i % 5]
  const job_id = mapRoleToJobId(role)

  mockCandidates.push({
    id,
    name,
    email: makeEmail(name),
    phone: `+91 9${String(100000000 + i * 73129).slice(0, 9)}`,
    avatar: null,
    role,
    department,
    current_company: `${randomFrom(['Nova', 'Pixel', 'Cloud', 'Talent', 'Growth', 'Scale'], i)} ${
      randomFrom(['Labs', 'Works', 'Systems', 'Tech', 'Dynamics'], i + 2)
    }`,
    current_title: role,
    location: randomFrom(locationPool, i),
    work_preference: ['Remote', 'Hybrid', 'On-site'][i % 3],
    experience_years: 1 + (i % 10),
    education: randomFrom(
      [
        'B.Tech Computer Science',
        'MBA',
        'B.Des',
        'M.Tech Data Science',
        'BBA',
        'B.Sc Information Technology',
      ],
      i
    ),
    skills,
    top_skills: skills.slice(0, 3),
    score,
    status,
    source,
    source_details: source === 'Referral' ? 'Leadership referral' : `${source} campaign`,
    recruiter_id: recruiter.id,
    job_id,
    salary_expectation: 600000 + (i % 12) * 150000,
    notice_period_days: notice,
    availability_date: daysFromNow(notice),
    visa_required: i % 9 === 0,
    relocation_open: i % 4 !== 0,
    portfolio_url: department === 'Design' ? `https://portfolio.example.com/${id}` : '',
    linkedin_url: `https://linkedin.com/in/${name.toLowerCase().replace(/[^a-z]+/g, '-')}`,
    github_url: department === 'Engineering' ? `https://github.com/${name.toLowerCase().replace(/[^a-z]+/g, '')}` : '',
    resume_url: `/resumes/${id}.pdf`,
    summary: `${name} is being considered for ${role} with a ${score} match score and background in ${skills.join(', ')}.`,
    strengths: skills,
    concerns: score < 60 ? ['Low match score'] : notice > 60 ? ['Long notice period'] : [],
    tags: [
      score > 85 ? 'Top Talent' : score > 70 ? 'Qualified' : 'Review',
      source,
      department,
    ],
    rating: Math.min(5, Math.max(2.8, score / 20)),
    last_activity_at: daysAgo(i % 7),
    created_at,
    updated_at: daysAgo(i % 5),
    stage_history: buildStageHistory(status, created_at),
  })
}

export const mockApplications = mockCandidates.map((candidate, i) => ({
  id: `a_${i + 1}`,
  candidate_id: candidate.id,
  job_id: candidate.job_id,
  recruiter_id: candidate.recruiter_id,
  source: candidate.source,
  created_at: candidate.created_at,
  updated_at: candidate.updated_at,
  status: candidate.status.toLowerCase().replace(/\s+/g, '_'),
  stage: candidate.status,
  ai_match_score: candidate.score,
  screening_result:
    candidate.score >= 85 ? 'Strong match' : candidate.score >= 70 ? 'Potential fit' : 'Manual review',
  rejection_reason: candidate.status === 'Rejected' ? 'Skills mismatch' : null,
  notes_count: 1 + (i % 5),
  interview_count: ['Interviewed', 'Offer', 'Hired'].includes(candidate.status) ? 2 + (i % 2) : 0,
  offer_extended: ['Offer', 'Hired'].includes(candidate.status),
  hired: candidate.status === 'Hired',
}))

export const mockInterviews = mockCandidates
  .filter((c) => ['Interviewed', 'Offer', 'Hired'].includes(c.status))
  .flatMap((candidate, i) => {
    const rounds = ['Recruiter Screen', 'Technical Round', 'Hiring Manager']
    return rounds.slice(0, candidate.status === 'Interviewed' ? 2 : 3).map((round, idx) => ({
      id: `iv_${candidate.id}_${idx + 1}`,
      candidate_id: candidate.id,
      round,
      interviewer: randomFrom(
        ['Anita Rao', 'Karan Malhotra', 'Melissa Grant', 'Rohit Nair', 'Neha Sethi'],
        i + idx
      ),
      scheduled_at: daysFromNow(idx + 1 + (i % 4)),
      duration_mins: [30, 45, 60][idx % 3],
      mode: ['Google Meet', 'Zoom', 'On-site'][idx % 3],
      status: idx === 0 ? 'Completed' : idx === 1 ? 'Scheduled' : 'Pending',
      feedback_score: idx === 0 ? 3 + (i % 3) : null,
    }))
  })

export const mockActivities = mockCandidates.flatMap((candidate, i) => {
  const base = [
    {
      id: `act_${candidate.id}_1`,
      candidate_id: candidate.id,
      type: 'application_created',
      actor: 'System',
      message: `${candidate.name} applied for ${candidate.role}.`,
      created_at: candidate.created_at,
    },
    {
      id: `act_${candidate.id}_2`,
      candidate_id: candidate.id,
      type: 'profile_reviewed',
      actor: recruiters[i % recruiters.length].name,
      message: `Profile reviewed and match score updated to ${candidate.score}.`,
      created_at: daysAgo((i % 6) + 1),
    },
  ]

  if (['Shortlisted', 'Interviewed', 'Offer', 'Hired'].includes(candidate.status)) {
    base.push({
      id: `act_${candidate.id}_3`,
      candidate_id: candidate.id,
      type: 'shortlisted',
      actor: recruiters[(i + 1) % recruiters.length].name,
      message: `${candidate.name} was moved to shortlist.`,
      created_at: daysAgo((i % 5) + 1),
    })
  }

  if (['Interviewed', 'Offer', 'Hired'].includes(candidate.status)) {
    base.push({
      id: `act_${candidate.id}_4`,
      candidate_id: candidate.id,
      type: 'interview_scheduled',
      actor: recruiters[(i + 2) % recruiters.length].name,
      message: `Interview scheduled with hiring team.`,
      created_at: daysAgo((i % 4) + 1),
    })
  }

  if (candidate.status === 'Hired') {
    base.push({
      id: `act_${candidate.id}_5`,
      candidate_id: candidate.id,
      type: 'candidate_hired',
      actor: 'System',
      message: `${candidate.name} marked as hired.`,
      created_at: daysAgo((i % 3) + 1),
    })
  }

  return base
})

export const mockNotes = mockCandidates.flatMap((candidate, i) => [
  {
    id: `n_${candidate.id}_1`,
    candidate_id: candidate.id,
    author: recruiters[i % recruiters.length].name,
    sentiment: candidate.score >= 80 ? 'positive' : 'neutral',
    content:
      candidate.score >= 80
        ? 'Strong profile alignment. Recommend moving forward with structured evaluation.'
        : 'Candidate has some relevant experience but needs closer review for role fit.',
    created_at: daysAgo((i % 5) + 1),
  },
  {
    id: `n_${candidate.id}_2`,
    candidate_id: candidate.id,
    author: recruiters[(i + 1) % recruiters.length].name,
    sentiment: candidate.notice_period_days > 60 ? 'risk' : 'positive',
    content:
      candidate.notice_period_days > 60
        ? 'Extended notice period may impact hiring timeline.'
        : 'Availability window is acceptable for current hiring plan.',
    created_at: daysAgo(i % 3),
  },
])

export const mockDashboardStats = {
  total_candidates: mockCandidates.length,
  active_applications: mockApplications.filter((a) => !['hired', 'rejected'].includes(a.status)).length,
  hired_count: mockCandidates.filter((c) => c.status === 'Hired').length,
  interviewing_count: mockCandidates.filter((c) => c.status === 'Interviewed').length,
  shortlisted_count: mockCandidates.filter((c) => c.status === 'Shortlisted').length,
  avg_match_score: Math.round(
    mockCandidates.reduce((sum, c) => sum + c.score, 0) / mockCandidates.length
  ),
  source_breakdown: sourcePool.map((source) => ({
    source,
    count: mockCandidates.filter((c) => c.source === source).length,
  })),
  department_breakdown: deptPool.map((department) => ({
    department,
    count: mockCandidates.filter((c) => c.department === department).length,
  })),
}

export default {
  recruiters,
  mockJobs,
  mockCandidates,
  mockApplications,
  mockInterviews,
  mockActivities,
  mockNotes,
  mockDashboardStats,
}