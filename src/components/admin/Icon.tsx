import { GicIcon } from '@/components/ui/GicLogo'

/**
 * Remplace l'icône Payload par défaut par le monogramme GIC, en haut à gauche de l'admin
 * (fil d'Ariane .step-nav__home, un slot de 18x18px — trop petit pour un logo horizontal ou
 * vertical avec texte, d'où le brandmark seul).
 *
 * Ce slot vit dans .app-header, dont le fond suit le thème Payload (clair par défaut, sombre si
 * l'utilisateur bascule le thème depuis le menu compte) — PAS le fond vert fixe de .nav. On
 * affiche donc les deux variantes du monogramme et on bascule au CSS selon data-theme (voir
 * admin-theme.css), plutôt qu'un choix figé qui serait invisible dans l'un des deux thèmes.
 */
export function Icon() {
  return (
    <div
      className="gic-admin-icon"
      style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
    >
      <GicIcon className="h-6 w-auto gic-admin-icon--positive" />
      <GicIcon negative className="h-6 w-auto gic-admin-icon--negative" />
    </div>
  )
}
