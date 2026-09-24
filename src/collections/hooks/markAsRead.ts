import type { CollectionAfterReadHook } from 'payload'

/**
 * Marque un document comme "lu" dès qu'un admin ouvre sa fiche individuelle dans /admin (pas
 * quand il consulte juste la liste — Payload distingue les deux via `findMany`). Utilisé sur les
 * collections de type boîte de réception (Leads, CompanyRequests, JobApplications) pour donner
 * un vrai statut lu/non-lu sans action manuelle.
 *
 * Piège : `payload.create()` appelle en interne ce même hook `afterRead` de collection pour
 * formater le document qu'il renvoie (voir node_modules/payload/dist/collections/operations/
 * create.js), et il le fait SANS jamais définir `findMany` (donc `undefined`, indiscernable du
 * `undefined` que renvoie aussi `findByID` lors d'une vraie ouverture de fiche par un admin). Sans
 * garde-fou supplémentaire, chaque nouvelle soumission de formulaire se retrouvait donc marquée
 * "lue" dès sa création, avant même qu'un admin ne l'ouvre. Les Server Actions qui créent ces
 * documents (src/app/actions/leads.ts, src/app/actions/recruitment.ts) passent donc
 * `context: { skipMarkAsRead: true }` à `payload.create()`, qu'on vérifie ici pour ignorer cet
 * appel-là spécifiquement.
 *
 * `overrideAccess: true` est nécessaire ici : l'accès `update` de ces collections est réservé aux
 * admins authentifiés, ce qui est déjà garanti pour arriver jusqu'à ce hook (ces collections ont
 * aussi `read` réservé aux admins), mais l'appel interne à `payload.update` doit explicitement
 * contourner le check d'accès plutôt que de le re-déclencher.
 */
export function markAsReadOnView(collectionSlug: string): CollectionAfterReadHook {
  return async ({ doc, req, findMany, context }) => {
    if (!findMany && !context?.skipMarkAsRead && doc && doc.isRead === false) {
      try {
        await req.payload.update({
          collection: collectionSlug as any,
          id: doc.id,
          data: { isRead: true },
          overrideAccess: true,
          req,
        })
        doc.isRead = true
      } catch (error) {
        req.payload.logger.warn(`Failed to auto-mark ${collectionSlug} #${doc.id} as read: ${error}`)
      }
    }
    return doc
  }
}
