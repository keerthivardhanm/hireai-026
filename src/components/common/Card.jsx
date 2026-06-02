export default function Card({
  children,
  header,
  footer,
  className = '',
  padding = true,
  ...props
}) {
  return (
    <div
      className={`bg-white rounded-2xl border border-slate-100 shadow-soft overflow-hidden ${className}`}
      {...props}
    >
      {header && (
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          {typeof header === 'string' ? (
            <h3 className="text-sm font-semibold text-slate-900">{header}</h3>
          ) : (
            header
          )}
        </div>
      )}
      <div className={padding ? 'p-6' : ''}>{children}</div>
      {footer && (
        <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/50">
          {footer}
        </div>
      )}
    </div>
  )
}
