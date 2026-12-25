/**
 * Valeurs et fonctions pures sans dépendance serveur (pas d'import Payload) — sûres à importer
 * depuis un Client Component. `getOrganization()` (dans ./organization) importe Payload et ne
 * doit donc jamais être importé depuis un fichier avec 'use client'.
 */

/** URL publique du site, config de déploiement (variable d'environnement). */
export const SITE_URL = process.env.NEXT_PUBLIC_SERVER_URL || 'https://www.gic-consulting.fr'

/** Lien « discuter sur WhatsApp » à partir d'un numéro au format international. */
export function whatsappUrl(number: string): string {
  return `https://wa.me/${number.replace(/\D/g, '')}`
}

/** Formate un numéro au format international (+33...) en affichage français "0X XX XX XX XX". */
export function formatPhoneDisplay(telephone: string): string {
  const digits = telephone.replace(/^\+33/, '0').replace(/\D/g, '')
  return digits.replace(/(\d{2})(?=\d)/g, '$1 ').trim()
}
