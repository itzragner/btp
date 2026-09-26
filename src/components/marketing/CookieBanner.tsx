'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false)

  useEffect(() => {
    const consent = localStorage.getItem('gic-cookie-consent')
    if (!consent) {
      setShowBanner(true)
    }
  }, [])

  const acceptAll = () => {
    localStorage.setItem('gic-cookie-consent', 'accepted')
    setShowBanner(false)
    // Informe le widget de chat (fixed bottom, comme ce bandeau) qu'il peut reprendre sa position
    // normale — voir ChatWidget.tsx.
    window.dispatchEvent(new Event('gic-cookie-consent-changed'))
  }

  const rejectAll = () => {
    localStorage.setItem('gic-cookie-consent', 'rejected')
    setShowBanner(false)
    window.dispatchEvent(new Event('gic-cookie-consent-changed'))
  }

  if (!showBanner) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border p-4 md:p-6 shadow-lg flex flex-col md:flex-row md:items-center md:justify-between gap-4">
      <div className="max-w-3xl">
        <p className="text-sm text-muted-foreground leading-relaxed">
          Nous utilisons des cookies essentiels au fonctionnement du site et de votre demande de devis. Pour en savoir plus sur la gestion de vos données et vos droits, consultez notre{' '}
          <Link href="/politique-de-confidentialite" className="text-primary underline hover:text-primary/80 transition-colors">
            Politique de Confidentialité
          </Link>
          .
        </p>
      </div>
      <div className="flex space-x-3 flex-shrink-0">
        <Button variant="outline" onClick={rejectAll} className="text-sm font-semibold">
          Refuser
        </Button>
        <Button onClick={acceptAll} className="text-sm font-semibold">
          Tout accepter
        </Button>
      </div>
    </div>
  )
}
