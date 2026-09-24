import type { DefaultServerCellComponentProps } from 'payload'

/**
 * Remplace la cellule "titre" par défaut (nom/société/candidat) dans les vues liste des boîtes
 * de réception (Leads, CompanyRequests, JobApplications) : au lieu d'une colonne "Lu" séparée
 * affichant true/false, le statut lu/non-lu est indiqué implicitement par le style du titre
 * lui-même — gras et coloré si non lu, atténué sinon. Réutilisable sur n'importe quel champ
 * "titre" en pointant plusieurs collections vers ce même composant.
 */
export function TitleReadCell({
  cellData,
  rowData,
  link,
  linkURL,
  collectionSlug,
  viewType,
}: DefaultServerCellComponentProps) {
  const isRead = Boolean(rowData?.isRead)
  const text = cellData == null || cellData === '' ? '—' : String(cellData)

  const style: React.CSSProperties = {
    fontWeight: isRead ? 400 : 700,
    color: isRead ? 'var(--theme-elevation-450)' : 'var(--theme-text)',
  }

  // `linkURL` n'est fourni que si la collection définit un admin.formatDocURL personnalisé (ce
  // qui n'est le cas d'aucune de nos collections) — sinon il faut reconstruire l'URL nous-mêmes,
  // exactement comme le fait le DefaultCell natif de Payload, sans quoi la cellule perd son lien
  // cliquable vers la fiche.
  const href =
    link && rowData?.id != null
      ? linkURL || `/admin/collections/${collectionSlug}${viewType === 'trash' ? '/trash' : ''}/${encodeURIComponent(String(rowData.id))}`
      : null

  if (href) {
    return (
      <a href={href} style={style}>
        {text}
      </a>
    )
  }

  return <span style={style}>{text}</span>
}
