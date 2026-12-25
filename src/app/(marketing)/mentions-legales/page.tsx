import PageHero from '@/components/marketing/PageHero'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { VISUALS } from '@/lib/visuals'
import { getOrganization, formatPhoneDisplay } from '@/lib/seo/organization'
import type { Metadata } from 'next'

export async function generateMetadata(): Promise<Metadata> {
  const { legalName, brandName } = await getOrganization()
  return {
    title: `Mentions Légales — ${brandName}`,
    description: `Consultez les informations légales et juridiques de ${legalName}.`,
  }
}

// Cette page lit les Coordonnées de l'entreprise (Payload global "site-settings") via
// getOrganization() — sans revalidate, les champs légaux (SIRET, RCS, hébergeur...) modifiés
// dans /admin n'apparaîtraient jamais ici tant qu'un nouveau build ne serait pas déclenché.
// Même valeur que le reste du site marketing (layout.tsx, contact/page.tsx).
export const revalidate = 60

export default async function MentionsLegalesPage() {
  const organization = await getOrganization()
  const { address, rcs, insurance, hosting, telephone } = organization
  const headOffice = [address.streetAddress, `${address.postalCode} ${address.addressLocality}`.trim()]
    .filter(Boolean)
    .join(', ')

  // Une ligne dont la valeur est vide (non renseignée dans /admin) n'est pas affichée.
  const editorLines: Array<[string, string]> = [
    ['Nom commercial', organization.brandName],
    ['Raison sociale', organization.legalName],
    ['Forme juridique', organization.legalForm],
    ['Capital social', organization.capitalSocial],
    ['SIREN / RCS', rcs.number && `${rcs.number} R.C.S. ${rcs.city}`],
    ['SIRET', organization.siret],
    ['TVA intracommunautaire', organization.vatNumber],
    ['Code APE', organization.apeCode],
    ['Siège social', headOffice],
    ['Téléphone', telephone && formatPhoneDisplay(telephone)],
    ['Email', organization.email],
    ['Directeur de la publication', organization.publicationDirector],
    ['Début d’activité', organization.activityStart],
    [
      'Assurance décennale et RC professionnelle',
      insurance.insurer && [insurance.insurer, insurance.policyNumber && `police n° ${insurance.policyNumber}`].filter(Boolean).join(', '),
    ],
  ]
  const hostingLines: Array<[string, string]> = [
    ['Hébergeur', hosting.providerName],
    ['Adresse', hosting.providerAddress],
    ['Téléphone', hosting.providerPhone],
    ['Gestion du déploiement', hosting.deploymentTool],
  ]

  return (
    <div className="flex flex-col w-full bg-white text-[#3C3C3B]">
      <PageHero
        compact
        eyebrow="Informations Juridiques"
        title="Mentions Légales"
        description="Conditions d’utilisation et mentions réglementaires du site officiel GIC."
        image={VISUALS.legal.hero.src}
        imageAlt="Mentions Légales GIC"
        breadcrumbs={<Breadcrumbs items={[{ label: 'Mentions Légales' }]} />}
      />

      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10 text-sm leading-relaxed text-slate-700">
          <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <h2 className="text-xl font-bold font-heading text-[#3C3C3B]">1. Éditeur du site</h2>
            <p>
              En vertu de l&apos;article 6 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l&apos;économie numérique, il est précisé aux utilisateurs du site l&apos;identité des différents intervenants dans le cadre de sa réalisation et de son suivi :
            </p>
            <div className="pt-2 space-y-1 font-medium text-[#3C3C3B]">
              {editorLines.map(([label, value]) =>
                value ? (
                  <p key={label}><strong>{label} :</strong> {value}</p>
                ) : null
              )}
            </div>
          </div>

          <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <h2 className="text-xl font-bold font-heading text-[#3C3C3B]">2. Hébergement & Sécurité</h2>
            <p>
              Le site est hébergé de manière autonome dans un conteneur sur un serveur privé virtuel (VPS) sécurisé fourni par :
            </p>
            <div className="pt-1 space-y-1 text-slate-800 font-medium">
              {hostingLines.map(([label, value]) =>
                value ? (
                  <p key={label}><strong>{label} :</strong> {value}</p>
                ) : null
              )}
            </div>
          </div>

          <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <h2 className="text-xl font-bold font-heading text-[#3C3C3B]">3. Propriété intellectuelle</h2>
            <p>
              {organization.brandName} est propriétaire des droits de propriété intellectuelle ou détient les droits d&apos;usage sur tous les éléments accessibles sur le site, notamment les textes, images, graphismes, logo, icônes.
            </p>
            <p>
              Toute reproduction, représentation, modification, publication, adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite, sauf autorisation écrite préalable de {organization.brandName}.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <h2 className="text-xl font-bold font-heading text-[#3C3C3B]">4. Limitations de responsabilité</h2>
            <p>
              {organization.brandName} ne pourra être tenu responsable des dommages directs et indirects causés au matériel de l&apos;utilisateur, lors de l&apos;accès au site, et résultant soit de l&apos;utilisation d&apos;un matériel ne répondant pas aux spécifications indiquées, soit de l&apos;apparition d&apos;un bug ou d&apos;une incompatibilité.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <h2 className="text-xl font-bold font-heading text-[#3C3C3B]">5. Données personnelles</h2>
            <p>
              Le traitement des données personnelles collectées via ce site (formulaires de contact, de devis et de candidature) est décrit dans notre{' '}
              <a href="/politique-de-confidentialite" className="text-[#345030] font-semibold underline hover:text-[#719363] transition-colors">
                Politique de Confidentialité
              </a>
              , conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <h2 className="text-xl font-bold font-heading text-[#3C3C3B]">6. Droit applicable</h2>
            <p>
              Les présentes mentions légales sont soumises au droit français. En cas de litige, et à défaut de résolution amiable, les tribunaux français seront seuls compétents.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
