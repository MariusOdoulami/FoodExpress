import { useEffect, useRef, useState } from 'react'
import Container from '../components/layout/Container'
import Button from '../components/ui/Button'
import Icon from '../components/ui/Icon'
import PageHeader from '../components/ui/PageHeader'
import { usefulLinks } from '../data/navigation'
import { restaurant } from '../data/restaurant'
import { initialContactForm, validateContactForm } from '../utils/validation'

const subjects = [
  'Question générale',
  'Suivi de commande',
  'Problème de livraison',
  'Partenariat',
  'Autre',
]

const fieldOrder = ['name', 'email', 'phone', 'subject', 'message']

const contactItems = [
  {
    icon: 'mapPin',
    label: 'Adresse',
    text: restaurant.contact.address,
    href: null,
  },
  {
    icon: 'phone',
    label: 'Téléphone',
    text: restaurant.contact.phone,
    href: `tel:${restaurant.contact.phone.replace(/\s+/g, '')}`,
  },
  {
    icon: 'mail',
    label: 'Email',
    text: restaurant.contact.email,
    href: `mailto:${restaurant.contact.email}`,
  },
]

const openingHours = [
  { days: 'Lundi – Vendredi', hours: '10h00 – 23h00' },
  { days: 'Samedi – Dimanche', hours: '11h00 – 23h30' },
]

const socialLinks = usefulLinks.filter((link) => link.href)

const fieldClasses = (hasError) =>
  [
    'w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2',
    hasError
      ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
      : 'border-slate-200 focus:border-brand-400 focus:ring-brand-100',
  ].join(' ')

function FieldError({ id, message }) {
  if (!message) return null
  return (
    <p id={id} role="alert" className="mt-1.5 text-xs font-medium text-red-600">
      {message}
    </p>
  )
}

export default function Contact() {
  const [values, setValues] = useState(initialContactForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const timerRef = useRef(null)

  useEffect(() => () => clearTimeout(timerRef.current), [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => {
      if (!previous[name]) return previous
      const next = { ...previous }
      delete next[name]
      return next
    })
    if (status === 'success') setStatus('idle')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (status === 'sending') return

    const nextErrors = validateContactForm(values)
    setErrors(nextErrors)

    const firstErrorField = fieldOrder.find((field) => nextErrors[field])
    if (firstErrorField) {
      setStatus('idle')
      document.getElementById(`contact-${firstErrorField}`)?.focus()
      return
    }

    setStatus('sending')
    timerRef.current = setTimeout(() => {
      setValues(initialContactForm)
      setStatus('success')
    }, 800)
  }

  const isSending = status === 'sending'

  return (
    <>
      <PageHeader
        title="Contact"
        subtitle="Une question, une suggestion ? Écrivez-nous, nous vous répondrons rapidement."
      />

      <Container className="py-12 lg:py-16">
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr] lg:gap-10">
          <section
            aria-labelledby="contact-form-title"
            className="rounded-card border border-slate-100 bg-white p-5 shadow-card sm:p-8"
          >
            <h2 id="contact-form-title" className="font-display text-xl font-bold text-slate-900 sm:text-2xl">
              Envoyez-nous un message
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Les champs marqués d’un astérisque
              <span aria-hidden="true" className="text-brand-600">
                {' '}
                *
              </span>{' '}
              sont obligatoires.
            </p>

            {status === 'success' ? (
              <div
                role="status"
                className="mt-5 flex items-start gap-3 rounded-xl border border-success-200 bg-success-50 px-4 py-3 text-sm text-success-700"
              >
                <Icon name="check" size={18} className="mt-0.5 shrink-0" />
                <p>
                  Merci ! Votre message a bien été envoyé. Nous vous répondrons dans les plus brefs
                  délais.
                </p>
              </div>
            ) : null}

            <form className="mt-6 grid gap-5" noValidate onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-slate-700">
                    Nom complet
                    <span aria-hidden="true" className="text-brand-600">
                      {' '}
                      *
                    </span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.name}
                    onChange={handleChange}
                    placeholder="Ex. : Marius O."
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={fieldClasses(Boolean(errors.name))}
                  />
                  <FieldError id="contact-name-error" message={errors.name} />
                </div>

                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-slate-700">
                    Adresse email
                    <span aria-hidden="true" className="text-brand-600">
                      {' '}
                      *
                    </span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={values.email}
                    onChange={handleChange}
                    placeholder="vous@exemple.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={fieldClasses(Boolean(errors.email))}
                  />
                  <FieldError id="contact-email-error" message={errors.email} />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-medium text-slate-700">
                    Téléphone
                    <span className="ml-1 text-xs font-normal text-slate-400">(optionnel)</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={handleChange}
                    placeholder="+229 01 23 45 67 89"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                    className={fieldClasses(Boolean(errors.phone))}
                  />
                  <FieldError id="contact-phone-error" message={errors.phone} />
                </div>

                <div>
                  <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium text-slate-700">
                    Sujet
                    <span aria-hidden="true" className="text-brand-600">
                      {' '}
                      *
                    </span>
                  </label>
                  <select
                    id="contact-subject"
                    name="subject"
                    required
                    value={values.subject}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    className={fieldClasses(Boolean(errors.subject))}
                  >
                    <option value="">Choisissez un sujet</option>
                    {subjects.map((subject) => (
                      <option key={subject} value={subject}>
                        {subject}
                      </option>
                    ))}
                  </select>
                  <FieldError id="contact-subject-error" message={errors.subject} />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-slate-700">
                  Message
                  <span aria-hidden="true" className="text-brand-600">
                    {' '}
                    *
                  </span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={values.message}
                  onChange={handleChange}
                  placeholder="Écrivez votre message ici..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : 'contact-message-hint'}
                  className={[fieldClasses(Boolean(errors.message)), 'resize-y'].join(' ')}
                />
                {errors.message ? (
                  <FieldError id="contact-message-error" message={errors.message} />
                ) : (
                  <p id="contact-message-hint" className="mt-1.5 text-xs text-slate-400">
                    10 caractères minimum.
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button type="submit" icon="mail" disabled={isSending}>
                  {isSending ? 'Envoi en cours...' : 'Envoyer le message'}
                </Button>
                {isSending ? (
                  <span role="status" className="text-xs text-slate-500">
                    Envoi de votre message...
                  </span>
                ) : null}
              </div>
            </form>
          </section>

          <aside className="space-y-6">
            <section
              aria-labelledby="contact-info-title"
              className="rounded-card border border-slate-100 bg-white p-5 shadow-card sm:p-6"
            >
              <h2 id="contact-info-title" className="font-display text-lg font-bold text-slate-900">
                Nos coordonnées
              </h2>
              <ul className="mt-5 space-y-4">
                {contactItems.map((item) => (
                  <li key={item.label} className="flex items-start gap-3">
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-500">
                      <Icon name={item.icon} size={17} />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="mt-0.5 block break-words text-sm text-slate-700 transition-colors hover:text-brand-600"
                        >
                          {item.text}
                        </a>
                      ) : (
                        <p className="mt-0.5 text-sm text-slate-700">{item.text}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <section
              aria-labelledby="contact-hours-title"
              className="rounded-card border border-slate-100 bg-white p-5 shadow-card sm:p-6"
            >
              <h2 id="contact-hours-title" className="flex items-center gap-2 font-display text-lg font-bold text-slate-900">
                <Icon name="clock" size={18} className="text-brand-500" />
                Horaires
              </h2>
              <ul className="mt-4 space-y-2 text-sm">
                {openingHours.map((slot) => (
                  <li key={slot.days} className="flex items-center justify-between gap-3">
                    <span className="text-slate-500">{slot.days}</span>
                    <span className="font-semibold text-slate-800">{slot.hours}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs leading-relaxed text-slate-400">
                Livraison à Cotonou et Abomey-Calavi.
              </p>
            </section>

            <section
              aria-labelledby="contact-social-title"
              className="rounded-card border border-slate-100 bg-white p-5 shadow-card sm:p-6"
            >
              <h2 id="contact-social-title" className="font-display text-lg font-bold text-slate-900">
                Suivez-nous
              </h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {socialLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center rounded-pill border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:border-brand-300 hover:text-brand-600"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>
      </Container>
    </>
  )
}
