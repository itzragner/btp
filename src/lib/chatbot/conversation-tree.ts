import type { ChatbotContentData } from './getChatbotContent'

/**
 * Arbre de conversation du chatbot ("Chat Intelligent" — questions/réponses scriptées, pas un
 * LLM). Le parcours de qualification de devis (nœuds qualif_, contact_, summary, submit) reste
 * entièrement statique ici : ces questions sont directement liées aux champs/à la validation de
 * la fiche "Demande de devis" (src/lib/validation/devis.ts), les rendre éditables depuis /admin
 * serait risqué pour peu de bénéfice.
 *
 * En revanche la FAQ et les 2 textes de présentation des services sont éditables/extensibles
 * depuis /admin (Global "Chatbot — FAQ & Services", voir src/globals/ChatbotContent.ts) — voir
 * `buildChatTree()` en bas de ce fichier, qui fusionne STATIC_NODES avec des nœuds générés à
 * partir de ce contenu à chaque rendu du widget.
 */

export type ChatNodeId = string

export type ProjectType = 'renovation' | 'vrd'
export type ClientType = 'particulier' | 'professionnel' | 'collectivite'
export type DesiredDeadline = 'urgent' | 'medium' | 'long'

export interface CollectedAnswers {
  projectType?: ProjectType
  clientType?: ClientType
  approximateSurface?: string
  budgetLabel?: string
  location?: string
  desiredDeadline?: DesiredDeadline
  description?: string
  name?: string
  email?: string
  phone?: string
  gdprConsent?: boolean
  // Question libre (voir "💬 Poser une question personnalisée") — champs distincts de
  // name/email/phone ci-dessus pour ne jamais mélanger les deux parcours de soumission.
  customQuestion?: string
  customEmail?: string
}

export interface ContactInfo {
  legalName: string
  brandName: string
  telephone: string
  email: string
  /** Horaires déjà mis en forme (voir formatOpeningHours), issus de /admin → Coordonnées. */
  openingHours: string
}

export interface OpeningHoursLine {
  label: string
  schedule: string
  note?: string | null
}

/** Une ligne par créneau, même contenu que le pied de page et la page Contact. */
export function formatOpeningHours(rows: OpeningHoursLine[]): string {
  if (rows.length === 0) return ''
  const lines = rows.map((row) => `• ${row.label} — ${row.schedule}${row.note ? ` (${row.note})` : ''}`)
  return `Nos horaires :\n${lines.join('\n')}`
}

export interface ChatChoice {
  label: string
  next: ChatNodeId
  collect?: Partial<CollectedAnswers>
}

export type FreeTextField =
  | 'approximateSurface'
  | 'location'
  | 'description'
  | 'name'
  | 'email'
  | 'phone'
  | 'customQuestion'
  | 'customEmail'

export interface FreeTextConfig {
  field: FreeTextField
  placeholder: string
  optional?: boolean
  multiline?: boolean
  inputType?: 'text' | 'email' | 'tel' | 'number'
  /** Retourne un message d'erreur, ou null si la valeur est valide. */
  validate?: (value: string) => string | null
  next: ChatNodeId
}

export interface ChatNode {
  id: ChatNodeId
  kind: 'choice' | 'freeText' | 'submit' | 'submitQuestion'
  botText: string | ((answers: CollectedAnswers) => string)
  choices?: ChatChoice[]
  freeText?: FreeTextConfig
}

// --- Labels partagés avec DevisForm.tsx (mêmes valeurs d'enum que quoteFormSchema) ---

export const PROJECT_TYPE_LABELS: Record<ProjectType, string> = {
  renovation: "Rénovation d'intérieur",
  vrd: 'VRD & Aménagements Extérieurs',
}

export const CLIENT_TYPE_LABELS: Record<ClientType, string> = {
  particulier: 'Particulier',
  professionnel: 'Professionnel',
  collectivite: 'Collectivité / Acteur public',
}

export const DEADLINE_LABELS: Record<DesiredDeadline, string> = {
  urgent: "Urgent (Moins d'un mois)",
  medium: 'Moyen (1 à 3 mois)',
  long: 'Long (Plus de 3 mois)',
}

// --- Validations réutilisées pour les étapes en texte libre ---

const phoneRegex = /^(?:(?:\+|00)33|0)\s*[1-9](?:[\s.-]*\d{2}){4}$/
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateSurface(value: string): string | null {
  const trimmed = value.trim()
  if (trimmed === '') return null
  const num = Number(trimmed)
  if (!Number.isFinite(num) || num <= 0) {
    return 'Veuillez indiquer un nombre valide (ex: 65).'
  }
  return null
}

function validateLocation(value: string): string | null {
  return value.trim().length >= 2 ? null : 'Veuillez indiquer une ville ou un code postal (2 caractères minimum).'
}

function validateDescription(value: string): string | null {
  return value.length <= 2000 ? null : 'Votre description ne peut pas dépasser 2000 caractères.'
}

function validateName(value: string): string | null {
  return value.trim().length >= 2 ? null : 'Veuillez renseigner votre nom complet.'
}

function validateEmail(value: string): string | null {
  return emailRegex.test(value.trim()) ? null : 'Veuillez renseigner une adresse email valide.'
}

function validatePhone(value: string): string | null {
  return phoneRegex.test(value.trim())
    ? null
    : 'Veuillez renseigner un numéro de téléphone français valide (ex: 06 12 34 56 78).'
}

function validateCustomQuestion(value: string): string | null {
  return value.trim().length >= 5 ? null : 'Veuillez préciser votre question (5 caractères minimum).'
}

// --- Nœuds statiques (parcours de qualification, coordonnées, question personnalisée) ---

export const STATIC_NODES: Record<ChatNodeId, ChatNode> = {
  welcome: {
    id: 'welcome',
    kind: 'choice',
    botText:
      "Bonjour \u{1F44B} Je suis l'assistant virtuel {{marque}}. Je peux répondre à vos questions, vous présenter nos services, ou vous aider à obtenir un devis en quelques clics. Que souhaitez-vous faire ?",
    choices: [
      { label: '❓ Poser une question', next: 'faq_root' },
      { label: '🏗️ Découvrir nos services', next: 'services_root' },
      { label: '📋 Demander un devis', next: 'qualif_projectType' },
    ],
  },

  faq_contact: {
    id: 'faq_contact',
    kind: 'choice',
    botText:
      'Bien sûr ! Vous pouvez nous appeler au {{telephone}} ou nous écrire à {{email}}.\n\n{{horaires}}',
    choices: [
      { label: '⬅ Retour aux questions', next: 'faq_root' },
      { label: '🏠 Menu principal', next: 'welcome' },
    ],
  },

  // --- Question personnalisée (pas de réponse automatique, l'équipe recontacte par email) ---
  faq_custom_question: {
    id: 'faq_custom_question',
    kind: 'freeText',
    botText: "Bien sûr, quelle est votre question ? Notre équipe vous répondra directement par email.",
    freeText: {
      field: 'customQuestion',
      placeholder: 'Votre question...',
      multiline: true,
      validate: validateCustomQuestion,
      next: 'faq_custom_email',
    },
  },
  faq_custom_email: {
    id: 'faq_custom_email',
    kind: 'freeText',
    botText: 'À quelle adresse email pouvons-nous vous répondre ?',
    freeText: {
      field: 'customEmail',
      placeholder: 'jean.dupont@exemple.com',
      inputType: 'email',
      validate: validateEmail,
      next: 'faq_custom_submit',
    },
  },
  faq_custom_submit: {
    id: 'faq_custom_submit',
    kind: 'submitQuestion',
    botText: 'Un instant, je transmets votre question à notre équipe...',
  },

  // --- Présentation des services (choix fixes, textes dynamiques — voir buildChatTree) ---
  services_root: {
    id: 'services_root',
    kind: 'choice',
    botText: 'Nous intervenons sur deux grands pôles de métiers. Lequel souhaitez-vous découvrir ?',
    choices: [
      { label: '🏠 Rénovation Intérieure', next: 'service_renovation' },
      { label: '🌳 VRD & Aménagements Extérieurs', next: 'service_vrd' },
      { label: '⬅ Retour au menu principal', next: 'welcome' },
    ],
  },

  // --- Qualification du projet ---
  qualif_projectType: {
    id: 'qualif_projectType',
    kind: 'choice',
    botText: "Parfait, commençons ! Quel type de projet souhaitez-vous nous confier ?",
    choices: [
      { label: PROJECT_TYPE_LABELS.renovation, next: 'qualif_clientType', collect: { projectType: 'renovation' } },
      { label: PROJECT_TYPE_LABELS.vrd, next: 'qualif_clientType', collect: { projectType: 'vrd' } },
    ],
  },
  qualif_clientType: {
    id: 'qualif_clientType',
    kind: 'choice',
    botText: 'Vous êtes :',
    choices: [
      { label: CLIENT_TYPE_LABELS.particulier, next: 'qualif_surface', collect: { clientType: 'particulier' } },
      { label: CLIENT_TYPE_LABELS.professionnel, next: 'qualif_surface', collect: { clientType: 'professionnel' } },
      { label: CLIENT_TYPE_LABELS.collectivite, next: 'qualif_surface', collect: { clientType: 'collectivite' } },
    ],
  },
  qualif_surface: {
    id: 'qualif_surface',
    kind: 'freeText',
    botText: (answers) =>
      answers.projectType === 'vrd'
        ? "Quelle est la surface approximative du terrain ou de la zone à aménager (en m²) ? Vous pouvez passer cette étape si vous ne savez pas encore."
        : 'Quelle est la surface approximative concernée (en m²) ? Vous pouvez passer cette étape si vous ne savez pas encore.',
    freeText: {
      field: 'approximateSurface',
      placeholder: 'Ex: 65',
      optional: true,
      inputType: 'number',
      validate: validateSurface,
      next: 'qualif_budget',
    },
  },
  qualif_budget: {
    id: 'qualif_budget',
    kind: 'choice',
    botText: 'Quel est votre budget indicatif pour ce projet ?',
    choices: [
      { label: 'Moins de 10 000 €', next: 'qualif_location', collect: { budgetLabel: 'Moins de 10 000 €' } },
      { label: '10 000 € – 30 000 €', next: 'qualif_location', collect: { budgetLabel: '10 000 € – 30 000 €' } },
      { label: '30 000 € – 80 000 €', next: 'qualif_location', collect: { budgetLabel: '30 000 € – 80 000 €' } },
      { label: 'Plus de 80 000 €', next: 'qualif_location', collect: { budgetLabel: 'Plus de 80 000 €' } },
      { label: 'Je ne sais pas encore', next: 'qualif_location', collect: { budgetLabel: 'Non communiqué' } },
    ],
  },
  qualif_location: {
    id: 'qualif_location',
    kind: 'freeText',
    botText: 'Dans quelle ville ou avec quel code postal se situe le chantier ?',
    freeText: {
      field: 'location',
      placeholder: 'Ex: 92190 Meudon',
      inputType: 'text',
      validate: validateLocation,
      next: 'qualif_deadline',
    },
  },
  qualif_deadline: {
    id: 'qualif_deadline',
    kind: 'choice',
    botText: 'Quel est le délai souhaité pour le début du chantier ?',
    choices: [
      { label: DEADLINE_LABELS.urgent, next: 'qualif_description', collect: { desiredDeadline: 'urgent' } },
      { label: DEADLINE_LABELS.medium, next: 'qualif_description', collect: { desiredDeadline: 'medium' } },
      { label: DEADLINE_LABELS.long, next: 'qualif_description', collect: { desiredDeadline: 'long' } },
    ],
  },
  qualif_description: {
    id: 'qualif_description',
    kind: 'freeText',
    botText:
      'Souhaitez-vous préciser votre projet en quelques mots (travaux à réaliser, contraintes particulières...) ? Cette étape est optionnelle.',
    freeText: {
      field: 'description',
      placeholder: 'Ex: rénovation complète de salle de bains, pose de carrelage...',
      optional: true,
      multiline: true,
      validate: validateDescription,
      next: 'contact_name',
    },
  },

  // --- Coordonnées ---
  contact_name: {
    id: 'contact_name',
    kind: 'freeText',
    botText: 'Merci ! Pour finaliser votre demande, quel est votre nom complet ?',
    freeText: {
      field: 'name',
      placeholder: 'Ex: Jean Dupont',
      inputType: 'text',
      validate: validateName,
      next: 'contact_email',
    },
  },
  contact_email: {
    id: 'contact_email',
    kind: 'freeText',
    botText: 'Quelle est votre adresse email ?',
    freeText: {
      field: 'email',
      placeholder: 'jean.dupont@exemple.com',
      inputType: 'email',
      validate: validateEmail,
      next: 'contact_phone',
    },
  },
  contact_phone: {
    id: 'contact_phone',
    kind: 'freeText',
    botText: 'Et votre numéro de téléphone ?',
    freeText: {
      field: 'phone',
      placeholder: 'Ex: 06 12 34 56 78',
      inputType: 'tel',
      validate: validatePhone,
      next: 'contact_gdpr',
    },
  },
  contact_gdpr: {
    id: 'contact_gdpr',
    kind: 'choice',
    botText:
      "Dernière étape : j'accepte que {{raisonSociale}} traite mes coordonnées dans le but strict d'établir mon devis commercial. Mes données ne seront jamais transmises à des tiers.",
    choices: [
      { label: "✅ J'accepte", next: 'summary', collect: { gdprConsent: true } },
      { label: '❌ Je refuse', next: 'gdpr_declined' },
    ],
  },
  gdpr_declined: {
    id: 'gdpr_declined',
    kind: 'choice',
    botText:
      "Pas de problème. Je ne peux malheureusement pas transmettre votre demande sans votre consentement RGPD. Vous pouvez me recontacter à tout moment si vous changez d'avis, ou nous appeler directement au {{telephone}}.",
    choices: [{ label: '⬅ Retour au menu principal', next: 'welcome' }],
  },

  // --- Récapitulatif et envoi ---
  summary: {
    id: 'summary',
    kind: 'choice',
    botText: 'Voici le récapitulatif de votre demande avant envoi :',
    choices: [
      { label: '✅ Confirmer et envoyer', next: 'submit' },
      { label: '✏️ Recommencer la qualification', next: 'qualif_projectType' },
    ],
  },
  submit: {
    id: 'submit',
    kind: 'submit',
    botText: 'Un instant, je transmets votre demande à notre équipe...',
  },
}

/**
 * Fusionne STATIC_NODES avec les nœuds générés à partir du contenu éditable (FAQ + textes de
 * service) — appelée à chaque rendu du widget via useMemo (voir useChatConversation.ts), pas au
 * chargement du module, pour toujours refléter le contenu courant du Global "chatbot-content".
 */
export function buildChatTree(content: ChatbotContentData): Record<ChatNodeId, ChatNode> {
  const faqItemChoices: ChatChoice[] = content.faqEntries.map((entry, index) => ({
    label: entry.question,
    next: `faq_item_${index}`,
  }))

  const faqItemNodes: Record<ChatNodeId, ChatNode> = {}
  content.faqEntries.forEach((entry, index) => {
    faqItemNodes[`faq_item_${index}`] = {
      id: `faq_item_${index}`,
      kind: 'choice',
      botText: entry.answer,
      choices: [
        { label: '⬅ Retour aux questions', next: 'faq_root' },
        { label: '📋 Demander un devis', next: 'qualif_projectType' },
      ],
    }
  })

  return {
    ...STATIC_NODES,
    ...faqItemNodes,
    faq_root: {
      id: 'faq_root',
      kind: 'choice',
      botText: 'Voici les questions les plus fréquentes. Cliquez sur celle qui vous intéresse :',
      choices: [
        ...faqItemChoices,
        { label: 'Je préfère vous parler directement', next: 'faq_contact' },
        { label: '💬 Poser une question personnalisée', next: 'faq_custom_question' },
        { label: '⬅ Retour au menu principal', next: 'welcome' },
      ],
    },
    service_renovation: {
      id: 'service_renovation',
      kind: 'choice',
      botText: content.services.renovationText,
      choices: [
        { label: '📋 Recevoir un devis pour ce projet', next: 'qualif_clientType', collect: { projectType: 'renovation' } },
        { label: '⬅ Retour aux services', next: 'services_root' },
        { label: '🏠 Menu principal', next: 'welcome' },
      ],
    },
    service_vrd: {
      id: 'service_vrd',
      kind: 'choice',
      botText: content.services.vrdText,
      choices: [
        { label: '📋 Recevoir un devis pour ce projet', next: 'qualif_clientType', collect: { projectType: 'vrd' } },
        { label: '⬅ Retour aux services', next: 'services_root' },
        { label: '🏠 Menu principal', next: 'welcome' },
      ],
    },
  }
}

/**
 * Résout le texte d'un nœud (fonction de personnalisation le cas échéant) puis remplace les
 * placeholders {{telephone}}/{{email}} par les coordonnées réelles de l'entreprise (issues de
 * getOrganization(), transmises en props depuis le layout) — on évite ainsi de figer un numéro ou
 * un email en dur dans l'arbre de conversation.
 */
export function resolveBotText(node: ChatNode, answers: CollectedAnswers, contact: ContactInfo): string {
  const raw = typeof node.botText === 'function' ? node.botText(answers) : node.botText
  return raw
    .replace('{{marque}}', contact.brandName)
    .replace('{{raisonSociale}}', contact.legalName)
    .replace('{{telephone}}', contact.telephone)
    .replace('{{email}}', contact.email)
    .replace('{{horaires}}', contact.openingHours)
    .trim()
}
