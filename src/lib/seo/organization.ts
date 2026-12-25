import { cache } from 'react'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { SITE_URL } from './site-info'
import type { SiteSetting } from '@/payload-types'

// Ré-exportés pour la commodité des Server Components (import unique depuis ce fichier).
// ⚠️ Ne jamais importer ce module ('organization.ts') depuis un fichier 'use client' : il
// charge le SDK Payload complet. Les Client Components doivent importer '@/lib/seo/site-info'.
export { SITE_URL, formatPhoneDisplay, whatsappUrl } from './site-info'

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
  whatsapp: string
  email: string
  serviceArea: string
  foundingYear: number | null
  activityStart: string
  siret: string
  rcs: { number: string; city: string }
  vatNumber: string
  apeCode: string
  capitalSocial: string
  publicationDirector: string
  insurance: { insurer: string; policyNumber: string }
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
  activities: Array<{ label: string; href: string }>
  shopEnabled: boolean
}

/**
 * Coordonnées de l'entreprise, éditables depuis /admin → Globals → Coordonnées de l'entreprise.
 * Aucune valeur de secours : un champ vide (ou une base injoignable) donne une chaîne vide, et
 * l'affichage correspondant est masqué.
 * Mise en cache par requête (React `cache`) : plusieurs appels dans le même rendu (layout + page)
 * ne déclenchent qu'une seule lecture en base. Réservé aux Server Components — les Client
 * Components passent par `useCompany()` (@/lib/company-context).
 */
export const getOrganization = cache(async (): Promise<Organization> => {
  let settings: Partial<SiteSetting> = {}

  try {
    const payload = await getPayload({ config: configPromise })
    settings = await payload.findGlobal({ slug: 'site-settings' })
  } catch (error) {
    console.warn('Failed to fetch site settings from Payload:', error)
  }

  return {
    legalName: settings.legalName || '',
    brandName: settings.brandName || '',
    legalForm: settings.legalForm || '',
    url: SITE_URL,
    telephone: settings.telephone || '',
    whatsapp: settings.whatsapp || '',
    email: settings.email || '',
    serviceArea: settings.serviceArea || '',
    foundingYear: settings.foundingYear || null,
    activityStart: settings.activityStart || '',
    siret: settings.siret || '',
    rcs: { number: settings.rcs?.number || '', city: settings.rcs?.city || '' },
    vatNumber: settings.vatNumber || '',
    apeCode: settings.apeCode || '',
    capitalSocial: settings.capitalSocial || '',
    publicationDirector: settings.publicationDirector || '',
    insurance: {
      insurer: settings.insurance?.insurer || '',
      policyNumber: settings.insurance?.policyNumber || '',
    },
    address: {
      streetAddress: settings.address?.street || '',
      addressLocality: settings.address?.city || '',
      postalCode: settings.address?.postalCode || '',
      addressCountry: settings.address?.country || '',
    },
    hosting: {
      providerName: settings.hosting?.providerName || '',
      providerAddress: settings.hosting?.providerAddress || '',
      providerPhone: settings.hosting?.providerPhone || '',
      deploymentTool: settings.hosting?.deploymentTool || '',
    },
    openingHours: OPENING_HOURS,
    openingHoursRows: (settings.openingHours || []).map((row) => ({
      label: row.label,
      schedule: row.schedule,
      note: row.note,
    })),
    socialLinks: (settings.socialLinks || []).map((link) => ({ platform: link.platform, url: link.url })),
    activities: (settings.activities || []).map((a) => ({ label: a.label, href: a.href })),
    shopEnabled: Boolean(settings.shopEnabled),
  }
})
