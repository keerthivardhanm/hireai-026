import { Construction } from 'lucide-react'

export default function Placeholder({ title, description, week }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[400px] text-center px-6">
      <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mb-4">
        <Construction size={28} className="text-blue-500" />
      </div>
      <h2 className="text-xl font-semibold text-slate-900 mb-2">{title}</h2>
      {description && (
        <p className="text-slate-500 text-sm max-w-md">{description}</p>
      )}
      {week && (
        <span className="mt-4 inline-flex items-center gap-1.5 bg-amber-50 text-amber-700 border border-amber-200 px-3 py-1.5 rounded-full text-xs font-medium">
          🚧 {week}
        </span>
      )}
    </div>
  )
}
