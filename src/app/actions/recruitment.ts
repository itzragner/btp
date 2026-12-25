'use server'

// import { headers } from 'next/headers' // Ré-activer avec le rate limiting ci-dessous.
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import {
  companyRequestSchema,
  jobApplicationSchema,
  MAX_RESUME_SIZE_BYTES,
  MAX_RESUME_SIZE_MB,
  type CompanyRequestFormData,
  type JobApplicationFormData,
} from '@/lib/validation/recrutement'
// import { isRateLimited } from '@/lib/rate-limit' // Ré-activer avec le rate limiting ci-dessous.
import { sendEmail } from '@/lib/email/resend'
import {
  getCompanyRequestNotificationTemplate,
  getCompanyRequestConfirmationTemplate,
  getJobApplicationNotificationTemplate,
  getJobApplicationConfirmationTemplate,
} from '@/lib/email/templates'
import { getOrganization } from '@/lib/seo/organization'
import { notificationRecipient } from '@/lib/email/recipient'

// Rate limiting désactivé temporairement à la demande du client (2026-09-23) — décommenter pour
// réactiver (ici et les deux appels à checkRateLimit() ci-dessous).
// async function checkRateLimit(limit = 3) {
//   const headersList = await headers()
//   const rawIp = headersList.get('x-forwarded-for') || '127.0.0.1'
//   const ip = rawIp.split(',')[0].trim()
//   return isRateLimited(ip, { limit, windowMs: 3600000 })
// }

export async function submitCompanyRequestAction(formData: CompanyRequestFormData) {
  if (formData.faxNumber && formData.faxNumber.trim() !== '') {
    console.log('Honeypot triggered, discarding submission silently.')
    return { success: true }
  }

  // if (await checkRateLimit()) {
  //   return { success: false, error: 'Trop de demandes. Veuillez réessayer dans une heure.' }
  // }

  const validation = companyRequestSchema.safeParse(formData)
  if (!validation.success) {
    return { success: false, error: 'Les données transmises sont incorrectes. Veuillez réviser le formulaire.' }
  }

  const data = validation.data

  try {
    const payload = await getPayload({ config: configPromise })
    await payload.create({
      collection: 'company-requests',
      data: {
        status: 'new',
        companyName: data.companyName,
        contactName: data.contactName,
        email: data.email,
        phone: data.phone,
        needType: data.needType,
        headcount: data.headcount,
        message: data.message,
        gdprConsent: data.gdprConsent,
      },
      // Empêche le hook afterRead (markAsReadOnView) de marquer cette demande comme "lue" dès sa
      // création — voir le commentaire dans src/collections/hooks/markAsRead.ts.
      context: { skipMarkAsRead: true },
    })

    const company = await getOrganization()
    const adminEmail = notificationRecipient(company)
    await sendEmail({
      to: adminEmail,
      subject: `Nouvelle demande de renfort - ${data.companyName}`,
      html: getCompanyRequestNotificationTemplate(data),
    })

    await sendEmail({
      to: data.email,
      subject: `Votre demande de renfort ${company.brandName}`,
      html: getCompanyRequestConfirmationTemplate({ company, contactName: data.contactName }),
    })

    return { success: true }
  } catch (error) {
    console.warn('Error submitting company request:', error)
    return {
      success: false,
      error: 'Une erreur technique est survenue lors de l\'enregistrement. Veuillez nous contacter par téléphone.',
    }
  }
}

export async function submitJobApplicationAction(rawFormData: FormData) {
  const formData: JobApplicationFormData = {
    fullName: String(rawFormData.get('fullName') || ''),
    email: String(rawFormData.get('email') || ''),
    phone: String(rawFormData.get('phone') || ''),
    jobTarget: String(rawFormData.get('jobTarget') || ''),
    experienceYears: String(rawFormData.get('experienceYears') || '') as JobApplicationFormData['experienceYears'],
    message: String(rawFormData.get('message') || ''),
    gdprConsent: rawFormData.get('gdprConsent') === 'true',
    faxNumber: String(rawFormData.get('faxNumber') || ''),
  }

  if (formData.faxNumber && formData.faxNumber.trim() !== '') {
    console.log('Honeypot triggered, discarding submission silently.')
    return { success: true }
  }

  // if (await checkRateLimit()) {
  //   return { success: false, error: 'Trop de candidatures. Veuillez réessayer dans une heure.' }
  // }

  const validation = jobApplicationSchema.safeParse(formData)
  if (!validation.success) {
    return { success: false, error: 'Les données transmises sont incorrectes. Veuillez réviser le formulaire.' }
  }

  const data = validation.data

  // 'spontanee' (ou vide) = candidature spontanée, pas de relation vers job-offers. jobTarget peut
  // aussi être l'id (string) non-numérique d'une offre de secours (FALLBACK_JOB_OFFERS dans
  // page.tsx, utilisée quand Payload est injoignable côté front) : on l'ignore proprement plutôt
  // que d'envoyer NaN à Payload, ce qui faisait échouer toute la candidature.
  const parsedJobId = data.jobTarget && data.jobTarget !== 'spontanee' ? Number(data.jobTarget) : NaN
  const jobId = Number.isFinite(parsedJobId) ? parsedJobId : undefined
  const jobTitle = jobId ? undefined : 'Candidature spontanée'

  const resume = rawFormData.get('resume')
  const hasResume = resume instanceof File && resume.size > 0
  if (hasResume && resume.size > MAX_RESUME_SIZE_BYTES) {
    return { success: false, error: `Votre CV dépasse ${MAX_RESUME_SIZE_MB} Mo. Merci de joindre un fichier plus léger (PDF de préférence).` }
  }

  try {
    const payload = await getPayload({ config: configPromise })

    let resolvedJobTitle = jobTitle
    if (jobId) {
      try {
        const job = await payload.findByID({ collection: 'job-offers', id: jobId })
        resolvedJobTitle = job.title
      } catch {
        resolvedJobTitle = 'Offre non trouvée'
      }
    }

    const createArgs: Parameters<typeof payload.create>[0] = {
      collection: 'job-applications',
      data: {
        status: 'new',
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        jobTarget: jobId,
        experienceYears: data.experienceYears,
        message: data.message,
        gdprConsent: data.gdprConsent,
      },
      // Empêche le hook afterRead (markAsReadOnView) de marquer cette candidature comme "lue" dès
      // sa création — voir le commentaire dans src/collections/hooks/markAsRead.ts.
      context: { skipMarkAsRead: true },
    }

    if (hasResume && resume instanceof File) {
      const buffer = Buffer.from(await resume.arrayBuffer())
      createArgs.file = {
        data: buffer,
        mimetype: resume.type,
        name: resume.name,
        size: resume.size,
      }
    }

    await payload.create(createArgs)

    const company = await getOrganization()
    const adminEmail = notificationRecipient(company)
    await sendEmail({
      to: adminEmail,
      subject: `Nouvelle candidature - ${data.fullName}`,
      html: getJobApplicationNotificationTemplate({
        fullName: data.fullName,
        email: data.email,
        phone: data.phone,
        jobTitle: resolvedJobTitle || 'Candidature spontanée',
        experienceYears: data.experienceYears,
        message: data.message,
        hasResume,
      }),
    })

    await sendEmail({
      to: data.email,
      subject: `Votre candidature ${company.brandName}`,
      html: getJobApplicationConfirmationTemplate({ company, fullName: data.fullName }),
    })

    return { success: true }
  } catch (error) {
    console.warn('Error submitting job application:', error)
    return {
      success: false,
      error: 'Une erreur technique est survenue lors de l\'enregistrement. Veuillez nous contacter par téléphone.',
    }
  }
}
