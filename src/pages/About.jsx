import engagementChef from '../assets/engagement-chef.jpg'
import engagementDelivery from '../assets/engagement-delivery.jpg'
import heroBurger from '../assets/hero-burger.jpg'
import Container from '../components/layout/Container'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import PageHeader from '../components/ui/PageHeader'
import { deliveryZones } from '../data/delivery'
import { restaurant } from '../data/restaurant'

const values = [
  {
    icon: 'clock',
    tone: 'brand',
    title: 'Rapidité absolue',
    text: 'Une préparation optimisée et une livraison suivie pour que votre plat arrive chaud, rapidement, chez vous.',
  },
  {
    icon: 'leaf',
    tone: 'success',
    title: 'Ingrédients frais',
    text: 'Nous sélectionnons rigoureusement nos produits auprès de producteurs locaux chaque matin.',
  },
  {
    icon: 'truck',
    tone: 'brand',
    title: 'Livraison soignée',
    text: 'Des emballages propres et une livraison attentive partout à Cotonou et Abomey-Calavi.',
  },
  {
    icon: 'shield',
    tone: 'success',
    title: 'Paiement mobile sécurisé',
    text: 'Réglez par Moov Money, MTN MoMo ou Celtiis via Kkiapay, en toute simplicité et en toute sécurité.',
  },
]

const toneClasses = {
  brand: 'bg-brand-50 text-brand-500',
  success: 'bg-success-50 text-success-600',
}

const stats = [
  {
    value: restaurant.clientRating.value.replace('.', ','),
    label: 'Note moyenne de nos clients',
  },
  { value: String(deliveryZones.length), label: 'Zones de livraison desservies' },
  { value: '3', label: 'Opérateurs Mobile Money acceptés' },
  { value: restaurant.heroCard.deliveryTime, label: 'Délai de livraison moyen' },
]

export default function About() {
  return (
    <>
      <PageHeader
        title="À propos"
        subtitle="Découvrez l’histoire et les engagements de FoodExpress."
      />

      {/* Histoire */}
      <section className="bg-white py-12 lg:py-20">
        <Container className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <span className="inline-flex items-center gap-2 rounded-pill bg-brand-50 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-brand-600 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden="true" />
              Notre histoire
            </span>
            <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              La restauration rapide, sans compromis sur la qualité.
            </h2>
            <span className="mt-4 block h-1 w-12 rounded-full bg-brand-500" aria-hidden="true" />
            <p className="mt-5 text-sm leading-relaxed text-slate-500 sm:text-base">
              Chez FoodExpress, nous croyons que la restauration rapide ne doit jamais se faire au
              détriment de la qualité. C’est pourquoi nous avons repensé l’expérience de livraison
              de bout en bout.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-500 sm:text-base">
              De la sélection des produits frais chaque matin à la préparation minutieuse en
              cuisine, chaque plat est pensé pour arriver chaud, généreux et prêt à être savouré.
            </p>
            <div className="mt-8">
              <Button to="/menu" icon="arrowRight">
                Découvrir le menu
              </Button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            <div className="overflow-hidden rounded-card border border-slate-100 bg-slate-100 shadow-soft">
              <img
                src={heroBurger}
                alt="Burger gourmand préparé par FoodExpress"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-5 left-4 flex items-center gap-2.5 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-soft sm:left-6">
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-success-100 text-success-600">
                <Icon name="star" size={16} />
              </span>
              <div>
                <p className="text-sm font-bold leading-none text-slate-900">{stats[0].value}</p>
                <p className="mt-1 text-[11px] leading-none text-slate-500">
                  {restaurant.clientRating.label}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Chiffres clés */}
      <section className="border-y border-slate-100 bg-slate-50/70 py-12 lg:py-16">
        <Container>
          <h2 className="text-center font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            FoodExpress en chiffres
          </h2>
          <ul className="mt-8 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map((stat) => (
              <li
                key={stat.label}
                className="rounded-card border border-slate-100 bg-white p-5 text-center shadow-card"
              >
                <p className="font-display text-2xl font-extrabold text-brand-600 sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500 sm:text-sm">
                  {stat.label}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Engagements */}
      <section className="bg-white py-14 lg:py-20">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Nos engagements
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-500 sm:text-base">
              Quatre promesses simples pour une expérience de livraison à la hauteur de vos envies.
            </p>
          </div>

          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {values.map((value) => (
              <li
                key={value.title}
                className="rounded-card border border-slate-100 bg-white p-6 shadow-card"
              >
                <span
                  className={[
                    'inline-flex h-11 w-11 items-center justify-center rounded-full',
                    toneClasses[value.tone],
                  ].join(' ')}
                >
                  <Icon name={value.icon} size={20} />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-slate-900">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{value.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* En cuisine et sur la route */}
      <section className="bg-slate-50/70 py-14 lg:py-20">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              En cuisine et sur la route
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-500 sm:text-base">
              Une équipe passionnée, de la préparation de votre plat jusqu’à votre porte.
            </p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            <figure>
              <img
                src={engagementChef}
                alt="Chef en cuisine préparant vos plats"
                loading="lazy"
                className="h-64 w-full rounded-card object-cover shadow-card sm:h-80"
              />
              <figcaption className="mt-3 text-center text-sm text-slate-500">
                En cuisine, chaque plat est préparé avec soin.
              </figcaption>
            </figure>
            <figure>
              <img
                src={engagementDelivery}
                alt="Livreur FoodExpress en route vers votre domicile"
                loading="lazy"
                className="h-64 w-full rounded-card object-cover shadow-card sm:h-80"
              />
              <figcaption className="mt-3 text-center text-sm text-slate-500">
                Sur la route, votre commande est livrée proprement et rapidement.
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      {/* CTA */}
      <section className="bg-white py-14 lg:py-20">
        <Container>
          <div className="rounded-card bg-brand-50 px-6 py-12 text-center sm:px-12">
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Prêt à vous régaler ?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              Parcourez notre carte et commandez votre plat préféré en quelques clics, livré
              rapidement à Cotonou et Abomey-Calavi.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Button to="/menu" icon="arrowRight">
                Voir le menu
              </Button>
              <Button to="/contact" variant="outline">
                Nous contacter
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  )
}
