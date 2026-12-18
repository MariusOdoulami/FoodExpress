/**
 * Frais de livraison par zone (FCFA).
 * Le prix de la livraison dépend de la zone de destination.
 */
export const deliveryZones = [
  { id: 'cotonou-centre', label: 'Cotonou — Centre', fee: 1000 },
  { id: 'akpakpa', label: 'Cotonou — Akpakpa', fee: 1200 },
  { id: 'cadjehoun-fidjrosse', label: 'Cotonou — Cadjèhoun / Fidjrossè', fee: 1500 },
  { id: 'godomey', label: 'Abomey-Calavi — Godomey', fee: 1800 },
  { id: 'abomey-calavi', label: 'Abomey-Calavi — Centre', fee: 2000 },
]

export const DEFAULT_DELIVERY_ZONE_ID = 'cotonou-centre'

export function getDeliveryZone(zoneId) {
  return deliveryZones.find((zone) => zone.id === zoneId) ?? null
}

export function getDeliveryFee(zoneId) {
  return getDeliveryZone(zoneId)?.fee ?? null
}
