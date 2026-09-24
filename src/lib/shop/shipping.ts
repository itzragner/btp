/**
 * Règle de calcul des frais de livraison (fonctionnalité générale, sans API transporteur).
 * Franco de port au-delà du seuil, sinon forfait par palier de poids total.
 */
const FREE_SHIPPING_THRESHOLD_CENTS = 15000 // 150 €
const RATE_TIERS: Array<{ maxWeightKg: number; priceCents: number }> = [
  { maxWeightKg: 5, priceCents: 590 },
  { maxWeightKg: 20, priceCents: 990 },
  { maxWeightKg: 50, priceCents: 1990 },
  { maxWeightKg: Infinity, priceCents: 3990 },
]

export function calculateShippingCost(totalWeightKg: number, subtotalCents: number): number {
  if (subtotalCents >= FREE_SHIPPING_THRESHOLD_CENTS) return 0

  const tier = RATE_TIERS.find((t) => totalWeightKg <= t.maxWeightKg)
  return tier ? tier.priceCents : RATE_TIERS[RATE_TIERS.length - 1].priceCents
}

export { FREE_SHIPPING_THRESHOLD_CENTS }
