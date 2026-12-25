'use server'

import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { chatbotMessageSchema, type ChatbotMessageFormData } from '@/lib/validation/chatbotMessage'
import { sendEmail } from '@/lib/email/resend'
import { getChatbotMessageNotificationTemplate, getChatbotMessageConfirmationTemplate } from '@/lib/email/templates'
import { getOrganization } from '@/lib/seo/organization'
import { notificationRecipient } from '@/lib/email/recipient'

/**
 * Question libre posée via le chatbot (option "💬 Poser une question personnalisée") quand aucune
 * entrée de la FAQ ne convient — voir faq_custom_question/faq_custom_email dans
 * src/lib/chatbot/conversation-tree.ts. Pas de réponse automatique : l'équipe recontacte le
 * visiteur par email depuis la fiche créée dans /admin (collection "chatbot-messages").
 */
export async function submitChatbotMessageAction(formData: ChatbotMessageFormData) {
  const validation = chatbotMessageSchema.safeParse(formData)
  if (!validation.success) {
    return {
      success: false,
      error: 'Les données transmises sont incorrectes. Veuillez réviser votre question et votre email.',
    }
  }

  const data = validation.data

  try {
    const payload = await getPayload({ config: configPromise })
    await payload.create({
      collection: 'chatbot-messages',
      data: {
        question: data.question,
        email: data.email,
        status: 'new',
      },
      // Empêche le hook afterRead (markAsReadOnView) de marquer ce message comme "lu" dès sa
      // création — voir le commentaire dans src/collections/hooks/markAsRead.ts.
      context: { skipMarkAsRead: true },
    })

    const company = await getOrganization()
    const adminEmail = notificationRecipient(company)
    await sendEmail({
      to: adminEmail,
      subject: `Nouvelle question via le chatbot - ${data.email}`,
      html: getChatbotMessageNotificationTemplate({ question: data.question, email: data.email }),
    })

    await sendEmail({
      to: data.email,
      subject: `Votre question - ${company.brandName}`,
      html: getChatbotMessageConfirmationTemplate({ company }),
    })

    return { success: true }
  } catch (error) {
    console.warn('Error submitting chatbot message:', error)
    return {
      success: false,
      error: 'Une erreur technique est survenue lors de l\'enregistrement. Veuillez nous contacter par téléphone.',
    }
  }
}
