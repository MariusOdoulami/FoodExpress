/**
 * Normalise un texte pour la recherche : minuscules, sans accent ni espace superflu.
 */
export function normalizeText(value = '') {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}
