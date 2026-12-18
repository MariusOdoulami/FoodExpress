import { Link } from 'react-router-dom'
import { usefulLinks } from '../../data/navigation'
import { restaurant } from '../../data/restaurant'
import Button from '../ui/Button'
import Icon from '../ui/Icon'
import Container from './Container'

const contactItems = [
  { icon: 'mapPin', text: restaurant.contact.address },
  { icon: 'phone', text: restaurant.contact.phone, href: `tel:${restaurant.contact.phone.replace(/\s+/g, '')}` },
  { icon: 'mail', text: restaurant.contact.email, href: `mailto:${restaurant.contact.email}` },
]

export default function Footer() {
  return (
    <footer className="mt-20 bg-slate-100 text-slate-600">
      <Container className="py-12 lg:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="font-display text-xl font-bold text-brand-600">{restaurant.name}</p>
            <p className="mt-3 text-sm leading-relaxed">{restaurant.tagline}</p>

            <h3 className="mt-6 text-sm font-semibold text-slate-900">
              {restaurant.newsletter.title}
            </h3>
            <form
              className="mt-3 flex max-w-sm flex-col gap-2 sm:flex-row"
              onSubmit={(event) => event.preventDefault()}
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Adresse email
              </label>
              <input
                id="newsletter-email"
                type="email"
                name="email"
                placeholder={restaurant.newsletter.placeholder}
                className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none"
              />
              <Button type="submit" variant="primary" size="sm" className="rounded-lg">
                {restaurant.newsletter.cta}
              </Button>
            </form>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-slate-900">
              {restaurant.contact.title}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              {contactItems.map((item) => (
                <li key={item.icon} className="flex items-start gap-2.5">
                  <Icon name={item.icon} size={18} className="mt-0.5 shrink-0 text-brand-500" />
                  {item.href ? (
                    <a href={item.href} className="transition-colors hover:text-brand-600">
                      {item.text}
                    </a>
                  ) : (
                    <span>{item.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-base font-semibold text-slate-900">
              {restaurant.usefulLinksTitle}
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              {usefulLinks.map((link) => (
                <li key={link.label}>
                  {link.href ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-brand-600"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link to={link.to} className="transition-colors hover:text-brand-600">
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 text-xs text-slate-500">
          {restaurant.copyright}
        </div>
      </Container>
    </footer>
  )
}
