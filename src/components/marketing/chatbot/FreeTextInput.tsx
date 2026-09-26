'use client'

import { useState, type FormEvent } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Send } from 'lucide-react'
import type { FreeTextConfig } from '@/lib/chatbot/conversation-tree'

interface FreeTextInputProps {
  config: FreeTextConfig
  onSubmit: (value: string) => void
  onSkip: () => void
}

export function FreeTextInput({ config, onSubmit, onSkip }: FreeTextInputProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (value.trim() === '' && config.optional) {
      onSkip()
      return
    }
    const validationError = config.validate ? config.validate(value) : null
    if (validationError) {
      setError(validationError)
      return
    }
    onSubmit(value.trim())
    setValue('')
    setError(null)
  }

  return (
    <form onSubmit={handleSubmit} className="px-4 pb-4 space-y-2">
      {config.multiline ? (
        <Textarea
          autoFocus
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={config.placeholder}
          className="min-h-20 text-sm"
        />
      ) : (
        <Input
          autoFocus
          type={config.inputType || 'text'}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={config.placeholder}
        />
      )}
      {error && <p className="text-xs text-destructive">{error}</p>}
      <div className="flex items-center gap-2">
        <Button type="submit" size="sm" className="gap-1.5">
          <Send className="size-3.5" />
          Envoyer
        </Button>
        {config.optional && (
          <Button type="button" size="sm" variant="ghost" onClick={onSkip}>
            Passer cette étape
          </Button>
        )}
      </div>
    </form>
  )
}
