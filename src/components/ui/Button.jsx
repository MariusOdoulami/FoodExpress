import { Link } from 'react-router-dom'
import Icon from './Icon'

const baseClasses =
  'inline-flex cursor-pointer items-center justify-center gap-2 rounded-pill font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500 disabled:cursor-not-allowed disabled:opacity-60'

const variantClasses = {
  primary: 'bg-brand-500 text-white shadow-pill hover:bg-brand-600 active:bg-brand-700',
  outline:
    'border border-slate-300 bg-white text-slate-700 hover:border-brand-500 hover:text-brand-600',
  success: 'bg-success-500 text-white shadow-card hover:bg-success-600 active:bg-success-700',
  ghost: 'text-slate-700 hover:bg-slate-100 hover:text-brand-600',
  dark: 'bg-slate-900 text-white hover:bg-slate-800',
}

const sizeClasses = {
  sm: 'px-3.5 py-1.5 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-6 py-3 text-sm sm:text-base',
}

const iconSizes = {
  sm: 14,
  md: 16,
  lg: 18,
}

/**
 * Bouton polymorphe : <button>, <Link> (prop `to`) ou <a> (prop `href`).
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'right',
  to,
  href,
  className = '',
  type = 'button',
  ...props
}) {
  const classes = [
    baseClasses,
    variantClasses[variant] ?? variantClasses.primary,
    sizeClasses[size] ?? sizeClasses.md,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const iconElement = icon ? <Icon name={icon} size={iconSizes[size] ?? 16} /> : null

  const content = (
    <>
      {icon && iconPosition === 'left' ? iconElement : null}
      <span>{children}</span>
      {icon && iconPosition === 'right' ? iconElement : null}
    </>
  )

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {content}
    </button>
  )
}
