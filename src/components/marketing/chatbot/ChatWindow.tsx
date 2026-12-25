'use client'

import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { MessageList } from './MessageList'
import { ChoiceButtons } from './ChoiceButtons'
import { FreeTextInput } from './FreeTextInput'
import { SummaryStep } from './SummaryStep'
import { SubmitStep } from './SubmitStep'
import type { UseChatConversation } from '@/lib/chatbot/useChatConversation'
import { useCompany } from '@/lib/company-context'

interface ChatWindowProps {
  chat: UseChatConversation
  onClose: () => void
  raised: boolean
}

export function ChatWindow({ chat, onClose, raised }: ChatWindowProps) {
  const { brandName } = useCompany()
  const { state, currentNode, choose, submitText, skipText, goto, reset, submitLead, submitCustomQuestion } = chat

  return (
    <div
      className={cn(
        'fixed z-40 flex flex-col bg-background border border-border shadow-2xl',
        'inset-x-0 bottom-0 h-[85vh] rounded-t-2xl',
        'sm:inset-x-auto sm:right-4 sm:w-[380px] sm:h-[min(70vh,600px)] sm:rounded-2xl',
        raised ? 'sm:bottom-44' : 'sm:bottom-24',
      )}
    >
      <div className="flex items-center justify-between rounded-t-2xl bg-primary text-primary-foreground px-4 py-3.5">
        <div>
          <p className="text-sm font-bold font-heading">Assistant {brandName}</p>
          <p className="text-[11px] text-primary-foreground/80">Réponse généralement immédiate</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer le chat"
          className="rounded-full p-1.5 hover:bg-primary-foreground/10 transition-colors"
        >
          <X className="size-4" />
        </button>
      </div>

      <MessageList messages={state.messages} />

      {currentNode.id === 'summary' && currentNode.choices && (
        <SummaryStep answers={state.answers} choices={currentNode.choices} onChoose={choose} />
      )}

      {currentNode.kind === 'choice' && currentNode.id !== 'summary' && currentNode.choices && (
        <ChoiceButtons choices={currentNode.choices} onChoose={choose} />
      )}

      {currentNode.kind === 'freeText' && currentNode.freeText && (
        <FreeTextInput config={currentNode.freeText} onSubmit={submitText} onSkip={skipText} />
      )}

      {currentNode.kind === 'submit' && (
        <SubmitStep
          status={state.submitStatus}
          error={state.submitError}
          onRetry={submitLead}
          onReset={reset}
          onBackToMenu={() => goto('welcome')}
        />
      )}

      {currentNode.kind === 'submitQuestion' && (
        <SubmitStep
          status={state.submitStatus}
          error={state.submitError}
          onRetry={submitCustomQuestion}
          onReset={reset}
          onBackToMenu={() => goto('faq_root')}
          successMessage="Question transmise avec succès !"
          successDetail="Notre équipe vous répondra directement par email sous 48h ouvrées."
          resetLabel="Poser une autre question"
        />
      )}
    </div>
  )
}
