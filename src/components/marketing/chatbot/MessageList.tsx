'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'
import type { ChatMessage } from '@/lib/chatbot/useChatConversation'

export function MessageList({ messages }: { messages: ChatMessage[] }) {
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages.length])

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
      {messages.map((message) => (
        <div key={message.id} className={cn('flex', message.role === 'user' ? 'justify-end' : 'justify-start')}>
          <div
            className={cn(
              'max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line',
              message.role === 'user'
                ? 'bg-primary text-primary-foreground rounded-br-sm'
                : 'bg-accent text-accent-foreground rounded-bl-sm',
            )}
          >
            {message.text}
          </div>
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  )
}
