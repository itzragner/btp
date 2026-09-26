/**
 * Logo GIC BTP (version négative, sur fond vert) affiché en bas à droite du menu latéral de
 * l'admin, à la même hauteur que les boutons paramètres/déconnexion (`.nav__controls`, en bas à
 * gauche). Ajouté via admin.components.afterNavLinks (payload.config.ts), au même titre que
 * FavoritesNavLink.tsx.
 *
 * Positionné en `position: absolute` plutôt qu'en flux normal : `.nav__controls` est rendu par
 * Payload lui-même (impossible d'y insérer ce logo comme élément flex voisin dans la même ligne),
 * donc on le sort du flux et on l'ancre au coin bas-droite de `aside.nav` — le seul ancêtre déjà
 * positionné (`position: sticky`, voir node_modules/@payloadcms/next .../Nav/index.js +
 * NavWrapper/index.js pour la hiérarchie exacte : aside.nav > div.nav__scroll > nav.nav__wrap,
 * ni nav__scroll ni nav__wrap n'ont de `position` définie). `right`/`bottom` réutilisent les
 * variables CSS `--nav-padding-inline-end`/`--nav-padding-block-end` que Payload définit déjà sur
 * `.nav`, pour retrouver exactement le même padding que celui qui cadre `.nav__controls`.
 */
export function SidebarLogo() {
  return (
    <div
      style={{
        position: 'absolute',
        right: 'var(--nav-padding-inline-end, 20px)',
        bottom: 'var(--nav-padding-block-end, 20px)',
        pointerEvents: 'none',
      }}
    >
      <img
        src="/logo-negative.png"
        alt="GIC BTP"
        style={{ height: '120px', width: 'auto', objectFit: 'contain', opacity: 0.95 }}
      />
    </div>
  )
}
