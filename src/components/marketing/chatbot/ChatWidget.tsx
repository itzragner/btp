'use client'

import { useEffect, useMemo, useState } from 'react'
import { ChatBubbleButton } from './ChatBubbleButton'
import { ChatWindow } from './ChatWindow'
import { useChatConversation } from '@/lib/chatbot/useChatConversation'
import type { ChatbotContentData } from '@/lib/chatbot/getChatbotContent'
import { formatOpeningHours, type OpeningHoursLine } from '@/lib/chatbot/conversation-tree'
import { formatPhoneDisplay } from '@/lib/seo/site-info'
import { useCompany } from '@/lib/company-context'

interface ChatWidgetProps {
  openingHours: OpeningHoursLine[]
  content: ChatbotContentData
}

/**
 * Widget de chat flottant, monté une fois dans le layout marketing (voir CookieBanner, même
 * famille de composant "flottant global"). Décale sa position verticale tant que le bandeau
 * cookies (CookieBanner.tsx, fixed bottom-0 pleine largeur, z-50) est affiché, pour ne jamais le
 * chevaucher — voir l'écoute de l'événement "gic-cookie-consent-changed" ci-dessous.
 */
export default function ChatWidget({ openingHours, content }: ChatWidgetProps) {
  const { legalName, brandName, telephone, email } = useCompany()
  const [open, setOpen] = useState(false)
  const [cookieBannerVisible, setCookieBannerVisible] = useState(false)

  useEffect(() => {
    const checkConsent = () => {
      try {
        setCookieBannerVisible(!localStorage.getItem('gic-cookie-consent'))
      } catch {
        setCookieBannerVisible(false)
      }
    }
    checkConsent()
    window.addEventListener('gic-cookie-consent-changed', checkConsent)
    return () => window.removeEventListener('gic-cookie-consent-changed', checkConsent)
  }, [])

  const hoursText = useMemo(() => formatOpeningHours(openingHours), [openingHours])
  // Même affichage que le header ("01 23 45 67 89") plutôt que le format international brut.
  const chat = useChatConversation({ legalName, brandName, telephone: formatPhoneDisplay(telephone), email, openingHours: hoursText }, content)

  useEffect(() => {
    if (chat.state.submitStatus !== 'idle') return
    if (chat.currentNode.kind === 'submit') {
      chat.submitLead()
    } else if (chat.currentNode.kind === 'submitQuestion') {
      chat.submitCustomQuestion()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chat.currentNode.id, chat.state.submitStatus])

  return (
    <>
      <ChatBubbleButton open={open} onToggle={() => setOpen((v) => !v)} raised={cookieBannerVisible} />
      {open && <ChatWindow chat={chat} onClose={() => setOpen(false)} raised={cookieBannerVisible} />}
    </>
  )
}
