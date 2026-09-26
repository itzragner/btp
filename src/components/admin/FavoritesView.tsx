import { getPayload } from 'payload'
import configPromise from '@payload-config'
import type { Lead, CompanyRequest, JobApplication, ChatbotMessage } from '@/payload-types'

function Section({
  title,
  emptyLabel,
  rows,
}: {
  title: string
  emptyLabel: string
  rows: Array<{ href: string; label: string; subtitle: string }>
}) {
  return (
    <div style={{ marginBottom: '32px' }}>
      <h2 style={{ fontSize: '17px', fontWeight: 700, marginBottom: '10px' }}>{title}</h2>
      {rows.length === 0 ? (
        <p style={{ color: 'var(--theme-elevation-450)', fontSize: '14px' }}>{emptyLabel}</p>
      ) : (
        <div
          style={{
            border: '1px solid var(--theme-elevation-150)',
            borderRadius: 'var(--style-radius-m)',
            overflow: 'hidden',
          }}
        >
          {rows.map((row, i) => (
            <a
              key={row.href}
              href={row.href}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderTop: i === 0 ? 'none' : '1px solid var(--theme-elevation-100)',
                color: 'var(--theme-text)',
                background: 'var(--theme-elevation-0)',
              }}
            >
              <span style={{ fontWeight: 600 }}>⭐ {row.label}</span>
              <span style={{ fontSize: '13px', color: 'var(--theme-elevation-450)' }}>{row.subtitle}</span>
            </a>
          ))}
        </div>
      )}
    </div>
  )
}

/**
 * Page dédiée /admin/favoris : rassemble tous les éléments marqués favoris (⭐) dans les trois
 * boîtes de réception, chacune dans sa propre section (les champs sont trop différents d'une
 * collection à l'autre pour un tableau unique). Enregistrée via admin.components.views dans
 * payload.config.ts ; le lien de navigation est ajouté par FavoritesNavLink.tsx.
 */
export async function FavoritesView() {
  const payload = await getPayload({ config: configPromise })

  const [leadsRes, companyRes, applicationsRes, messagesRes] = await Promise.all([
    payload.find({
      collection: 'leads',
      where: { isFavorite: { equals: true } },
      sort: '-createdAt',
      limit: 100,
    }),
    payload.find({
      collection: 'company-requests',
      where: { isFavorite: { equals: true } },
      sort: '-createdAt',
      limit: 100,
    }),
    payload.find({
      collection: 'job-applications',
      where: { isFavorite: { equals: true } },
      sort: '-createdAt',
      limit: 100,
    }),
    payload.find({
      collection: 'chatbot-messages',
      where: { isFavorite: { equals: true } },
      sort: '-createdAt',
      limit: 100,
    }),
  ])

  const leads = leadsRes.docs as Lead[]
  const companyRequests = companyRes.docs as CompanyRequest[]
  const jobApplications = applicationsRes.docs as JobApplication[]
  const chatbotMessages = messagesRes.docs as ChatbotMessage[]

  return (
    <div style={{ padding: '40px 32px', maxWidth: '900px' }}>
      <h1 style={{ fontSize: '26px', fontWeight: 700, marginBottom: '28px' }}>⭐ Favoris</h1>

      <Section
        title="Demandes de devis"
        emptyLabel="Aucune demande de devis en favori."
        rows={leads.map((doc) => ({
          href: `/admin/collections/leads/${doc.id}`,
          label: doc.name,
          subtitle: `${doc.location} · ${doc.projectType === 'renovation' ? 'Rénovation' : 'VRD'}`,
        }))}
      />

      <Section
        title="Demandes de renfort"
        emptyLabel="Aucune demande de renfort en favori."
        rows={companyRequests.map((doc) => ({
          href: `/admin/collections/company-requests/${doc.id}`,
          label: doc.companyName,
          subtitle: doc.needType,
        }))}
      />

      <Section
        title="Candidatures"
        emptyLabel="Aucune candidature en favori."
        rows={jobApplications.map((doc) => ({
          href: `/admin/collections/job-applications/${doc.id}`,
          label: doc.fullName,
          subtitle: doc.experienceYears,
        }))}
      />

      <Section
        title="Questions via chatbot"
        emptyLabel="Aucune question via chatbot en favori."
        rows={chatbotMessages.map((doc) => ({
          href: `/admin/collections/chatbot-messages/${doc.id}`,
          label: doc.email,
          subtitle: doc.question.length > 60 ? `${doc.question.slice(0, 60)}…` : doc.question,
        }))}
      />
    </div>
  )
}
