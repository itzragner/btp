import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Politique de Confidentialité | GIC',
  description: 'Consultez notre charte de protection des données personnelles et d\'utilisation des cookies.',
}

export default function PolitiqueConfidentialitePage() {
  return (
    <div className="py-16 md:py-24 bg-background">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-black text-secondary mb-8">
          Politique de Confidentialité
        </h1>

        <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
          <p>
            Chez Gestion Immobilière Consulting (GIC), nous accordons une importance primordiale à la protection de vos données personnelles et à votre vie privée. La présente politique décrit comment nous collectons, traitons et conservons vos informations lorsque vous utilisez notre site internet.
          </p>

          <section>
            <h2 className="text-lg font-bold text-secondary mb-2">1. Collecte des données personnelles</h2>
            <p>
              Nous collectons des informations personnelles lorsque vous soumettez volontairement notre formulaire de demande de devis, ou lorsque vous passez commande sur notre boutique en ligne.
            </p>
            <p className="mt-3 font-semibold">Demande de devis :</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Votre identité (Nom complet)</li>
              <li>Vos coordonnées de contact (Email, Numéro de téléphone)</li>
              <li>Les détails techniques de votre chantier (Pôle d&apos;activité, Type de client, Localisation, Descriptif du projet, Surface, Délai souhaité)</li>
            </ul>
            <p className="mt-3 font-semibold">Commande boutique :</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Votre identité et vos coordonnées (Nom complet, Email, Numéro de téléphone)</li>
              <li>Votre adresse de livraison et, si différente, votre adresse de facturation</li>
              <li>Le détail de votre commande (articles, quantités, montants)</li>
            </ul>
            <p className="mt-2">
              Les données bancaires ne sont ni collectées ni stockées par GIC : le paiement est traité directement par notre prestataire de paiement sécurisé (Stripe), qui applique ses propres garanties de confidentialité.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-secondary mb-2">2. Utilisation des données</h2>
            <p>
              Les données collectées sont utilisées exclusivement pour :
            </p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>L'établissement et le chiffrage de votre devis personnalisé.</li>
              <li>La prise de contact par un chargé d'affaires GIC pour préciser le besoin technique.</li>
              <li>Le suivi commercial de votre dossier.</li>
              <li>Le traitement, la préparation et la livraison de vos commandes boutique.</li>
              <li>La gestion du service après-vente lié à vos commandes.</li>
            </ul>
            <p className="mt-2 font-semibold">
              Aucune donnée personnelle n'est vendue, louée ou cédée à des tiers, hormis nos prestataires techniques strictement nécessaires (paiement, livraison).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-secondary mb-2">3. Durée de conservation des données</h2>
            <p>
              Si votre demande de devis n'aboutit pas à la signature d'un contrat de travaux, vos données personnelles sont supprimées ou archivées de manière anonyme sous un délai de <strong>3 ans maximum</strong> à compter de leur réception, conformément aux recommandations de la CNIL.
            </p>
            <p className="mt-2">
              Les données liées à une commande boutique (identité, adresses, détail de commande) sont conservées pendant la durée nécessaire à son traitement, puis archivées jusqu&apos;à <strong>10 ans</strong> conformément aux obligations légales de conservation des documents commerciaux et comptables (article L123-22 du Code de commerce).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-secondary mb-2">4. Vos droits (RGPD)</h2>
            <p>
              Conformément à la réglementation européenne sur la protection des données (RGPD), vous disposez d'un droit d'accès, de rectification, de portabilité et de suppression de vos données personnelles.
            </p>
            <p className="mt-2">
              Pour exercer vos droits, il vous suffit de nous envoyer un email à l'adresse suivante : <strong>contact@gic-consulting.fr</strong> en indiquant votre nom et le sujet de votre demande.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-secondary mb-2">5. Cookies & traceurs</h2>
            <p>
              Notre site utilise des cookies de fonctionnement essentiels et aucun outil de suivi publicitaire ou analytique intrusif n'est activé sans votre consentement exprès préalable.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
