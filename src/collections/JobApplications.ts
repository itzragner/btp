import type { CollectionConfig } from 'payload'
import { markAsReadOnView } from './hooks/markAsRead'

/**
 * Candidatures soumises depuis /recrutement (onglet "Personnel & Candidats"). Auparavant, ce
 * formulaire ne faisait qu'afficher un message de succès factice sans rien enregistrer, et le CV
 * joint n'était jamais réellement téléversé — voir src/app/actions/recruitment.ts pour la
 * Server Action qui crée ces documents et transmet le fichier à Payload.
 *
 * Collection "upload" : le CV est le fichier attaché au document lui-même (pas un champ séparé),
 * consultable/téléchargeable directement depuis la fiche de la candidature dans /admin.
 */
export const JobApplications: CollectionConfig = {
  slug: 'job-applications',
  labels: {
    singular: 'Candidature',
    plural: 'Candidatures',
  },
  admin: {
    useAsTitle: 'fullName',
    group: 'Formulaires',
    // Pas de colonne "isRead" séparée : le statut lu/non-lu est indiqué implicitement par le
    // style de la colonne "fullName" (voir TitleReadCell) plutôt qu'un true/false.
    defaultColumns: ['fullName', 'isFavorite', 'jobTarget', 'experienceYears', 'status', 'createdAt'],
  },
  hooks: {
    afterRead: [markAsReadOnView('job-applications')],
  },
  access: {
    create: () => true, // Soumission publique via Server Action
    read: ({ req }) => !!req.user, // Admins uniquement
    update: ({ req }) => !!req.user,
    delete: ({ req }) => !!req.user,
  },
  upload: {
    staticDir: 'public/media/resumes',
    mimeTypes: [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ],
    // Le CV n'est pas obligatoire dans le formulaire candidat — voir RecrutementClient.tsx.
    filesRequiredOnCreate: false,
  },
  fields: [
    {
      name: 'isRead',
      type: 'checkbox',
      defaultValue: false,
      label: 'Lu',
      admin: { position: 'sidebar' },
    },
    {
      name: 'isFavorite',
      type: 'checkbox',
      defaultValue: false,
      label: '⭐ Favori',
      admin: {
        position: 'sidebar',
        components: {
          Cell: '/src/components/admin/cells/FavoriteCell#FavoriteCell',
        },
      },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'new',
      options: [
        { label: 'Nouvelle', value: 'new' },
        { label: "En cours d'examen", value: 'reviewing' },
        { label: 'Contacté(e)', value: 'contacted' },
        { label: 'Rejetée', value: 'rejected' },
        { label: 'Embauché(e)', value: 'hired' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'fullName',
      type: 'text',
      required: true,
      admin: {
        components: {
          Cell: '/src/components/admin/cells/TitleReadCell#TitleReadCell',
        },
      },
    },
    {
      name: 'email',
      type: 'email',
      required: true,
    },
    {
      name: 'phone',
      type: 'text',
      required: true,
    },
    {
      name: 'jobTarget',
      type: 'relationship',
      relationTo: 'job-offers',
      label: 'Poste visé',
      admin: {
        description: 'Vide = candidature spontanée.',
      },
    },
    {
      name: 'experienceYears',
      type: 'select',
      required: true,
      label: "Niveau d'expérience BTP",
      options: [
        { label: 'Moins de 1 an / Débutant', value: 'Débutant / Apprenti' },
        { label: '1 à 3 ans', value: '1 à 3 ans' },
        { label: '3 à 5 ans', value: '3 à 5 ans' },
        { label: 'Plus de 5 ans (Senior / Expert)', value: 'Plus de 5 ans' },
      ],
    },
    {
      name: 'message',
      type: 'textarea',
      label: 'Présentation / Qualifications clés',
    },
    {
      name: 'gdprConsent',
      type: 'checkbox',
      required: true,
      label: 'Consentement RGPD',
    },
  ],
}
