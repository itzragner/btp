import type { Access, CollectionConfig, FieldAccess, Where } from 'payload'
import { APIError } from 'payload'

/**
 * Rôles admin :
 * - superadmin : compte "propriétaire". Personne ne peut le supprimer ni le rétrograder depuis
 *   l'admin (pas même lui-même) ; seuls les superadmins peuvent le modifier.
 * - admin : accès normal au back-office.
 *
 * Retirer un superadmin n'est possible que directement en base, volontairement.
 */
export const ROLES = ['superadmin', 'admin'] as const
export type Role = (typeof ROLES)[number]

const isSuperAdmin = (user: unknown): boolean =>
  Boolean(user && typeof user === 'object' && (user as { role?: string }).role === 'superadmin')

const notSuperAdmin: Where = { role: { not_equals: 'superadmin' } }

// Un admin peut modifier les autres admins et son propre compte, mais pas un superadmin.
const canUpdateUser: Access = ({ req: { user } }) => {
  if (!user) return false
  if (isSuperAdmin(user)) return true
  return { or: [notSuperAdmin, { id: { equals: user.id } }] }
}

// Personne ne peut supprimer un superadmin.
const canDeleteUser: Access = ({ req: { user } }) => {
  if (!user) return false
  return notSuperAdmin
}

// Seul un superadmin peut attribuer ou changer un rôle.
const superAdminOnlyField: FieldAccess = ({ req: { user } }) => isSuperAdmin(user)

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['email', 'name', 'role'],
  },
  access: {
    update: canUpdateUser,
    delete: canDeleteUser,
  },
  hooks: {
    beforeChange: [
      async ({ data, operation, originalDoc, req }) => {
        // Le tout premier compte (écran "Créer le premier utilisateur") devient superadmin.
        if (operation === 'create') {
          const { totalDocs } = await req.payload.count({ collection: 'users', req })
          if (totalDocs === 0) data.role = 'superadmin'
        }
        // Un superadmin ne peut jamais être rétrogradé depuis l'admin ou l'API.
        if (operation === 'update' && originalDoc?.role === 'superadmin' && data.role && data.role !== 'superadmin') {
          throw new APIError('Un superadmin ne peut pas être rétrogradé.', 403, undefined, true)
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'role',
      label: 'Rôle',
      type: 'select',
      required: true,
      defaultValue: 'admin',
      saveToJWT: true,
      options: [
        { label: 'Superadmin (protégé)', value: 'superadmin' },
        { label: 'Admin', value: 'admin' },
      ],
      access: {
        create: superAdminOnlyField,
        update: superAdminOnlyField,
      },
      admin: {
        position: 'sidebar',
        description: 'Un superadmin ne peut être ni supprimé ni rétrogradé.',
      },
    },
  ],
}
