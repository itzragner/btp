import type { AdminViewServerProps } from 'payload'
import { DefaultTemplate } from '@payloadcms/next/templates'
import { redirect } from 'next/navigation'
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
export async function FavoritesView({ initPageResult, params, searchParams, viewActions }: AdminViewServerProps) {
  const { req } = initPageResult

  // Les vues admin personnalisées ne sont PAS protégées par défaut par Payload : sans ce
  // contrôle, /admin/favoris était accessible sans être connecté.
  if (!req.user) {
    redirect('/admin/login?redirect=%2Fadmin%2Ffavoris')
  }

  const payload = req.payload
  // Requêtes faites au nom de l'admin connecté, avec ses droits (pas d'overrideAccess).
  const asUser = { user: req.user, overrideAccess: false, sort: '-createdAt', limit: 100 } as const

  const [leadsRes, companyRes, applicationsRes, messagesRes] = await Promise.all([
    payload.find({ collection: 'leads', where: { isFavorite: { equals: true } }, ...asUser }),
    payload.find({ collection: 'company-requests', where: { isFavorite: { equals: true } }, ...asUser }),
    payload.find({ collection: 'job-applications', where: { isFavorite: { equals: true } }, ...asUser }),
    payload.find({ collection: 'chatbot-messages', where: { isFavorite: { equals: true } }, ...asUser }),
  ])

  const leads = leadsRes.docs as Lead[]
  const companyRequests = companyRes.docs as CompanyRequest[]
  const jobApplications = applicationsRes.docs as JobApplication[]
  const chatbotMessages = messagesRes.docs as ChatbotMessage[]

  // DefaultTemplate = le cadre standard de l'admin (menu latéral + barre du haut). Sans lui, une
  // vue personnalisée s'affiche seule, sans navigation.
  return (
    <DefaultTemplate
      i18n={req.i18n}
      locale={initPageResult.locale}
      params={params}
      payload={payload}
      permissions={initPageResult.permissions}
      req={req}
      searchParams={searchParams}
      user={req.user || undefined}
      // Boutons de la barre du haut (cloche, Tableau de bord) : admin.components.actions.
      viewActions={viewActions}
      // Copie plutôt que l'objet d'origine : même contournement que les vues natives de Payload
      // (erreur React 19 "Cannot assign to read only property" sinon).
      visibleEntities={{
        collections: initPageResult.visibleEntities?.collections,
        globals: initPageResult.visibleEntities?.globals,
      }}
    >
      <div style={{ padding: '24px var(--gutter-h, 60px) 40px', maxWidth: '960px' }}>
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
    </DefaultTemplate>
  )
}
