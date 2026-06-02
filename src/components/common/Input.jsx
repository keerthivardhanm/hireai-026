import { forwardRef } from 'react'

const Input = forwardRef(function Input(
  {
    label,
    error,
    hint,
    leftIcon: LeftIcon,
    rightElement,
    className = '',
    containerClassName = '',
    ...props
  },
  ref
) {
  return (
    <div className={`flex flex-col gap-1.5 ${containerClassName}`}>
      {label && (
        <label className="text-sm font-medium text-slate-700">
          {label}
        </label>
      )}
      <div className="relative">
        {LeftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
            <LeftIcon size={16} />
          </div>
        )}
        <input
          ref={ref}
          className={`
            w-full px-3 py-2.5 text-sm
            border rounded-xl
            placeholder-slate-400 text-slate-900
            focus:outline-none focus:ring-2 transition-all duration-150
            ${LeftIcon ? 'pl-10' : ''}
            ${rightElement ? 'pr-10' : ''}
            ${
              error
                ? 'border-red-300 bg-red-50 focus:border-red-400 focus:ring-red-500/20'
                : 'border-slate-200 bg-white focus:border-blue-400 focus:ring-blue-500/20 hover:border-slate-300'
            }
            ${className}
          `}
          {...props}
        />
        {rightElement && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            {rightElement}
          </div>
        )}
      </div>
      {error && <p className="text-xs text-red-600 flex items-center gap-1">{error}</p>}
      {hint && !error && <p className="text-xs text-slate-500">{hint}</p>}
    </div>
  )
})

export default Input
