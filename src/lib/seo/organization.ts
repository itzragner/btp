import { cache } from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { SITE_URL } from './site-info'

// Ré-exportés pour la commodité des Server Components (import unique depuis ce fichier).
// ⚠️ Ne jamais importer ce module ('organization.ts') depuis un fichier 'use client' : il
// charge le SDK Payload complet. Les Client Components doivent importer '@/lib/seo/site-info'.
export { SITE_URL, formatPhoneDisplay } from './site-info'

export interface OpeningHoursRow {
  label: string
  schedule: string
  note?: string | null
}

export type SocialPlatform = 'instagram' | 'facebook' | 'pinterest' | 'linkedin' | 'youtube' | 'tiktok' | 'x' | 'other'

export interface SocialLink {
  platform: SocialPlatform
  url: string
}

/**
 * Valeurs de secours si le Global Payload "site-settings" n'a pas encore été rempli ou si la
 * base de données est injoignable — reprennent exactement les anciens placeholders en dur.
 */
const FALLBACK: {
  legalName: string
  brandName: string
  legalForm: string
  foundingYear: number
  siret: string
  rcs: { number: string; city: string }
  capitalSocial: string
  telephone: string
  email: string
  address: { streetAddress: string; addressLocality: string; postalCode: string; addressCountry: string }
  hosting: { providerName: string; providerAddress: string; providerPhone: string; deploymentTool: string }
  socialLinks: SocialLink[]
  openingHoursRows: OpeningHoursRow[]
} = {
  legalName: 'Gestion Immobilière Consulting (GIC)',
  brandName: 'GIC BTP',
  legalForm: 'SAS (Société par Actions Simplifiée)',
  foundingYear: 2019,
  siret: '000 000 000 00000 {{À VALIDER CLIENT}}',
  rcs: { number: '{{À VALIDER CLIENT}}', city: 'Paris {{À VALIDER CLIENT}}' },
  capitalSocial: '{{À VALIDER CLIENT}} €',
  telephone: '+33100000000',
  email: 'contact@gic-consulting.fr',
  address: {
    streetAddress: "Paris & Île-de-France",
    addressLocality: 'Paris',
    postalCode: '75000',
    addressCountry: 'FR',
  },
  hosting: {
    providerName: 'Hostinger International Ltd.',
    providerAddress: '{{À VALIDER CLIENT}}',
    providerPhone: '{{À VALIDER CLIENT}}',
    deploymentTool: 'Coolify (Open Source)',
  },
  socialLinks: [
    { platform: 'instagram', url: 'https://www.instagram.com/gic_btp/' },
    { platform: 'facebook', url: 'https://www.facebook.com/gicbtp/' },
    { platform: 'pinterest', url: 'https://www.pinterest.com/gicbtp/' },
  ],
  openingHoursRows: [
    {
      label: 'Bureaux administratifs',
      schedule: 'Lundi - Vendredi : 8h00 - 18h00',
      note: 'Fermé le week-end et jours fériés.',
    },
  ],
}

// Utilisée pour les données structurées JSON-LD (schema.org OpeningHoursSpecification), format
// figé distinct des lignes affichées (openingHoursRows, éditables depuis /admin).
const OPENING_HOURS = {
  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  opens: '08:00',
  closes: '18:00',
} as const

export interface Organization {
  legalName: string
  brandName: string
  legalForm: string
  url: string
  telephone: string
  email: string
  foundingYear: number
  siret: string
  rcs: { number: string; city: string }
  capitalSocial: string
  address: {
    streetAddress: string
    addressLocality: string
    postalCode: string
    addressCountry: string
  }
  hosting: { providerName: string; providerAddress: string; providerPhone: string; deploymentTool: string }
  openingHours: typeof OPENING_HOURS
  openingHoursRows: OpeningHoursRow[]
  socialLinks: SocialLink[]
}

/**
 * Coordonnées de l'entreprise, éditables depuis /admin → Globals → Coordonnées de l'entreprise.
 * Mise en cache par requête (React `cache`) : plusieurs appels dans le même rendu (layout + page)
 * ne déclenchent qu'une seule lecture en base. Réservé aux Server Components — les Client
 * Components qui en ont besoin (ex: Header) le reçoivent en props depuis leur parent serveur.
 */
export const getOrganization = cache(async (): Promise<Organization> => {
  let settings: Partial<{
    legalName: string
    brandName: string
    legalForm: string
    foundingYear: number
    siret: string
    rcs: { number: string; city: string }
    capitalSocial: string
    telephone: string
    email: string
    address: { street: string; postalCode: string; city: string; country: string }
    hosting: { providerName: string; providerAddress: string; providerPhone: string; deploymentTool?: string | null }
    socialLinks: Array<{ platform: SocialPlatform; url: string }> | null
    openingHours: Array<{ label: string; schedule: string; note?: string | null }> | null
  }> = {}

  try {
    const payload = await getPayload({ config: configPromise })
    settings = await payload.findGlobal({ slug: 'site-settings' })
  } catch (error) {
    console.warn('Failed to fetch site settings from Payload, using fallback values:', error)
  }

  return {
    legalName: settings.legalName || FALLBACK.legalName,
    brandName: settings.brandName || FALLBACK.brandName,
    legalForm: settings.legalForm || FALLBACK.legalForm,
    url: SITE_URL,
    telephone: settings.telephone || FALLBACK.telephone,
    email: settings.email || FALLBACK.email,
    foundingYear: settings.foundingYear || FALLBACK.foundingYear,
    siret: settings.siret || FALLBACK.siret,
    rcs: {
      number: settings.rcs?.number || FALLBACK.rcs.number,
      city: settings.rcs?.city || FALLBACK.rcs.city,
    },
    capitalSocial: settings.capitalSocial || FALLBACK.capitalSocial,
    address: {
      streetAddress: settings.address?.street || FALLBACK.address.streetAddress,
      addressLocality: settings.address?.city || FALLBACK.address.addressLocality,
      postalCode: settings.address?.postalCode || FALLBACK.address.postalCode,
      addressCountry: settings.address?.country || FALLBACK.address.addressCountry,
    },
    hosting: {
      providerName: settings.hosting?.providerName || FALLBACK.hosting.providerName,
      providerAddress: settings.hosting?.providerAddress || FALLBACK.hosting.providerAddress,
      providerPhone: settings.hosting?.providerPhone || FALLBACK.hosting.providerPhone,
      // Champ optionnel : vidé dans /admin => ligne masquée. Le fallback ne sert que si le global
      // n'a jamais été lu (base injoignable).
      deploymentTool: settings.hosting
        ? settings.hosting.deploymentTool || ''
        : FALLBACK.hosting.deploymentTool,
    },
    openingHours: OPENING_HOURS,
    openingHoursRows:
      settings.openingHours && settings.openingHours.length > 0
        ? settings.openingHours.map((row) => ({
            label: row.label,
            schedule: row.schedule,
            note: row.note,
          }))
        : FALLBACK.openingHoursRows,
    socialLinks:
      settings.socialLinks && settings.socialLinks.length > 0
        ? settings.socialLinks.map((link) => ({ platform: link.platform, url: link.url }))
        : FALLBACK.socialLinks,
  }
})
