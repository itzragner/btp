'use client'

import { usePathname } from 'next/navigation'

/**
 * Bouton "Tableau de bord" dans la barre du haut de l'admin (à côté de la cloche), visible sur
 * toutes les pages — y compris menu latéral replié — pour revenir en un clic à /admin. Masqué
 * quand on y est déjà.
 */
export function DashboardButton() {
  const pathname = usePathname()
  if (pathname === '/admin' || pathname === '/admin/') return null

  return (
    <a
      href="/admin"
      title="Revenir au tableau de bord"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '6px',
        height: '32px',
        padding: '0 12px',
        borderRadius: '999px',
        border: '1px solid var(--theme-elevation-150)',
        background: 'var(--theme-elevation-50)',
        color: 'var(--theme-text)',
        fontSize: '13px',
        fontWeight: 600,
        textDecoration: 'none',
        whiteSpace: 'nowrap',
      }}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ width: '16px', height: '16px' }}
        aria-hidden="true"
      >
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M5 9.5V21h14V9.5" />
        <path d="M10 21v-6h4v6" />
      </svg>
      Tableau de bord
    </a>
  )
}
