import Icon from './Icon'

const buttonClasses =
  'inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 hover:text-brand-600 disabled:cursor-not-allowed disabled:text-slate-300 disabled:hover:bg-transparent'

/**
 * Sélecteur de quantité accessible (bornes min/max).
 */
export default function QuantityStepper({
  value = 1,
  onChange,
  min = 1,
  max = 20,
  label = 'Quantité',
}) {
  const canDecrease = value > min
  const canIncrease = value < max

  return (
    <div
      className="inline-flex items-center gap-1 rounded-pill border border-slate-200 bg-white p-1"
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={() => onChange?.(Math.max(min, value - 1))}
        disabled={!canDecrease}
        aria-label="Diminuer la quantité"
        className={buttonClasses}
      >
        <Icon name="minus" size={16} />
      </button>

      <span
        aria-live="polite"
        className="min-w-8 text-center text-sm font-semibold text-slate-900"
      >
        {value}
      </span>

      <button
        type="button"
        onClick={() => onChange?.(Math.min(max, value + 1))}
        disabled={!canIncrease}
        aria-label="Augmenter la quantité"
        className={buttonClasses}
      >
        <Icon name="plus" size={16} />
      </button>
    </div>
  )
}
