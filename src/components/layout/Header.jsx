import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { mainNavigation } from '../../data/navigation'
import { restaurant } from '../../data/restaurant'
import Icon from '../ui/Icon'
import Container from './Container'

function navLinkClasses({ isActive }) {
  return [
    'relative pb-1 text-sm font-medium transition-colors',
    isActive ? 'text-brand-600' : 'text-slate-600 hover:text-brand-600',
  ].join(' ')
}

export default function Header({ cartCount = 2 }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const closeMobileMenu = () => setMobileOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            to="/"
            className="font-display text-xl font-bold tracking-tight text-brand-600"
            onClick={closeMobileMenu}
          >
            {restaurant.name}
          </Link>

          <nav aria-label="Navigation principale" className="hidden items-center gap-8 md:flex">
            {mainNavigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={navLinkClasses}
              >
                {({ isActive }) => (
                  <>
                    {item.label}
                    <span
                      aria-hidden="true"
                      className={[
                        'absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-brand-500 transition-opacity',
                        isActive ? 'opacity-100' : 'opacity-0',
                      ].join(' ')}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <Link
              to="/panier"
              aria-label={`Panier${cartCount > 0 ? `, ${cartCount} article${cartCount > 1 ? 's' : ''}` : ''}`}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-100 hover:text-brand-600"
              onClick={closeMobileMenu}
            >
              <Icon name="cart" size={22} />
              {cartCount > 0 ? (
                <span className="absolute right-0.5 top-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-500 px-1 text-[10px] font-bold leading-none text-white">
                  {cartCount}
                </span>
              ) : null}
            </Link>

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-100 md:hidden"
              aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((open) => !open)}
            >
              <Icon name={mobileOpen ? 'close' : 'menu'} size={22} />
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <nav
            id="mobile-menu"
            aria-label="Navigation mobile"
            className="border-t border-slate-100 py-3 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {mainNavigation.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={closeMobileMenu}
                    className={({ isActive }) =>
                      [
                        'block rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-brand-50 text-brand-600'
                          : 'text-slate-700 hover:bg-slate-50 hover:text-brand-600',
                      ].join(' ')
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </Container>
    </header>
  )
}
