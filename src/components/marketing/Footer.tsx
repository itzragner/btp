import Link from 'next/link'
import { getOrganization, formatPhoneDisplay } from '@/lib/seo/organization'
import { SOCIAL_ICONS, SOCIAL_LABELS, LinkIcon } from '@/components/icons/SocialIcons'
import GicLogo from '@/components/ui/GicLogo'

export default async function Footer() {
  const organization = await getOrganization()
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Accueil', href: '/' },
    { name: 'À Propos', href: '/a-propos' },
    { name: 'Nos Réalisations', href: '/realisations' },
    { name: 'Recrutement', href: '/recrutement' },
    { name: 'Boutique', href: '/boutique' },
    { name: 'Contact', href: '/contact' },
    { name: 'Demande de Devis', href: '/devis' },
  ]

  const services = [
    { name: 'Rénovation Intérieure', href: '/renovation-interieure' },
    { name: 'Second Œuvre', href: '/renovation-interieure#second-oeuvre' },
    { name: 'Isolation Thermique', href: '/renovation-interieure#isolation' },
    { name: 'VRD & Terrassement', href: '/vrd-amenagements-exterieurs#vrd' },
    { name: 'Aménagements Paysagers', href: '/vrd-amenagements-exterieurs#paysager' },
  ]

  return (
    <footer className="relative bg-[#345030] text-white mt-16 sm:mt-24 pt-8 sm:pt-12">
      {/* Argile.ai Style Angled Roof Peak Top Background Shape */}
      <div className="absolute top-0 left-0 right-0 -translate-y-[99%] overflow-hidden leading-none pointer-events-none z-20">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-16 sm:h-24 md:h-32 text-[#345030] fill-current"
          preserveAspectRatio="none"
        >
          <path d="M0,120 L0,50 L520,0 L1440,75 L1440,120 Z" />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16 relative z-10">
        {/* 5-Column Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-8 xl:gap-10 items-start">
          {/* Col 1: Logo & Social Icons */}
          <div className="space-y-6 text-left">
            <Link href="/" className="inline-block">
              <GicLogo
                variant="vertical"
                negative
                className="h-28 sm:h-32 w-auto object-contain object-left transition-transform duration-200 hover:scale-[1.02]"
              />
            </Link>

            <div className="flex items-center gap-4 pt-1">
              {organization.socialLinks.map((link, i) => {
                const Icon = SOCIAL_ICONS[link.platform] || LinkIcon
                return (
                  <a
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`GIC BTP sur ${SOCIAL_LABELS[link.platform] || 'un réseau social'}`}
                    className="text-white/90 hover:text-white transition-colors"
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Col 2: Siège social & Contact */}
          <div className="text-left">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase mb-4">Siège social</h3>
            <div className="text-sm text-white/90 space-y-3.5">
              <p>
                {organization.address.streetAddress}<br />
                {organization.address.postalCode} {organization.address.addressLocality}
              </p>
              <div>
                <strong className="block text-white font-semibold mb-0.5">Téléphone :</strong>
                <a href={`tel:${organization.telephone}`} className="text-white/90 hover:text-white hover:underline transition-colors">{formatPhoneDisplay(organization.telephone)}</a>
              </div>
              <div>
                <strong className="block text-white font-semibold mb-0.5">Email :</strong>
                <a href={`mailto:${organization.email}`} className="text-white/90 hover:text-white hover:underline transition-colors">{organization.email}</a>
              </div>
            </div>
          </div>

          {/* Col 3: Entreprise Links */}
          <div className="text-left">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase mb-4">Entreprise</h3>
            <ul className="space-y-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-white/90 hover:text-white hover:underline transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Services BTP */}
          <div className="text-left">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase mb-4">Services BTP</h3>
            <ul className="space-y-2.5 text-sm">
              {services.map((link) => (
                <li key={link.name}>
                  <Link href={link.href} className="text-white/90 hover:text-white hover:underline transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5: Horaires & Engagements */}
          <div className="text-left">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase mb-4">Horaires d&apos;ouverture</h3>
            <ul className="space-y-2.5 text-sm text-white/90">
              {organization.openingHoursRows.map((row, i) => (
                <li key={i}>
                  {row.schedule}
                  {row.note && <><br />{row.note}</>}
                </li>
              ))}
              <li className="pt-4 text-white font-semibold flex items-center gap-1.5">
                <span>✓</span> Garantie Décennale
              </li>
              <li className="text-white font-semibold flex items-center gap-1.5">
                <span>✓</span> Devis Gratuit Rapide
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 border-t border-slate-700/80 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/80">
            &copy; {currentYear} Gestion Immobilière Consulting (GIC). Tous droits réservés.
          </p>
          <div className="flex space-x-6">
            <Link href="/mentions-legales" className="text-xs text-white/80 hover:text-white transition-colors">
              Mentions Légales
            </Link>
            <Link href="/politique-de-confidentialite" className="text-xs text-white/80 hover:text-white transition-colors">
              Politique de Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
