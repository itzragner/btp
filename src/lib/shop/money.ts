/** Les prix sont stockés en centimes (nombre entier) dans Payload pour éviter les erreurs d'arrondi. */
export function formatPrice(cents: number): string {
  return (cents / 100).toLocaleString('fr-FR', {
    style: 'currency',
    currency: 'EUR',
  })
}
