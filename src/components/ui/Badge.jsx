const variantClasses = {
  brand: 'bg-brand-100 text-brand-700',
  success: 'bg-success-100 text-success-700',
  dark: 'bg-slate-900 text-white',
  outline: 'border border-slate-200 bg-white text-slate-600',
}

export default function Badge({ children, variant = 'brand', className = '' }) {
  return (
    <span
      className={[
        'inline-flex items-center rounded-pill px-2.5 py-1 text-[11px] font-semibold leading-none',
        variantClasses[variant] ?? variantClasses.brand,
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
    </span>
  )
}
