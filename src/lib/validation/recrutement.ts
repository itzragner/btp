import { z } from 'zod'

const phoneRegex = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/

/**
 * Taille max du CV joint à une candidature. Doit rester sous la limite de corps des Server
 * Actions (experimental.serverActions.bodySizeLimit dans next.config.ts, fixée à 6 Mo).
 */
export const MAX_RESUME_SIZE_MB = 5
export const MAX_RESUME_SIZE_BYTES = MAX_RESUME_SIZE_MB * 1024 * 1024

export const companyRequestSchema = z.object({
  companyName: z.string().min(2, { message: 'Veuillez renseigner la raison sociale.' }),
  contactName: z.string().min(2, { message: 'Veuillez renseigner le nom du responsable.' }),
  email: z.string().email({ message: 'Veuillez renseigner une adresse email valide.' }),
  phone: z.string().regex(phoneRegex, {
    message: 'Veuillez renseigner un numéro de téléphone français valide (ex: 06 12 34 56 78).',
  }),
  needType: z.enum([
    "Renfort d'équipe VRD",
    'Maçonnerie Gros Oeuvre',
    'Second Oeuvre & Finitions',
    'Encadrement & Chef de chantier',
    'Équipe complète clé en main',
  ]),
  headcount: z.enum(['1 personne', '2 à 5 personnes', '6 à 15 personnes', 'Plus de 15 personnes']),
  message: z.string().max(2000, { message: 'Le message ne peut pas dépasser 2000 caractères.' }).optional(),
  gdprConsent: z.boolean().refine((val) => val === true, {
    message: 'Vous devez accepter le traitement de vos données conformément à la politique de confidentialité.',
  }),
  faxNumber: z.string().optional(), // Honeypot
})

export type CompanyRequestFormData = z.infer<typeof companyRequestSchema>

export const jobApplicationSchema = z.object({
  fullName: z.string().min(2, { message: 'Veuillez renseigner votre nom complet.' }),
  email: z.string().email({ message: 'Veuillez renseigner une adresse email valide.' }),
  phone: z.string().regex(phoneRegex, {
    message: 'Veuillez renseigner un numéro de téléphone français valide (ex: 06 12 34 56 78).',
  }),
  jobTarget: z.string().optional(), // 'spontanee' ou l'id (string) d'une offre — voir src/app/actions/recruitment.ts
  experienceYears: z.enum(['Débutant / Apprenti', '1 à 3 ans', '3 à 5 ans', 'Plus de 5 ans']),
  message: z.string().max(2000, { message: 'Le message ne peut pas dépasser 2000 caractères.' }).optional(),
  gdprConsent: z.boolean().refine((val) => val === true, {
    message: 'Vous devez accepter le traitement de vos données conformément à la politique de confidentialité.',
  }),
  faxNumber: z.string().optional(), // Honeypot
})

export type JobApplicationFormData = z.infer<typeof jobApplicationSchema>
