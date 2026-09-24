'use server'

// import { headers } from 'next/headers' // Ré-activer avec le rate limiting ci-dessous.
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { quoteFormSchema, type QuoteFormData } from '@/lib/validation/devis'
// import { isRateLimited } from '@/lib/rate-limit' // Ré-activer avec le rate limiting ci-dessous.
import { sendEmail } from '@/lib/email/resend'
import { getGicNotificationEmailTemplate, getClientConfirmationEmailTemplate } from '@/lib/email/templates'

export async function submitLeadAction(formData: QuoteFormData) {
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
        source: 'website_form',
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
    })

    const adminEmail = process.env.EMAIL_TO_NOTIFICATION || 'leads@gic-consulting.fr'
    await sendEmail({
      to: adminEmail,
      subject: `Nouveau devis (${data.projectType === 'renovation' ? 'Rénovation' : 'VRD'}) - ${data.name} - ${data.location}`,
      html: notificationHtml,
    })

    // B. Confirmation to Client
    const confirmationHtml = getClientConfirmationEmailTemplate({
      name: data.name,
      projectType: data.projectType,
    })

    await sendEmail({
      to: data.email,
      subject: `Votre demande de devis GIC BTP - ${data.projectType === 'renovation' ? 'Rénovation Intérieure' : 'Aménagements Extérieurs'}`,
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
