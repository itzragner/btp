import type { Metadata } from 'next'
import { getOrganization, formatPhoneDisplay } from '@/lib/seo/organization'

export const metadata: Metadata = {
  title: 'Mentions Légales | GIC',
  description: 'Consultez les informations légales de Gestion Immobilière Consulting (GIC).',
}

// Cette page lit les Coordonnées de l'entreprise (Payload global "site-settings") via
// getOrganization() — sans revalidate, les champs légaux (SIRET, RCS, hébergeur...) modifiés
// dans /admin n'apparaîtraient jamais ici tant qu'un nouveau build ne serait pas déclenché.
// Même valeur que le reste du site marketing (layout.tsx, contact/page.tsx).
export const revalidate = 60

export default async function MentionsLegalesPage() {
  const organization = await getOrganization()

  return (
    <div className="py-16 md:py-24 bg-background">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-black text-secondary mb-8">
          Mentions Légales
        </h1>

        <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
          <section>
            <h2 className="text-lg font-bold text-secondary mb-2">1. Éditeur du site</h2>
            <p>
              En vertu de l'article 6 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique, il est précisé aux utilisateurs du site l'identité des différents intervenants dans le cadre de sa réalisation et de son suivi :
            </p>
            <p className="mt-2">
              <strong>Éditeur :</strong> {organization.legalName} ({organization.brandName})<br />
              <strong>Forme juridique :</strong> {organization.legalForm}, fondée en {organization.foundingYear}<br />
              <strong>Siège social :</strong> {organization.address.streetAddress}, {organization.address.postalCode} {organization.address.addressLocality}<br />
              <strong>SIRET :</strong> {organization.siret}<br />
              <strong>RCS :</strong> {organization.rcs.city} {organization.rcs.number}<br />
              <strong>Capital social :</strong> {organization.capitalSocial}<br />
              <strong>Téléphone :</strong> {formatPhoneDisplay(organization.telephone)}<br />
              <strong>Email :</strong> {organization.email}<br />
              <strong>Directeur de la publication :</strong> Le Directeur Général de {organization.brandName} — {organization.email}
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-secondary mb-2">2. Hébergement</h2>
            <p>
              Le site est hébergé de manière autonome dans un conteneur sur un serveur privé virtuel (VPS) sécurisé fourni par :<br />
              <strong>Hébergeur :</strong> {organization.hosting.providerName}<br />
              <strong>Adresse :</strong> {organization.hosting.providerAddress}<br />
              <strong>Téléphone :</strong> {organization.hosting.providerPhone}
              {organization.hosting.deploymentTool ? (
                <>
                  <br />
                  <strong>Gestion du déploiement :</strong> {organization.hosting.deploymentTool}
                </>
              ) : null}
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-secondary mb-2">3. Propriété intellectuelle</h2>
            <p>
              {organization.brandName} est propriétaire des droits de propriété intellectuelle ou détient les droits d'usage sur tous les éléments accessibles sur le site, notamment les textes, images, graphismes, logo, icônes.
            </p>
            <p className="mt-2">
              Toute reproduction, représentation, modification, publication, adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite, sauf autorisation écrite préalable de {organization.brandName}.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-secondary mb-2">4. Limitations de responsabilité</h2>
            <p>
              {organization.brandName} ne pourra être tenu responsable des dommages directs et indirects causés au matériel de l'utilisateur, lors de l'accès au site, et résultant soit de l'utilisation d'un matériel ne répondant pas aux spécifications indiquées, soit de l'apparition d'un bug ou d'une incompatibilité.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-secondary mb-2">5. Données personnelles</h2>
            <p>
              Le traitement des données personnelles collectées via ce site (formulaires de contact, de devis et de candidature) est décrit dans notre{' '}
              <a href="/politique-de-confidentialite" className="text-primary underline hover:text-primary/80 transition-colors">
                Politique de Confidentialité
              </a>
              , conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-secondary mb-2">6. Droit applicable</h2>
            <p>
              Les présentes mentions légales sont soumises au droit français. En cas de litige, et à défaut de résolution amiable, les tribunaux français seront seuls compétents.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
