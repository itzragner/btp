import { z } from 'zod'

const addressSchema = z.object({
  street: z.string().min(3, { message: 'Veuillez renseigner une adresse valide.' }),
  postalCode: z.string().min(4, { message: 'Code postal invalide.' }).max(10),
  city: z.string().min(2, { message: 'Veuillez renseigner une ville.' }),
  country: z.string().min(2).default('FR'),
})

export const checkoutFormSchema = z
  .object({
    name: z.string().min(2, { message: 'Veuillez renseigner votre nom complet.' }),
    email: z.string().email({ message: 'Veuillez renseigner une adresse email valide.' }),
    phone: z.string().regex(/^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/, {
      message: 'Veuillez renseigner un numéro de téléphone français valide (ex: 06 12 34 56 78).',
    }),
    shippingAddress: addressSchema,
    billingSameAsShipping: z.boolean(),
    billingAddress: addressSchema.partial().optional(),
    notes: z.string().max(1000).optional(),
    gdprConsent: z.boolean().refine((val) => val === true, {
      message: 'Vous devez accepter le traitement de vos données pour finaliser la commande.',
    }),
    faxNumber: z.string().optional(), // Honeypot
  })
  .refine(
    (data) =>
      data.billingSameAsShipping ||
      (data.billingAddress?.street && data.billingAddress?.postalCode && data.billingAddress?.city),
    {
      message: 'Veuillez renseigner une adresse de facturation complète.',
      path: ['billingAddress'],
    },
  )

export type CheckoutFormData = z.infer<typeof checkoutFormSchema>

export const cartItemSchema = z.object({
  productId: z.string().min(1),
  variantLabel: z.string().optional(),
  quantity: z.number().int().positive().max(50),
})

export const checkoutRequestSchema = z.object({
  items: z.array(cartItemSchema).min(1, { message: 'Votre panier est vide.' }),
  customer: checkoutFormSchema,
})

export type CheckoutRequestData = z.infer<typeof checkoutRequestSchema>
