import { getPayload } from 'payload'
import configPromise from '@payload-config'

const INBOX_COLLECTIONS = ['leads', 'company-requests', 'job-applications', 'chatbot-messages', 'orders'] as const

/**
 * Icône de notification en haut à droite de l'admin (à côté du compte), avec un badge du nombre
 * total d'éléments non lus toutes boîtes de réception confondues (devis, renfort, candidatures).
 * Clique → tableau de bord, qui détaille le compte par boîte (voir DashboardNotifications.tsx).
 */
export async function NotificationBell() {
  const payload = await getPayload({ config: configPromise })

  const counts = await Promise.all(
    INBOX_COLLECTIONS.map((slug) =>
      payload.count({ collection: slug, where: { isRead: { equals: false } } }),
    ),
  )
  const total = counts.reduce((sum, c) => sum + c.totalDocs, 0)

  return (
    <a
      href="/admin"
      title={total > 0 ? `${total} notification${total > 1 ? 's' : ''} non lue${total > 1 ? 's' : ''}` : 'Aucune nouvelle notification'}
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '32px',
        height: '32px',
        color: 'var(--theme-text)',
      }}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ width: '20px', height: '20px' }}
      >
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </svg>
      {total > 0 && (
        <span
          style={{
            position: 'absolute',
            top: '2px',
            right: '2px',
            background: 'var(--brand-vert-fonce, #345030)',
            color: '#fff',
            borderRadius: '999px',
            fontSize: '10px',
            lineHeight: 1,
            fontWeight: 700,
            minWidth: '15px',
            height: '15px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '0 3px',
          }}
        >
          {total > 9 ? '9+' : total}
        </span>
      )}
    </a>
  )
}
