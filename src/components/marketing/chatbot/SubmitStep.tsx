'use client'

import { Button } from '@/components/ui/button'
import { Loader2, CheckCircle2, XCircle } from 'lucide-react'

interface SubmitStepProps {
  status: 'idle' | 'pending' | 'success' | 'error'
  error?: string
  onRetry: () => void
  onReset: () => void
  onBackToMenu: () => void
  successMessage?: string
  successDetail?: string
  resetLabel?: string
}

export function SubmitStep({
  status,
  error,
  onRetry,
  onReset,
  onBackToMenu,
  successMessage = 'Demande transmise avec succès !',
  successDetail = 'Un email de confirmation vient de vous être envoyé. Notre équipe vous recontactera sous 48h ouvrées.',
  resetLabel = 'Nouvelle demande',
}: SubmitStepProps) {
  if (status === 'success') {
    return (
      <div className="px-4 pb-4">
        <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-center space-y-2">
          <CheckCircle2 className="size-8 text-primary mx-auto" />
          <p className="text-sm font-semibold text-foreground">{successMessage}</p>
          <p className="text-xs text-muted-foreground">{successDetail}</p>
          <Button type="button" size="sm" variant="outline" onClick={onReset} className="mt-1">
            {resetLabel}
          </Button>
        </div>
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div className="px-4 pb-4">
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-center space-y-2">
          <XCircle className="size-8 text-destructive mx-auto" />
          <p className="text-sm font-semibold text-foreground">{error || 'Une erreur est survenue.'}</p>
          <div className="flex justify-center gap-2 mt-1">
            <Button type="button" size="sm" onClick={onRetry}>
              Réessayer
            </Button>
            <Button type="button" size="sm" variant="outline" onClick={onBackToMenu}>
              Retour au menu
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="px-4 pb-4 flex items-center justify-center gap-2 text-sm text-muted-foreground py-2">
      <Loader2 className="size-4 animate-spin" />
      Envoi en cours...
    </div>
  )
}
