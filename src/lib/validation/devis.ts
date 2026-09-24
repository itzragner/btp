import { z } from 'zod'

export const quoteFormSchema = z.object({
  projectType: z.enum(['renovation', 'vrd']),
  clientType: z.enum(['particulier', 'professionnel', 'collectivite']),
  description: z.string().min(10, {
    message: 'Votre description doit comporter au moins 10 caractères.',
  }).max(2000, {
    message: 'Votre description ne peut pas dépasser 2000 caractères.',
  }),
  approximateSurface: z.preprocess(
    (val) => (val === '' ? undefined : Number(val)),
    z.number().positive({ message: 'La surface doit être supérieure à 0.' }).optional()
  ),
  location: z.string().min(2, {
    message: 'Veuillez renseigner votre ville ou code postal (min 2 caractères).',
  }),
  desiredDeadline: z.enum(['urgent', 'medium', 'long']),
  name: z.string().min(2, {
    message: 'Veuillez renseigner votre nom complet.',
  }),
  email: z.string().email({
    message: 'Veuillez renseigner une adresse email valide.',
  }),
  phone: z.string().regex(/^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/, {
    message: 'Veuillez renseigner un numéro de téléphone français valide (ex: 06 12 34 56 78).',
  }),
  gdprConsent: z.boolean().refine((val) => val === true, {
    message: 'Vous devez accepter le traitement de vos données conformément à la politique de confidentialité.',
  }),
  faxNumber: z.string().optional(), // Honeypot
})

export type QuoteFormData = z.infer<typeof quoteFormSchema>
