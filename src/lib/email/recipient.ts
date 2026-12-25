/**
 * Destinataire des formulaires du site : EMAIL_TO_NOTIFICATION si définie, sinon l'e-mail des
 * Coordonnées de l'entreprise (/admin).
 */
export function notificationRecipient(company: { email: string }): string {
  return process.env.EMAIL_TO_NOTIFICATION || company.email
}
