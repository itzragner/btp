import { Resend } from 'resend'

const resendApiKey = process.env.RESEND_API_KEY

export const resend = resendApiKey && resendApiKey !== 're_developement_dummy_key' ? new Resend(resendApiKey) : null

export interface EmailOptions {
  to: string
  subject: string
  html: string
}

export async function sendEmail({ to, subject, html }: EmailOptions) {
  if (!resend) {
    console.warn('Resend is not configured. Email was not sent. Subject:', subject)
    return { success: false, error: 'Resend API key is not configured' }
  }

  try {
    const data = await resend.emails.send({
      from: process.env.EMAIL_FROM || 'GIC Devis <onboarding@resend.dev>',
      to,
      subject,
      html,
    })

    // Resend ne lève pas d'exception quand il refuse un envoi (domaine non vérifié...) : sans ce
    // contrôle, l'échec passerait inaperçu.
    if (data.error) {
      console.error('Resend refused the email:', data.error)
      return { success: false, error: data.error }
    }

    return { success: true, data }
  } catch (error) {
    console.error('Failed to send email via Resend:', error)
    return { success: false, error }
  }
}
