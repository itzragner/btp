'use server'

// import { headers } from 'next/headers' // Ré-activer avec le rate limiting ci-dessous.
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { quoteFormSchema, type QuoteFormData } from '@/lib/validation/devis'
// import { isRateLimited } from '@/lib/rate-limit' // Ré-activer avec le rate limiting ci-dessous.
import { sendEmail } from '@/lib/email/resend'
import { getGicNotificationEmailTemplate, getClientConfirmationEmailTemplate } from '@/lib/email/templates'
import { getOrganization } from '@/lib/seo/organization'
import { notificationRecipient } from '@/lib/email/recipient'

type LeadSource = 'website_form' | 'chatbot'

/**
 * Logique partagée par le formulaire /devis (submitLeadAction) et le chatbot
 * (submitChatbotLeadAction) — honeypot, validation, création du lead, envoi des emails. Extraite
 * ici pour que les deux points d'entrée passent par le même chemin de validation et par le même
 * `context: { skipMarkAsRead: true }` obligatoire (voir src/collections/hooks/markAsRead.ts),
 * tout en gardant `submitLeadAction` inchangée pour ne pas risquer de régression sur /devis.
 */
async function createLeadInternal(formData: QuoteFormData, source: LeadSource) {
  // 1. Honeypot check (anti-bot)
  if (formData.faxNumber && formData.faxNumber.trim() !== '') {
    console.log('Honeypot triggered, discarding submission silently.')
    return { success: true } // Return success to fool bots
  }

  // 2. Rate Limiting check (max 3 submissions per IP per hour)
  // Désactivé temporairement à la demande du client (2026-09-23) — décommenter pour réactiver.
  // const headersList = await headers()
  // const rawIp = headersList.get('x-forwarded-for') || '127.0.0.1'
  // const ip = rawIp.split(',')[0].trim()
  //
  // const isLimited = isRateLimited(ip, { limit: 3, windowMs: 3600000 })
  // if (isLimited) {
  //   return {
  //     success: false,
  //     error: 'Trop de demandes de devis. Veuillez réessayer dans une heure.',
  //   }
  // }

  // 3. Server-side validation
  const validation = quoteFormSchema.safeParse(formData)
  if (!validation.success) {
    return {
      success: false,
      error: 'Les données transmises sont incorrectes. Veuillez réviser le formulaire.',
    }
  }

  const data = validation.data

  try {
    // 4. Save to database via Payload CMS Local API
    const payload = await getPayload({ config: configPromise })
    await payload.create({
      collection: 'leads',
      data: {
        projectType: data.projectType,
        clientType: data.clientType,
        description: data.description,
        approximateSurface: data.approximateSurface || null,
        location: data.location,
        desiredDeadline: data.desiredDeadline,
        name: data.name,
        email: data.email,
        phone: data.phone,
        gdprConsent: data.gdprConsent,
        source,
      },
      // Empêche le hook afterRead (markAsReadOnView) de marquer ce lead comme "lu" dès sa
      // création — voir le commentaire dans src/collections/hooks/markAsRead.ts.
      context: { skipMarkAsRead: true },
    })

    // 5. Send Transactional Emails
    // A. Notification to GIC Team
    const notificationHtml = getGicNotificationEmailTemplate({
      name: data.name,
      email: data.email,
      phone: data.phone,
      projectType: data.projectType,
      clientType: data.clientType,
      description: data.description,
      location: data.location,
      desiredDeadline: data.desiredDeadline,
      approximateSurface: data.approximateSurface,
      sourceLabel: source === 'chatbot' ? 'du chatbot du site' : 'du formulaire du site web',
    })

    const company = await getOrganization()
    const adminEmail = notificationRecipient(company)
    await sendEmail({
      to: adminEmail,
      subject: `Nouveau devis (${data.projectType === 'renovation' ? 'Rénovation' : 'VRD'}) - ${data.name} - ${data.location}`,
      html: notificationHtml,
    })

    // B. Confirmation to Client
    const confirmationHtml = getClientConfirmationEmailTemplate({ company, 
      name: data.name,
      projectType: data.projectType,
    })

    await sendEmail({
      to: data.email,
      subject: `Votre demande de devis ${company.brandName} - ${data.projectType === 'renovation' ? 'Rénovation Intérieure' : 'Aménagements Extérieurs'}`,
      html: confirmationHtml,
    })

    return { success: true }
  } catch (error) {
    console.warn('Error submitting lead:', error)
    return {
      success: false,
      error: 'Une erreur technique est survenue lors de l\'enregistrement. Veuillez nous contacter par téléphone.',
    }
  }
}

export async function submitLeadAction(formData: QuoteFormData) {
  return createLeadInternal(formData, 'website_form')
}

export async function submitChatbotLeadAction(formData: QuoteFormData) {
  return createLeadInternal(formData, 'chatbot')
}
