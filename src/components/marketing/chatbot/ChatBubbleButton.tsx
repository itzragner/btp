'use client'

import { useCompany } from '@/lib/company-context'

import { MessageCircle, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ChatBubbleButtonProps {
  open: boolean
  onToggle: () => void
  raised: boolean
}

export function ChatBubbleButton({ open, onToggle, raised }: ChatBubbleButtonProps) {
  const { brandName } = useCompany()
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={open ? 'Fermer le chat' : `Ouvrir l'assistant ${brandName}`}
      className={cn(
        'fixed right-4 sm:right-6 z-40 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30 transition-all duration-300 hover:bg-secondary hover:scale-105 active:scale-95',
        raised ? 'bottom-24 md:bottom-28' : 'bottom-6',
      )}
    >
      {open ? <X className="size-6" /> : <MessageCircle className="size-6" />}
    </button>
  )
}
