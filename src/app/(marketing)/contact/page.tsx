import Link from 'next/link'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import type { Metadata } from 'next'
import JsonLd from '@/components/seo/JsonLd'
import { getOrganization, formatPhoneDisplay } from '@/lib/seo/organization'

// Sans ceci, cette page est figée en statique au moment du build : les coordonnées éditées
// depuis /admin après coup (email, adresse...) n'y apparaissent jamais.
export const revalidate = 60

export const metadata: Metadata = {
  title: 'Contactez GIC BTP - Rénovation & Extérieurs | GIC',
  description: 'Prenez contact avec Gestion Immobilière Consulting (GIC) pour toutes vos questions générales. Pour les demandes de chiffrage, utilisez notre formulaire de devis.',
}

export default async function ContactPage() {
  const organization = await getOrganization()
  const localBusinessJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    name: organization.legalName,
    '@id': `${organization.url}/#organization`,
    url: organization.url,
    telephone: organization.telephone,
    email: organization.email,
    priceRange: '€€',
    address: {
      '@type': 'PostalAddress',
      streetAddress: organization.address.streetAddress,
      addressLocality: organization.address.addressLocality,
      postalCode: organization.address.postalCode,
      addressCountry: organization.address.addressCountry,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: organization.openingHours.dayOfWeek,
      opens: organization.openingHours.opens,
      closes: organization.openingHours.closes,
    },
  }

  return (
    <div className="py-16 md:py-24 bg-background">
      <JsonLd data={localBusinessJsonLd} />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-sm font-bold uppercase tracking-wider text-primary">Contact</span>
          <h1 className="text-4xl sm:text-5xl font-black text-secondary mt-2 mb-6">
            Nous Contacter
          </h1>
          <p className="text-lg text-muted-foreground">
            Vous avez une question sur nos chantiers, nos services ou souhaitez convenir d'un rendez-vous général ? Retrouvez toutes nos coordonnées ci-dessous.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Card 1: Coordonnées */}
          <div className="bg-card border border-border rounded-xl p-8 flex flex-col justify-between shadow-sm">
            <div>
              <h2 className="text-xl font-bold text-secondary mb-6">Nos Coordonnées</h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <Phone className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">Téléphone</p>
                    <a href={`tel:${organization.telephone}`} className="text-base font-bold text-secondary hover:text-primary transition-colors">{formatPhoneDisplay(organization.telephone)}</a>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Mail className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">Email</p>
                    <a href={`mailto:${organization.email}`} className="text-base font-bold text-secondary hover:text-primary transition-colors">{organization.email}</a>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <MapPin className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">Adresse du Siège</p>
                    <p className="text-base font-bold text-secondary leading-snug">
                      {organization.address.streetAddress}, {organization.address.postalCode} {organization.address.addressLocality}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Horaires */}
          <div className="bg-card border border-border rounded-xl p-8 flex flex-col justify-between shadow-sm">
            <div>
              <h2 className="text-xl font-bold text-secondary mb-6">Nos Horaires</h2>
              <div className="space-y-6">
                {organization.openingHoursRows.map((row, i) => (
                  <div key={i} className="flex items-start space-x-4">
                    <Clock className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                    <div>
                      <p className="text-xs text-muted-foreground uppercase font-semibold">{row.label}</p>
                      <p className="text-base font-bold text-secondary leading-snug">{row.schedule}</p>
                      {row.note && <p className="text-sm text-muted-foreground mt-1">{row.note}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Card 3: Redirection Devis */}
          <div className="bg-slate-50 border border-primary/20 rounded-xl p-8 flex flex-col justify-between shadow-sm">
            <div>
              <h2 className="text-xl font-bold text-secondary mb-4">Demande de Devis</h2>
              <p className="text-sm text-slate-600 mb-6 leading-relaxed">
                Afin de traiter votre projet de rénovation ou de terrassement dans les meilleures conditions, nous vous invitons à remplir notre formulaire de devis détaillé.
              </p>
              <p className="text-xs text-slate-500 mb-6">
                ✓ Enregistrement direct dans notre CRM commercial<br />
                ✓ Précision de la surface et du budget en m²<br />
                ✓ Réponse sous 48h ouvrées
              </p>
            </div>
            <Link
              href="/devis"
              className={cn(buttonVariants({ size: 'lg' }), "w-full font-semibold text-center")}
            >
              Remplir la demande de devis
            </Link>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-16 bg-slate-100 border border-border rounded-xl h-80 flex flex-col items-center justify-center p-6 text-center">
          <MapPin className="h-10 w-10 text-slate-400 mb-3" />
          <h3 className="text-lg font-bold text-secondary">Notre zone d'intervention</h3>
          <p className="text-sm text-muted-foreground max-w-md mt-2">
            Nous intervenons sur l'ensemble de la région Île-de-France (Paris, Hauts-de-Seine, Seine-Saint-Denis, Val-de-Marne, Seine-et-Marne, Yvelines, Essonne, Val-d'Oise).
          </p>
        </div>

      </div>
    </div>
  )
}
