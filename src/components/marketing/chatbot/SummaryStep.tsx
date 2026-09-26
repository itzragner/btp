'use client'

import { Button } from '@/components/ui/button'
import {
  PROJECT_TYPE_LABELS,
  CLIENT_TYPE_LABELS,
  DEADLINE_LABELS,
  type ChatChoice,
  type CollectedAnswers,
} from '@/lib/chatbot/conversation-tree'

interface SummaryStepProps {
  answers: CollectedAnswers
  choices: ChatChoice[]
  onChoose: (choice: ChatChoice) => void
}

function Row({ label, value }: { label: string; value?: string }) {
  if (!value) return null
  return (
    <div className="flex justify-between gap-3 text-xs">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-semibold text-right text-foreground">{value}</span>
    </div>
  )
}

export function SummaryStep({ answers, choices, onChoose }: SummaryStepProps) {
  return (
    <div className="px-4 pb-4 space-y-3">
      <div className="rounded-xl border border-border bg-background p-3.5 space-y-2">
        <Row label="Projet" value={answers.projectType ? PROJECT_TYPE_LABELS[answers.projectType] : undefined} />
        <Row label="Vous êtes" value={answers.clientType ? CLIENT_TYPE_LABELS[answers.clientType] : undefined} />
        <Row label="Surface" value={answers.approximateSurface ? `${answers.approximateSurface} m²` : undefined} />
        <Row label="Budget" value={answers.budgetLabel} />
        <Row label="Localisation" value={answers.location} />
        <Row label="Délai souhaité" value={answers.desiredDeadline ? DEADLINE_LABELS[answers.desiredDeadline] : undefined} />
        <Row label="Nom" value={answers.name} />
        <Row label="Email" value={answers.email} />
        <Row label="Téléphone" value={answers.phone} />
      </div>
      <div className="flex flex-col gap-2">
        {choices.map((choice) => (
          <Button
            key={choice.label}
            type="button"
            variant={choice.next === 'submit' ? 'default' : 'outline'}
            size="sm"
            onClick={() => onChoose(choice)}
          >
            {choice.label}
          </Button>
        ))}
      </div>
    </div>
  )
}
