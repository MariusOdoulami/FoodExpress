import { useState } from 'react'
import engagementChef from '../assets/engagement-chef.jpg'
import engagementDelivery from '../assets/engagement-delivery.jpg'
import heroBurger from '../assets/hero-burger.jpg'
import Container from '../components/layout/Container'
import ProductCard from '../components/product/ProductCard'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import { categories } from '../data/categories'
import { products } from '../data/products'
import { restaurant } from '../data/restaurant'

const engagementFeatures = [
  {
    icon: 'clock',
    tone: 'brand',
    title: 'Rapidité absolue',
    text: 'Préparation optimisée et algorithme de livraison pour un plat chaud chez vous en moins de 30 minutes.',
  },
  {
    icon: 'leaf',
    tone: 'success',
    title: 'Ingrédients frais',
    text: 'Nous sélectionnons rigoureusement nos produits auprès de producteurs locaux chaque matin.',
  },
]

const featureToneClasses = {
  brand: 'bg-brand-50 text-brand-500',
  success: 'bg-success-50 text-success-600',
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredProducts =
    activeCategory === 'all'
      ? products
      : products.filter((product) => product.category === activeCategory)

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-white">
        <Container className="grid items-center gap-12 py-12 lg:grid-cols-2 lg:gap-8 lg:py-20">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-pill bg-brand-50 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-brand-600 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden="true" />
              {restaurant.deliveryBadge}
            </span>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl xl:text-6xl">
              {restaurant.heroTitle.lead}{' '}
              <span className="text-brand-500">{restaurant.heroTitle.highlight}</span>
              {restaurant.heroTitle.rest}
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-500 sm:text-base lg:mx-0">
              {restaurant.heroText}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4 lg:justify-start">
              <Button to="/menu" size="lg" icon="arrowRight">
                Commander maintenant
              </Button>
              <Button to="/menu" size="lg" variant="outline">
                Voir le menu
              </Button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-sm px-4 pt-4 sm:max-w-md sm:px-0">
            <div className="relative mx-auto aspect-square w-full overflow-hidden rounded-full border-[10px] border-white bg-slate-100 shadow-soft">
              <img
                src={heroBurger}
                alt="Burger gourmand préparé par FoodExpress"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="absolute left-0 top-0 flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-white px-3.5 py-2.5 shadow-soft sm:left-2">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-success-100 text-success-600">
                <Icon name="star" size={16} />
              </span>
              <div>
                <p className="text-sm font-bold leading-none text-slate-900">
                  {restaurant.clientRating.value}
                </p>
                <p className="mt-1 text-[11px] leading-none text-slate-500">
                  {restaurant.clientRating.label}
                </p>
              </div>
            </div>

            <div className="absolute bottom-0 right-0 w-60 rounded-2xl border border-slate-100 bg-white p-3.5 shadow-soft sm:right-2">
              <div className="flex items-center justify-between gap-2">
                <p className="font-display text-sm font-bold text-slate-900">
                  {restaurant.heroCard.name}
                </p>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-800">
                  <Icon name="star" size={12} className="text-amber-400" />
                  {restaurant.heroCard.rating}
                </span>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-500">
                {restaurant.heroCard.reviews} · {restaurant.heroCard.deliveryTime}
              </p>
              <p className="mt-0.5 text-[11px] text-slate-500">
                {restaurant.heroCard.deliveryNote}
              </p>
            </div>

            <Button
              to="/menu"
              variant="success"
              icon="cart"
              className="absolute -bottom-5 right-8 hidden shadow-card sm:inline-flex"
            >
              Ajouter au panier
            </Button>
          </div>
        </Container>
      </section>

      {/* Nos plats populaires */}
      <section className="bg-white py-14 lg:py-20">
        <Container>
          <div className="text-center">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Nos Plats Populaires
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-500 sm:text-base">
              Des classiques revisités aux créations originales, trouvez le plat parfait pour
              combler votre faim en un instant.
            </p>
          </div>

          <div
            className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
            role="group"
            aria-label="Filtrer les plats par catégorie"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category.id
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={[
                    'cursor-pointer rounded-pill border px-4 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'border-brand-500 bg-brand-500 text-white shadow-pill'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-brand-300 hover:text-brand-600',
                  ].join(' ')}
                >
                  {category.label}
                </button>
              )
            })}
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-10 flex justify-center">
            <Button to="/menu" variant="outline" icon="chevronDown">
              Voir tout le menu
            </Button>
          </div>
        </Container>
      </section>

      {/* Engagement */}
      <section className="bg-white py-14 lg:py-20">
        <Container>
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              L’engagement FoodExpress
            </h2>
            <span className="mt-3 block h-1 w-12 rounded-full bg-brand-500" aria-hidden="true" />
            <p className="mt-5 text-sm leading-relaxed text-slate-500 sm:text-base">
              Chez FoodExpress, nous croyons que la restauration rapide ne doit jamais se faire au
              détriment de la qualité. C’est pourquoi nous avons repensé l’expérience de livraison
              de bout en bout.
            </p>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-center">
            <div className="grid gap-8 sm:grid-cols-2">
              {engagementFeatures.map((feature) => (
                <div key={feature.title}>
                  <span
                    className={[
                      'inline-flex h-11 w-11 items-center justify-center rounded-full',
                      featureToneClasses[feature.tone],
                    ].join(' ')}
                  >
                    <Icon name={feature.icon} size={20} />
                  </span>
                  <h3 className="mt-3 font-display text-base font-semibold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-500">{feature.text}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <img
                src={engagementChef}
                alt="Chef en cuisine préparant vos plats"
                loading="lazy"
                className="h-60 w-full rounded-card object-cover shadow-card sm:h-72"
              />
              <img
                src={engagementDelivery}
                alt="Livreur FoodExpress en route vers votre domicile"
                loading="lazy"
                className="mt-8 h-60 w-full rounded-card object-cover shadow-card sm:h-72"
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
