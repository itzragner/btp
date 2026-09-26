import { z } from 'zod'

export const chatbotMessageSchema = z.object({
  question: z.string().min(5, { message: 'Veuillez préciser votre question (5 caractères minimum).' }).max(1000, {
    message: 'Votre question ne peut pas dépasser 1000 caractères.',
  }),
  email: z.string().email({ message: 'Veuillez renseigner une adresse email valide.' }),
})

export type ChatbotMessageFormData = z.infer<typeof chatbotMessageSchema>
