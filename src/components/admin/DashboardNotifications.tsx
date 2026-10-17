import { getPayload } from 'payload'
import configPromise from '@payload-config'

interface InboxSummary {
  label: string
  href: string
  count: number
}

/**
 * Bandeau de notification en haut du tableau de bord /admin, montrant le nombre d'éléments non
 * lus dans chaque "boîte de réception" (demandes de devis, demandes de renfort, candidatures).
 * Chaque collection expose un champ isRead (voir src/collections/hooks/markAsRead.ts) mis à jour
 * automatiquement à l'ouverture d'une fiche.
 */
export async function DashboardNotifications() {
  const payload = await getPayload({ config: configPromise })

  const inboxes: Array<{ slug: 'leads' | 'company-requests' | 'job-applications' | 'chatbot-messages' | 'orders'; label: string }> = [
    { slug: 'orders', label: 'nouvelle(s) commande(s)' },
    { slug: 'leads', label: 'demande(s) de devis' },
    { slug: 'company-requests', label: 'demande(s) de renfort' },
    { slug: 'job-applications', label: 'candidature(s)' },
    { slug: 'chatbot-messages', label: 'question(s) via chatbot' },
  ]

  const summaries: InboxSummary[] = await Promise.all(
    inboxes.map(async ({ slug, label }) => {
      const res = await payload.count({
        collection: slug,
        where: { isRead: { equals: false } },
      })
      return { label, href: `/admin/collections/${slug}?where[isRead][equals]=false`, count: res.totalDocs }
    }),
  )

  const totalUnread = summaries.reduce((sum, s) => sum + s.count, 0)

  if (totalUnread === 0) {
    return (
      <div
        style={{
          background: 'var(--theme-elevation-50)',
          border: '1px solid var(--theme-elevation-150)',
          borderRadius: 'var(--style-radius-m)',
          padding: '14px 18px',
          marginBottom: '24px',
          fontSize: '14px',
          color: 'var(--theme-elevation-600)',
        }}
      >
        Tout est lu — aucune nouvelle demande en attente.
      </div>
    )
  }

  return (
    <div
      style={{
        background: 'var(--brand-vert-fonce, #345030)',
        color: '#fff',
        borderRadius: 'var(--style-radius-m)',
        padding: '16px 20px',
        marginBottom: '24px',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '10px 24px',
      }}
    >
      <strong style={{ fontSize: '15px' }}>
        🔔 {totalUnread} nouvelle{totalUnread > 1 ? 's' : ''} notification{totalUnread > 1 ? 's' : ''}
      </strong>
      {summaries
        .filter((s) => s.count > 0)
        .map((s) => (
          <a
            key={s.href}
            href={s.href}
            style={{
              color: '#fff',
              textDecoration: 'underline',
              fontSize: '14px',
            }}
          >
            {s.count} {s.label}
          </a>
        ))}
    </div>
  )
}
