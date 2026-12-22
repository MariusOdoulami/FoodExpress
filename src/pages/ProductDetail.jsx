import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Container from '../components/layout/Container'
import ProductCard from '../components/product/ProductCard'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import PageHeader from '../components/ui/PageHeader'
import QuantityStepper from '../components/ui/QuantityStepper'
import { categories } from '../data/categories'
import { deliveryZones } from '../data/delivery'
import { getProductBySlug, getRelatedProducts } from '../data/products'
import { formatPrice } from '../utils/format'

const badgeVariants = {
  Populaire: 'brand',
  Nouveau: 'success',
  Signature: 'dark',
}

const deliveryFees = deliveryZones.map((zone) => zone.fee)
const minDeliveryFee = Math.min(...deliveryFees)
const maxDeliveryFee = Math.max(...deliveryFees)

export default function ProductDetail() {
  const { slug } = useParams()
  const product = getProductBySlug(slug)

  if (!product) {
    return (
      <>
        <PageHeader
          title="Plat introuvable"
          subtitle="Ce plat n’existe pas ou n’est plus disponible."
        />
        <Container className="py-12 lg:py-16">
          <p className="text-sm leading-relaxed text-slate-500">
            Vérifiez le lien ou découvrez nos autres créations dans le menu.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button to="/menu" icon="arrowRight">
              Voir le menu
            </Button>
            <Button to="/" variant="outline">
              Retour à l’accueil
            </Button>
          </div>
        </Container>
      </>
    )
  }

  return <ProductDetailContent key={product.id} product={product} />
}

function ProductDetailContent({ product }) {
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  const categoryLabel =
    categories.find((item) => item.id === product.category)?.label ?? product.category
  const relatedProducts = getRelatedProducts(product, 3)

  const handleQuantityChange = (value) => {
    setQuantity(value)
    setAdded(false)
  }

  return (
    <>
      <Container className="py-8 lg:py-12">
        <nav aria-label="Fil d’Ariane" className="text-xs text-slate-500 sm:text-sm">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link to="/" className="transition-colors hover:text-brand-600">
                Accueil
              </Link>
            </li>
            <li aria-hidden="true" className="text-slate-300">
              /
            </li>
            <li>
              <Link to="/menu" className="transition-colors hover:text-brand-600">
                Menu
              </Link>
            </li>
            <li aria-hidden="true" className="text-slate-300">
              /
            </li>
            <li aria-current="page" className="font-medium text-slate-800">
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="mt-6 grid gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="relative overflow-hidden rounded-card border border-slate-100 bg-slate-100 shadow-card">
            <img
              src={product.image}
              alt={product.name}
              className="aspect-[4/3] w-full object-cover"
            />
            {product.badge ? (
              <Badge
                variant={badgeVariants[product.badge] ?? 'brand'}
                className="absolute right-4 top-4 shadow-sm"
              >
                {product.badge}
              </Badge>
            ) : null}
          </div>

          <div>
            <Link
              to={`/menu?categorie=${product.category}`}
              className="inline-flex items-center rounded-pill bg-brand-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-600 transition-colors hover:bg-brand-100"
            >
              {categoryLabel}
            </Link>

            <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-2 text-2xl font-bold text-brand-600">{formatPrice(product.price)}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-500 sm:text-base">
              {product.description}
            </p>

            <div className="mt-6 rounded-card border border-slate-100 bg-slate-50/70 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Quantité
                  </p>
                  <div className="mt-2">
                    <QuantityStepper value={quantity} onChange={handleQuantityChange} />
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Total
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-900">
                    {formatPrice(product.price * quantity)}
                  </p>
                </div>
              </div>

              <Button
                icon="cart"
                className="mt-5 w-full justify-center"
                onClick={() => setAdded(true)}
              >
                Ajouter au panier
              </Button>
              <p
                role="status"
                className="mt-2 min-h-5 text-center text-xs font-semibold text-success-600"
              >
                {added ? 'Ajouté au panier !' : ''}
              </p>
            </div>

            <ul className="mt-6 space-y-3">
              <li className="flex gap-3 rounded-card border border-slate-100 bg-white p-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-500">
                  <Icon name="truck" size={17} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">Livraison propre et rapide</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                    Frais de {formatPrice(minDeliveryFee)} à {formatPrice(maxDeliveryFee)} selon
                    votre zone.
                  </p>
                </div>
              </li>
              <li className="flex gap-3 rounded-card border border-slate-100 bg-white p-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-success-50 text-success-600">
                  <Icon name="shield" size={17} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Paiement Mobile Money sécurisé
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                    Moov Money, MTN MoMo et Celtiis via Kkiapay.
                  </p>
                </div>
              </li>
              <li className="flex gap-3 rounded-card border border-slate-100 bg-white p-3.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-500">
                  <Icon name="mapPin" size={17} />
                </span>
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Livraison à Cotonou et Abomey-Calavi
                  </p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                    Votre zone est confirmée à l’étape du paiement.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </Container>

      {relatedProducts.length > 0 ? (
        <section className="border-t border-slate-100 bg-slate-50/70 py-12 lg:py-16">
          <Container>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Vous aimerez aussi
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                  D’autres plats de la catégorie {categoryLabel.toLowerCase()}.
                </p>
              </div>
              <Link
                to="/menu"
                className="text-sm font-semibold text-brand-600 underline-offset-4 transition-colors hover:text-brand-700 hover:underline"
              >
                Voir tout le menu
              </Link>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}
    </>
  )
}
