import { Link } from 'react-router-dom'
import { formatPrice } from '../../utils/format'
import Badge from '../ui/Badge'
import Button from '../ui/Button'

const badgeVariants = {
  Populaire: 'brand',
  Nouveau: 'success',
  Signature: 'dark',
}

/**
 * Carte plat pilotée par les données (produit venant du mock puis de l'API/admin).
 */
export default function ProductCard({ product, onAdd }) {
  const { slug, name, description, price, image, badge } = product

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-card border border-slate-100 bg-white shadow-card transition-shadow duration-300 hover:shadow-soft">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <Link
          to={`/plat/${slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="block h-full w-full"
        >
          <img
            src={image}
            alt={name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </Link>
        {badge ? (
          <Badge
            variant={badgeVariants[badge] ?? 'brand'}
            className="absolute right-3 top-3 shadow-sm"
          >
            {badge}
          </Badge>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-base font-semibold leading-snug text-slate-900">
            <Link
              to={`/plat/${slug}`}
              className="transition-colors hover:text-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
            >
              {name}
            </Link>
          </h3>
          <span className="shrink-0 text-sm font-bold text-brand-600">{formatPrice(price)}</span>
        </div>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">{description}</p>

        <div className="mt-4 pt-1">
          <Button
            variant="ghost"
            size="sm"
            icon="cart"
            className="w-full justify-center bg-slate-50 text-slate-700 hover:bg-brand-50 hover:text-brand-600"
            onClick={() => onAdd?.(product)}
          >
            Ajouter
          </Button>
        </div>
      </div>
    </article>
  )
}
