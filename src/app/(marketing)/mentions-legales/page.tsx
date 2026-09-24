import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Mentions Légales | GIC',
  description: 'Consultez les informations légales de Gestion Immobilière Consulting (GIC).',
}

export default function MentionsLegalesPage() {
  return (
    <div className="py-16 md:py-24 bg-background">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl sm:text-4xl font-black text-secondary mb-8">
          Mentions Légales
        </h1>
        
        <div className="space-y-6 text-sm text-slate-700 leading-relaxed">
          <section>
            <h2 className="text-lg font-bold text-secondary mb-2">1. Présentation du site</h2>
            <p>
              En vertu de l'article 6 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l'économie numérique, il est précisé aux utilisateurs du site l'identité des différents intervenants dans le cadre de sa réalisation et de son suivi :
            </p>
            <p className="mt-2">
              <strong>Propriétaire :</strong> Gestion Immobilière Consulting (GIC) BTP<br />
              Société par Actions Simplifiée (SAS) fondée en 2019 {"{{À VALIDER CLIENT}}"}.<br />
              <strong>Siège social :</strong> 123 Rue de l'Entreprise, 75000 Paris {"{{À VALIDER CLIENT}}"}<br />
              <strong>SIRET :</strong> 000 000 000 00000 {"{{À VALIDER CLIENT}}"}<br />
              <strong>Responsable publication :</strong> Directeur de GIC — contact@gic-consulting.fr
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-secondary mb-2">2. Hébergement</h2>
            <p>
              Le site est hébergé de manière autonome dans un conteneur conteneurisé sur un VPS Linux sécurisé fourni par :<br />
              <strong>Hébergeur du serveur VPS :</strong> Hostinger International Ltd. (Kaunas, Lituanie)<br />
              <strong>Gestion du déploiement :</strong> Coolify Open Source Engine
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-secondary mb-2">3. Propriété intellectuelle</h2>
            <p>
              GIC est propriétaire des droits de propriété intellectuelle ou détient les droits d'usage sur tous les éléments accessibles sur le site, notamment les textes, images, graphismes, logo, icônes.
            </p>
            <p className="mt-2">
              Toute reproduction, représentation, modification, publication, adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite, sauf autorisation écrite préalable de GIC.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-secondary mb-2">4. Limitations de responsabilité</h2>
            <p>
              GIC ne pourra être tenu responsable des dommages directs et indirects causés au matériel de l'utilisateur, lors de l'accès au site, et résultant soit de l'utilisation d'un matériel ne répondant pas aux spécifications indiquées, soit de l'apparition d'un bug ou d'une incompatibilité.
            </p>
          </section>
        </div>
      </div>
    </div>
  )
}
