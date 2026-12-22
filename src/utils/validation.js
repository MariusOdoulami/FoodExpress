const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_PATTERN = /^\+?[0-9\s().-]+$/

export const initialContactForm = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: '',
}

export function isValidEmail(value = '') {
  return EMAIL_PATTERN.test(value.trim())
}

export function isValidPhone(value = '') {
  const trimmed = value.trim()
  if (!PHONE_PATTERN.test(trimmed)) return false
  const digits = trimmed.replace(/\D/g, '')
  return digits.length >= 8 && digits.length <= 15
}

export function validateContactForm(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'Veuillez indiquer votre nom.'
  } else if (values.name.trim().length < 2) {
    errors.name = 'Le nom doit contenir au moins 2 caractères.'
  }

  if (!values.email.trim()) {
    errors.email = 'Veuillez indiquer votre adresse email.'
  } else if (!isValidEmail(values.email)) {
    errors.email = 'Veuillez saisir une adresse email valide.'
  }

  if (values.phone.trim() && !isValidPhone(values.phone)) {
    errors.phone = 'Veuillez saisir un numéro de téléphone valide (8 à 15 chiffres).'
  }

  if (!values.subject.trim()) {
    errors.subject = 'Veuillez choisir un sujet.'
  }

  if (!values.message.trim()) {
    errors.message = 'Veuillez écrire votre message.'
  } else if (values.message.trim().length < 10) {
    errors.message = 'Le message doit contenir au moins 10 caractères.'
  }

  return errors
}
