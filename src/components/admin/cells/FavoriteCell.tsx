import type { DefaultServerCellComponentProps } from 'payload'

/** Affiche une étoile au lieu de true/false pour le champ isFavorite dans les vues liste. */
export function FavoriteCell({ cellData }: DefaultServerCellComponentProps) {
  if (!cellData) return null
  return <span style={{ fontSize: '15px' }}>⭐</span>
}
