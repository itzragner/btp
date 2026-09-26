interface GicNotificationParams {
  name: string
  email: string
  phone: string
  projectType: string
  clientType: string
  description: string
  location: string
  desiredDeadline: string
  approximateSurface?: number | null
  /** Ex: "du formulaire du site web" (défaut) ou "du chatbot du site". */
  sourceLabel?: string
}

export function getGicNotificationEmailTemplate(params: GicNotificationParams): string {
  const surfaceText = params.approximateSurface ? `${params.approximateSurface} m²` : 'Non spécifiée'
  const poleLabel = params.projectType === 'renovation' ? 'Rénovation d\'intérieur' : 'VRD & Aménagements Extérieurs'
  const sourceLabel = params.sourceLabel || 'du formulaire du site web'

  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; padding: 20px; border-radius: 8px;">
      <h2 style="color: #ea580c; border-bottom: 2px solid #ea580c; padding-bottom: 10px;">Nouvelle demande de devis</h2>
      <p>Bonjour l'équipe GIC,</p>
      <p>Un nouveau lead vient d'être soumis via ${sourceLabel}.</p>
      
      <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
        <tr style="background: #f9fafb;">
          <th style="text-align: left; padding: 8px; border-bottom: 1px solid #eee;">Champ</th>
          <th style="text-align: left; padding: 8px; border-bottom: 1px solid #eee;">Valeur</th>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Nom complet</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;">${params.name}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Email</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;"><a href="mailto:${params.email}">${params.email}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Téléphone</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;"><a href="tel:${params.phone}">${params.phone}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Type de projet</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;">${poleLabel}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Type de client</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee; text-transform: capitalize;">${params.clientType}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Localisation</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;">${params.location}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Délai souhaité</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee; text-transform: capitalize;">${params.desiredDeadline}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Surface</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;">${surfaceText}</td>
        </tr>
      </table>
      
      <div style="margin-top: 20px; background: #f3f4f6; padding: 15px; border-radius: 6px;">
        <strong style="display: block; margin-bottom: 5px;">Description du projet :</strong>
        <p style="margin: 0; white-space: pre-wrap;">${params.description}</p>
      </div>
      
      <p style="margin-top: 30px; font-size: 0.9em; color: #666; border-top: 1px solid #eee; padding-top: 15px;">
        Ce message a été généré automatiquement par le site web de GIC.
      </p>
    </div>
  `
}

interface OrderItemParams {
  productName: string
  variantLabel?: string
  quantity: number
  unitPrice: number
}

interface OrderEmailAddress {
  street: string
  postalCode: string
  city: string
  country: string
}

function formatCents(cents: number): string {
  return (cents / 100).toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })
}

function renderOrderItemsRows(items: OrderItemParams[]): string {
  return items
    .map(
      (item) => `
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee;">
            ${item.productName}${item.variantLabel ? ` <span style="color:#666;">(${item.variantLabel})</span>` : ''}
          </td>
          <td style="padding: 8px; border-bottom: 1px solid #eee; text-align: center;">${item.quantity}</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee; text-align: right;">${formatCents(item.unitPrice * item.quantity)}</td>
        </tr>`,
    )
    .join('')
}

interface OrderNotificationParams {
  orderNumber: string
  customerName: string
  customerEmail: string
  customerPhone: string
  items: OrderItemParams[]
  subtotal: number
  shippingCost: number
  total: number
  shippingAddress: OrderEmailAddress
}

export function getOrderNotificationEmailTemplate(params: OrderNotificationParams): string {
  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; padding: 20px; border-radius: 8px;">
      <h2 style="color: #ea580c; border-bottom: 2px solid #ea580c; padding-bottom: 10px;">Nouvelle commande boutique — ${params.orderNumber}</h2>
      <p>Une nouvelle commande vient d'être passée sur la boutique GIC (statut : en attente de paiement).</p>

      <table style="width: 100%; border-collapse: collapse; margin-top: 12px;">
        <tr style="background: #f9fafb;">
          <th style="text-align: left; padding: 8px; border-bottom: 1px solid #eee;">Produit</th>
          <th style="text-align: center; padding: 8px; border-bottom: 1px solid #eee;">Qté</th>
          <th style="text-align: right; padding: 8px; border-bottom: 1px solid #eee;">Total</th>
        </tr>
        ${renderOrderItemsRows(params.items)}
      </table>

      <table style="width: 100%; margin-top: 12px;">
        <tr><td style="padding: 4px 8px; text-align: right; color: #666;">Sous-total</td><td style="padding: 4px 8px; text-align: right; width: 100px;">${formatCents(params.subtotal)}</td></tr>
        <tr><td style="padding: 4px 8px; text-align: right; color: #666;">Livraison</td><td style="padding: 4px 8px; text-align: right;">${formatCents(params.shippingCost)}</td></tr>
        <tr><td style="padding: 4px 8px; text-align: right; font-weight: bold;">Total</td><td style="padding: 4px 8px; text-align: right; font-weight: bold;">${formatCents(params.total)}</td></tr>
      </table>

      <div style="margin-top: 20px; background: #f3f4f6; padding: 15px; border-radius: 6px;">
        <strong style="display: block; margin-bottom: 5px;">Client :</strong>
        <p style="margin: 0;">${params.customerName}</p>
        <p style="margin: 0;"><a href="mailto:${params.customerEmail}">${params.customerEmail}</a></p>
        <p style="margin: 0;"><a href="tel:${params.customerPhone}">${params.customerPhone}</a></p>
        <strong style="display: block; margin: 10px 0 5px;">Adresse de livraison :</strong>
        <p style="margin: 0;">${params.shippingAddress.street}, ${params.shippingAddress.postalCode} ${params.shippingAddress.city}</p>
      </div>

      <p style="margin-top: 30px; font-size: 0.9em; color: #666; border-top: 1px solid #eee; padding-top: 15px;">
        Ce message a été généré automatiquement par la boutique du site web de GIC.
      </p>
    </div>
  `
}

interface OrderConfirmationParams {
  orderNumber: string
  customerName: string
  items: OrderItemParams[]
  subtotal: number
  shippingCost: number
  total: number
}

export function getOrderConfirmationEmailTemplate(params: OrderConfirmationParams): string {
  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; padding: 20px; border-radius: 8px;">
      <div style="text-align: center; margin-bottom: 20px;">
        <h2 style="color: #ea580c; margin: 0;">GESTION IMMOBILIÈRE CONSULTING</h2>
        <p style="color: #666; font-size: 0.9em; margin: 5px 0 0 0;">Votre partenaire BTP & Aménagements depuis 2019</p>
      </div>

      <p>Bonjour ${params.customerName},</p>
      <p>Nous vous confirmons la bonne réception de votre commande <strong>${params.orderNumber}</strong>.</p>

      <table style="width: 100%; border-collapse: collapse; margin-top: 12px;">
        <tr style="background: #f9fafb;">
          <th style="text-align: left; padding: 8px; border-bottom: 1px solid #eee;">Produit</th>
          <th style="text-align: center; padding: 8px; border-bottom: 1px solid #eee;">Qté</th>
          <th style="text-align: right; padding: 8px; border-bottom: 1px solid #eee;">Total</th>
        </tr>
        ${renderOrderItemsRows(params.items)}
      </table>

      <table style="width: 100%; margin-top: 12px;">
        <tr><td style="padding: 4px 8px; text-align: right; color: #666;">Sous-total</td><td style="padding: 4px 8px; text-align: right; width: 100px;">${formatCents(params.subtotal)}</td></tr>
        <tr><td style="padding: 4px 8px; text-align: right; color: #666;">Livraison</td><td style="padding: 4px 8px; text-align: right;">${formatCents(params.shippingCost)}</td></tr>
        <tr><td style="padding: 4px 8px; text-align: right; font-weight: bold;">Total</td><td style="padding: 4px 8px; text-align: right; font-weight: bold;">${formatCents(params.total)}</td></tr>
      </table>

      <p style="margin-top: 20px;">
        Le paiement en ligne de votre commande sera bientôt disponible directement sur le site. En attendant, notre équipe vous recontactera pour finaliser le règlement.
      </p>

      <p>Nous vous remercions pour votre confiance.</p>

      <br />
      <p style="margin: 0; font-weight: bold;">L'équipe GIC</p>
      <p style="margin: 0; font-size: 0.9em; color: #666;">Gestion Immobilière Consulting</p>
      <p style="margin: 0; font-size: 0.9em; color: #666;"><a href="mailto:contact@gic-consulting.fr" style="color: #ea580c;">contact@gic-consulting.fr</a></p>
    </div>
  `
}

interface CompanyRequestNotificationParams {
  companyName: string
  contactName: string
  email: string
  phone: string
  needType: string
  headcount: string
  message?: string
}

export function getCompanyRequestNotificationTemplate(params: CompanyRequestNotificationParams): string {
  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; padding: 20px; border-radius: 8px;">
      <h2 style="color: #ea580c; border-bottom: 2px solid #ea580c; padding-bottom: 10px;">Nouvelle demande de renfort (Société)</h2>
      <p>Bonjour l'équipe GIC,</p>
      <p>Une entreprise vient de soumettre une demande de renfort de personnel via le site web.</p>

      <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
        <tr style="background: #f9fafb;">
          <th style="text-align: left; padding: 8px; border-bottom: 1px solid #eee;">Champ</th>
          <th style="text-align: left; padding: 8px; border-bottom: 1px solid #eee;">Valeur</th>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Société</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;">${params.companyName}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Contact</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;">${params.contactName}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Email</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;"><a href="mailto:${params.email}">${params.email}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Téléphone</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;"><a href="tel:${params.phone}">${params.phone}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Besoin</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;">${params.needType}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Effectif</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;">${params.headcount}</td>
        </tr>
      </table>

      ${
        params.message
          ? `<div style="margin-top: 20px; background: #f3f4f6; padding: 15px; border-radius: 6px;">
        <strong style="display: block; margin-bottom: 5px;">Précisions :</strong>
        <p style="margin: 0; white-space: pre-wrap;">${params.message}</p>
      </div>`
          : ''
      }

      <p style="margin-top: 30px; font-size: 0.9em; color: #666; border-top: 1px solid #eee; padding-top: 15px;">
        Ce message a été généré automatiquement par le site web de GIC.
      </p>
    </div>
  `
}

interface JobApplicationNotificationParams {
  fullName: string
  email: string
  phone: string
  jobTitle: string
  experienceYears: string
  message?: string
  hasResume: boolean
}

export function getJobApplicationNotificationTemplate(params: JobApplicationNotificationParams): string {
  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; padding: 20px; border-radius: 8px;">
      <h2 style="color: #ea580c; border-bottom: 2px solid #ea580c; padding-bottom: 10px;">Nouvelle candidature</h2>
      <p>Bonjour l'équipe GIC,</p>
      <p>Une nouvelle candidature vient d'être soumise via le site web.</p>

      <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
        <tr style="background: #f9fafb;">
          <th style="text-align: left; padding: 8px; border-bottom: 1px solid #eee;">Champ</th>
          <th style="text-align: left; padding: 8px; border-bottom: 1px solid #eee;">Valeur</th>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Nom complet</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;">${params.fullName}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Email</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;"><a href="mailto:${params.email}">${params.email}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Téléphone</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;"><a href="tel:${params.phone}">${params.phone}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Poste visé</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;">${params.jobTitle}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Expérience</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;">${params.experienceYears}</td>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">CV joint</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;">${params.hasResume ? 'Oui (voir la fiche dans /admin)' : 'Non'}</td>
        </tr>
      </table>

      ${
        params.message
          ? `<div style="margin-top: 20px; background: #f3f4f6; padding: 15px; border-radius: 6px;">
        <strong style="display: block; margin-bottom: 5px;">Présentation :</strong>
        <p style="margin: 0; white-space: pre-wrap;">${params.message}</p>
      </div>`
          : ''
      }

      <p style="margin-top: 30px; font-size: 0.9em; color: #666; border-top: 1px solid #eee; padding-top: 15px;">
        Ce message a été généré automatiquement par le site web de GIC.
      </p>
    </div>
  `
}

interface ClientConfirmationParams {
  name: string
  projectType: string
}

export function getClientConfirmationEmailTemplate(params: ClientConfirmationParams): string {
  const projectLabel = params.projectType === 'renovation' ? 'votre projet de rénovation d\'intérieur' : 'vos travaux de VRD / aménagements extérieurs'
  
  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; padding: 20px; border-radius: 8px;">
      <div style="text-align: center; margin-bottom: 20px;">
        <h2 style="color: #ea580c; margin: 0;">GESTION IMMOBILIÈRE CONSULTING</h2>
        <p style="color: #666; font-size: 0.9em; margin: 5px 0 0 0;">Votre partenaire BTP & Aménagements depuis 2019</p>
      </div>
      
      <p>Bonjour ${params.name},</p>
      <p>Nous vous remercions pour votre demande de devis concernant <strong>${projectLabel}</strong>.</p>
      
      <p>Notre équipe commerciale étudie actuellement les détails de votre demande. Un conseiller technique reviendra vers vous par téléphone ou par email sous <strong>48 heures ouvrées</strong> afin de préciser votre besoin et, si nécessaire, convenir d'un rendez-vous sur site.</p>
      
      <p>Si vous avez des questions complémentaires ou des documents complémentaires à nous faire parvenir (plans, photos), n'hésitez pas à répondre directement à cet email.</p>

      <p>Nous vous remercions pour votre confiance.</p>

      <br />
      <p style="margin: 0; font-weight: bold;">L'équipe GIC</p>
      <p style="margin: 0; font-size: 0.9em; color: #666;">Gestion Immobilière Consulting</p>
      <p style="margin: 0; font-size: 0.9em; color: #666;"><a href="mailto:contact@gic-consulting.fr" style="color: #ea580c;">contact@gic-consulting.fr</a></p>
    </div>
  `
}

export function getCompanyRequestConfirmationTemplate(params: { contactName: string }): string {
  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; padding: 20px; border-radius: 8px;">
      <div style="text-align: center; margin-bottom: 20px;">
        <h2 style="color: #ea580c; margin: 0;">GESTION IMMOBILIÈRE CONSULTING</h2>
        <p style="color: #666; font-size: 0.9em; margin: 5px 0 0 0;">Votre partenaire BTP & Aménagements depuis 2019</p>
      </div>

      <p>Bonjour ${params.contactName},</p>
      <p>Nous vous remercions pour votre demande de renfort de personnel qualifié.</p>

      <p>Notre responsable du pôle partenariats B2B étudie votre besoin et vous recontactera sous <strong>24h ouvrées</strong>.</p>

      <p>Nous vous remercions pour votre confiance.</p>

      <br />
      <p style="margin: 0; font-weight: bold;">L'équipe GIC</p>
      <p style="margin: 0; font-size: 0.9em; color: #666;">Gestion Immobilière Consulting</p>
      <p style="margin: 0; font-size: 0.9em; color: #666;"><a href="mailto:contact@gic-consulting.fr" style="color: #ea580c;">contact@gic-consulting.fr</a></p>
    </div>
  `
}

export function getJobApplicationConfirmationTemplate(params: { fullName: string }): string {
  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; padding: 20px; border-radius: 8px;">
      <div style="text-align: center; margin-bottom: 20px;">
        <h2 style="color: #ea580c; margin: 0;">GESTION IMMOBILIÈRE CONSULTING</h2>
        <p style="color: #666; font-size: 0.9em; margin: 5px 0 0 0;">Votre partenaire BTP & Aménagements depuis 2019</p>
      </div>

      <p>Bonjour ${params.fullName},</p>
      <p>Merci pour votre intérêt pour GIC. Nous avons bien reçu votre candidature.</p>

      <p>Notre équipe RH analysera votre profil et prendra contact avec vous rapidement si votre candidature correspond à un besoin actuel ou futur.</p>

      <p>Nous vous remercions pour votre confiance.</p>

      <br />
      <p style="margin: 0; font-weight: bold;">L'équipe GIC</p>
      <p style="margin: 0; font-size: 0.9em; color: #666;">Gestion Immobilière Consulting</p>
      <p style="margin: 0; font-size: 0.9em; color: #666;"><a href="mailto:contact@gic-consulting.fr" style="color: #ea580c;">contact@gic-consulting.fr</a></p>
    </div>
  `
}

export function getChatbotMessageNotificationTemplate(params: { question: string; email: string }): string {
  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; padding: 20px; border-radius: 8px;">
      <h2 style="color: #ea580c; border-bottom: 2px solid #ea580c; padding-bottom: 10px;">Nouvelle question via le chatbot</h2>
      <p>Bonjour l'équipe GIC,</p>
      <p>Un visiteur a posé une question via le chatbot du site, sans trouver de réponse dans la FAQ.</p>

      <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
        <tr style="background: #f9fafb;">
          <th style="text-align: left; padding: 8px; border-bottom: 1px solid #eee;">Champ</th>
          <th style="text-align: left; padding: 8px; border-bottom: 1px solid #eee;">Valeur</th>
        </tr>
        <tr>
          <td style="padding: 8px; border-bottom: 1px solid #eee; font-weight: bold;">Email</td>
          <td style="padding: 8px; border-bottom: 1px solid #eee;"><a href="mailto:${params.email}">${params.email}</a></td>
        </tr>
      </table>

      <div style="margin-top: 20px; background: #f3f4f6; padding: 15px; border-radius: 6px;">
        <strong style="display: block; margin-bottom: 5px;">Question :</strong>
        <p style="margin: 0; white-space: pre-wrap;">${params.question}</p>
      </div>

      <p style="margin-top: 30px; font-size: 0.9em; color: #666; border-top: 1px solid #eee; padding-top: 15px;">
        Merci de répondre directement par email à ${params.email}. Ce message a été généré automatiquement par le site web de GIC.
      </p>
    </div>
  `
}

export function getChatbotMessageConfirmationTemplate(): string {
  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; border: 1px solid #ddd; padding: 20px; border-radius: 8px;">
      <div style="text-align: center; margin-bottom: 20px;">
        <h2 style="color: #ea580c; margin: 0;">GESTION IMMOBILIÈRE CONSULTING</h2>
        <p style="color: #666; font-size: 0.9em; margin: 5px 0 0 0;">Votre partenaire BTP & Aménagements depuis 2019</p>
      </div>

      <p>Bonjour,</p>
      <p>Nous avons bien reçu votre question via l'assistant de notre site web.</p>

      <p>Notre équipe vous répondra directement par email sous <strong>48h ouvrées</strong>.</p>

      <p>Nous vous remercions pour votre confiance.</p>

      <br />
      <p style="margin: 0; font-weight: bold;">L'équipe GIC</p>
      <p style="margin: 0; font-size: 0.9em; color: #666;">Gestion Immobilière Consulting</p>
      <p style="margin: 0; font-size: 0.9em; color: #666;"><a href="mailto:contact@gic-consulting.fr" style="color: #ea580c;">contact@gic-consulting.fr</a></p>
    </div>
  `
}
