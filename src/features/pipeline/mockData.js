export const STAGES = ['Applied', 'Shortlisted', 'Interviewed', 'Hired', 'Rejected']

export const STAGE_COLORS = {
  Applied: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', dot: 'bg-blue-400', header: 'bg-blue-500' },
  Shortlisted: { bg: 'bg-violet-50', text: 'text-violet-700', border: 'border-violet-200', dot: 'bg-violet-400', header: 'bg-violet-500' },
  Interviewed: { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200', dot: 'bg-amber-400', header: 'bg-amber-500' },
  Hired: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', dot: 'bg-emerald-400', header: 'bg-emerald-500' },
  Rejected: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', dot: 'bg-red-400', header: 'bg-red-400' },
}

// NOTE: Mock cards removed for production usage. Use `candidateService.getAll()` to populate Kanban.
