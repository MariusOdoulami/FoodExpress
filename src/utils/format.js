const numberFormatter = new Intl.NumberFormat('fr-FR', {
  maximumFractionDigits: 0,
})

/**
 * Formate un montant en FCFA : 9000 → "9 000 FCFA".
 * @param {number} value
 * @returns {string}
 */
export function formatPrice(value) {
  const amount = Number.isFinite(Number(value)) ? Number(value) : 0
  return `${numberFormatter.format(amount)} FCFA`
}
