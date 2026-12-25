import PageHero from '@/components/marketing/PageHero'
import Breadcrumbs from '@/components/seo/Breadcrumbs'
import { VISUALS } from '@/lib/visuals'
import type { Metadata } from 'next'
import { getOrganization } from '@/lib/seo/organization'

export const metadata: Metadata = {
  title: 'Politique de Confidentialité — GIC Constructions',
  description: 'Consultez notre charte de protection des données personnelles et d\'utilisation des cookies (RGPD).',
}

export const revalidate = 60

export default async function PolitiqueConfidentialitePage() {
  const { legalName, email } = await getOrganization()
  return (
    <div className="flex flex-col w-full bg-white text-[#3C3C3B]">
      <PageHero
        compact
        eyebrow="Protection des Données (RGPD)"
        title="Politique de Confidentialité"
        description="Charte d’utilisation de vos données personnelles et garanties de confidentialité."
        image={VISUALS.legal.hero.src}
        imageAlt="Politique de Confidentialité GIC"
        breadcrumbs={<Breadcrumbs items={[{ label: 'Politique de Confidentialité' }]} />}
      />

      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10 text-sm leading-relaxed text-slate-700">
          <p className="text-base text-slate-600">
            Chez {legalName}, nous accordons une importance primordiale à la protection de vos données personnelles et à votre vie privée. La présente politique décrit comment nous collectons, traitons et conservons vos informations lorsque vous utilisez notre site internet.
          </p>

          <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <h2 className="text-xl font-bold font-heading text-[#3C3C3B]">1. Collecte des données personnelles</h2>
            <p>
              Nous collectons des informations personnelles lorsque vous soumettez volontairement notre formulaire de demande de devis, ou lorsque vous passez commande sur notre boutique en ligne.
            </p>
            <p className="font-bold text-[#3C3C3B]">Demande de devis :</p>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li>Votre identité (Nom complet)</li>
              <li>Vos coordonnées de contact (Email, Numéro de téléphone)</li>
              <li>Les détails techniques de votre chantier (Pôle d&apos;activité, Type de client, Localisation, Descriptif du projet, Surface, Délai souhaité)</li>
            </ul>
            <p className="font-bold text-[#3C3C3B] pt-2">Commande boutique :</p>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li>Votre identité et vos coordonnées (Nom complet, Email, Numéro de téléphone)</li>
              <li>Votre adresse de livraison et de facturation</li>
              <li>Le détail de votre commande (articles, quantités, montants)</li>
            </ul>
            <p className="text-xs text-slate-500 pt-2">
              Les données bancaires ne sont ni collectées ni stockées par GIC : le paiement est traité directement par notre prestataire de paiement sécurisé (Stripe), qui applique ses propres garanties de sécurité.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <h2 className="text-xl font-bold font-heading text-[#3C3C3B]">2. Utilisation des données</h2>
            <p>
              Les données collectées sont utilisées exclusivement pour :
            </p>
            <ul className="list-disc pl-5 space-y-1 text-slate-600">
              <li>L&apos;établissement et le chiffrage de votre devis personnalisé.</li>
              <li>La prise de contact par un chargé d&apos;affaires GIC pour préciser le besoin technique.</li>
              <li>Le suivi commercial de votre dossier.</li>
              <li>Le traitement, la préparation et la livraison de vos commandes boutique.</li>
              <li>La gestion du service après-vente lié à vos commandes.</li>
            </ul>
            <p className="font-bold text-[#345030] pt-2">
              Aucune donnée personnelle n&apos;est vendue, louée ou cédée à des tiers.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <h2 className="text-xl font-bold font-heading text-[#3C3C3B]">3. Durée de conservation des données</h2>
            <p>
              Si votre demande de devis n&apos;aboutit pas à la signature d&apos;un contrat de travaux, vos données personnelles sont supprimées ou archivées de manière anonyme sous un délai de <strong>3 ans maximum</strong> à compter de leur réception, conformément aux recommandations de la CNIL.
            </p>
            <p>
              Les données liées à une commande boutique sont conservées pendant la durée nécessaire à son traitement, puis archivées jusqu&apos;à <strong>10 ans</strong> conformément aux obligations légales de conservation comptable (article L123-22 du Code de commerce).
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <h2 className="text-xl font-bold font-heading text-[#3C3C3B]">4. Vos droits (RGPD)</h2>
            <p>
              Conformément à la réglementation européenne sur la protection des données (RGPD), vous disposez d&apos;un droit d&apos;accès, de rectification, de portabilité et de suppression de vos données personnelles.
            </p>
            <p>
              Pour exercer vos droits, contactez-nous par email : <strong>{email}</strong>.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
            <h2 className="text-xl font-bold font-heading text-[#3C3C3B]">5. Cookies & traceurs</h2>
            <p>
              Notre site utilise des cookies de fonctionnement essentiels. Aucun outil de suivi publicitaire ou analytique intrusif n&apos;est activé sans votre consentement préalable.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
