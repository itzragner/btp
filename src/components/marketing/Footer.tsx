import Link from 'next/link'
import { getOrganization, formatPhoneDisplay, whatsappUrl } from '@/lib/seo/organization'
import { SOCIAL_ICONS, SOCIAL_LABELS, LinkIcon } from '@/components/icons/SocialIcons'

export default async function Footer() {
  const organization = await getOrganization()
  const currentYear = new Date().getFullYear()

  const entreprise = [
    { name: 'Accueil', href: '/' },
    { name: 'Nos Réalisations', href: '/realisations' },
    { name: 'Recrutement', href: '/recrutement' },
    ...(organization.shopEnabled ? [{ name: 'Boutique Matériaux', href: '/boutique' }] : []),
    { name: 'Demande de Devis', href: '/devis' },
    { name: 'À Propos', href: '/a-propos' },
  ]

  return (
    <footer className="relative bg-[#1c2419] text-white border-t border-white/10 pt-16 pb-12 overflow-hidden">
      {/* Blueprint pattern overlay */}
      <div className="absolute inset-0 -z-10 gic-blueprint opacity-[0.05] pointer-events-none" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 pb-16 border-b border-white/10">
          {/* Col 1: Brand & Tagline */}
          <div className="space-y-6">
            <Link href="/" className="inline-block">
              <img
                src="/logo-negative.png"
                alt="GIC CONSTRUCTIONS - Bâtiment Travaux Publics"
                className="h-20 sm:h-24 w-auto object-contain"
              />
            </Link>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm font-medium">
              {organization.brandName} — Construire, rénover et aménager les espaces de demain. Expertise BTP, voirie et aménagement en Île-de-France depuis 2019.
            </p>
            <div className="flex items-center gap-4 pt-2">
              {organization.socialLinks.map((link, i) => {
                const Icon = SOCIAL_ICONS[link.platform] || LinkIcon
                return (
                  <a
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${organization.brandName} sur ${SOCIAL_LABELS[link.platform] || 'un réseau social'}`}
                    className="h-9 w-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:bg-[#345030] hover:border-[#719363] transition-all"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Col 2: Expertises */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-[#9cbf8c] mb-5">
              Nos Expertises
            </h3>
            <ul className="space-y-3 text-sm">
              {organization.activities.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-slate-300 hover:text-[#9cbf8c] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Entreprise */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-[#9cbf8c] mb-5">
              Entreprise
            </h3>
            <ul className="space-y-3 text-sm">
              {entreprise.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="text-slate-300 hover:text-[#9cbf8c] transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Horaires */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-[0.25em] text-[#9cbf8c] mb-5">
              Contact & Informations
            </h3>
            <div className="space-y-3 text-sm text-slate-300">
              {organization.address.streetAddress && (
                <p>
                  <strong className="text-white block font-semibold">Siège social :</strong>
                  {organization.address.streetAddress}<br />
                  {organization.address.postalCode} {organization.address.addressLocality}
                </p>
              )}
              {organization.serviceArea && (
                <p>
                  <strong className="text-white block font-semibold">Zone d&apos;intervention :</strong>
                  {organization.serviceArea}
                </p>
              )}
              {organization.telephone && (
                <p>
                  <strong className="text-white block font-semibold">Téléphone :</strong>
                  <a
                    href={`tel:${organization.telephone}`}
                    className="text-[#9cbf8c] font-bold hover:underline"
                  >
                    {formatPhoneDisplay(organization.telephone)}
                  </a>
                </p>
              )}
              {organization.whatsapp && (
                <p>
                  <strong className="text-white block font-semibold">WhatsApp :</strong>
                  <a
                    href={whatsappUrl(organization.whatsapp)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {formatPhoneDisplay(organization.whatsapp)}
                  </a>
                </p>
              )}
              {organization.email && (
                <p>
                  <strong className="text-white block font-semibold">Email :</strong>
                  <a
                    href={`mailto:${organization.email}`}
                    className="hover:text-white transition-colors"
                  >
                    {organization.email}
                  </a>
                </p>
              )}
              <div className="pt-2 text-xs text-slate-400 space-y-1">
                {organization.openingHoursRows.map((row, i) => (
                  <p key={i}>
                    {row.schedule}
                    {row.note && <><br />{row.note}</>}
                  </p>
                ))}
                <p className="text-[#9cbf8c] font-semibold">✓ Garantie décennale & Assurance RC</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {currentYear} {organization.legalName}. Tous droits réservés.</p>
          <div className="flex items-center gap-6">
            <Link
              href="/mentions-legales"
              className="hover:text-slate-200 transition-colors"
            >
              Mentions Légales
            </Link>
            <Link
              href="/politique-de-confidentialite"
              className="hover:text-slate-200 transition-colors"
            >
              Politique de Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
