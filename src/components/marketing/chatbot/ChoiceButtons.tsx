'use client'

import { Button } from '@/components/ui/button'
import type { ChatChoice } from '@/lib/chatbot/conversation-tree'

export function ChoiceButtons({ choices, onChoose }: { choices: ChatChoice[]; onChoose: (choice: ChatChoice) => void }) {
  return (
    <div className="flex flex-col gap-2 px-4 pb-4">
      {choices.map((choice) => (
        <Button
          key={choice.label}
          type="button"
          variant="outline"
          size="sm"
          className="justify-start text-left h-auto py-2.5 whitespace-normal"
          onClick={() => onChoose(choice)}
        >
          {choice.label}
        </Button>
      ))}
    </div>
  )
}
