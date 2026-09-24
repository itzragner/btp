/**
 * Lien vers /admin/favoris dans le menu latéral. Une vue admin personnalisée (FavoritesView.tsx)
 * n'apparaît pas automatiquement dans la nav — contrairement aux collections/globals — donc on
 * l'ajoute explicitement ici via admin.components.afterNavLinks.
 */
export function FavoritesNavLink() {
  return (
    <div style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid rgba(255,255,255,0.12)' }}>
      <a href="/admin/favoris" className="nav__link">
        <span className="nav__link-label">⭐ Favoris</span>
      </a>
    </div>
  )
}
