import type { CollectionAfterReadHook } from 'payload'

/**
 * Marque un document comme "lu" dès qu'un admin ouvre sa fiche individuelle dans /admin. Utilisé
 * sur les collections de type boîte de réception (Leads, CompanyRequests, JobApplications) pour
 * donner un vrai statut lu/non-lu sans action manuelle.
 *
 * Le signal fiable ici n'est PAS `findMany` : `findByID` (vraie ouverture de fiche par un admin)
 * le laisse à `undefined`, exactement comme `create()` et `deleteByID()` qui appellent aussi ce
 * même hook `afterRead` de collection en interne pour formater le document qu'ils renvoient (voir
 * node_modules/payload/dist/collections/operations/{create,deleteByID,findByID}.js). `findMany`
 * seul ne permet donc de filtrer que les vues LISTE (`find`, qui le passe à `true`), pas ces deux
 * autres cas.
 *
 * Le signal fiable est `query` : c'est le SEUL des quatre opérations (`find`, `findByID`,
 * `create`, `deleteByID`) qui le transmet à ce hook (`query: findOneArgs.where`, un objet non-vide
 * du type `{ id: { equals: <id> } }`) — `create`/`deleteByID` ne le définissent jamais. On s'appuie
 * donc sur `query` pour ne réagir qu'à un vrai `findByID`.
 *
 * Ce n'est pas qu'une question d'exactitude : agir pendant `create`/`deleteByID` est activement
 * dangereux, pas juste incorrect. Historique des deux bugs rencontrés en testant chaque approche :
 *  1. Avec seulement `!findMany` (sans `query`) : chaque nouvelle soumission de formulaire se
 *     retrouvait marquée "lue" dès sa création, avant même qu'un admin ne l'ouvre.
 *  2. En essayant de corriger (1) en gardant `!findMany` et en évitant de partager `req` (donc la
 *     transaction Postgres) avec l'opération englobante : supprimer un document NON LU depuis
 *     /admin provoquait un DEADLOCK. `deleteByID` supprime la ligne AVANT d'appeler `afterRead`
 *     pour formater sa réponse ; l'update de ce hook, dans sa propre transaction, tentait alors de
 *     verrouiller une ligne dont la suppression (non committée) était déjà verrouillée par la
 *     transaction englobante — qui elle-même attendait que ce hook se termine pour committer.
 *     Blocage mutuel. Filtrer sur `query` élimine le problème à la racine : ce hook ne s'exécute
 *     plus jamais pendant `create`/`deleteByID`, donc plus besoin de bidouiller le partage de
 *     transaction — `req` peut être transmis normalement (sûr ici car `findByID` est une simple
 *     lecture qui ne verrouille rien).
 *
 * `overrideAccess: true` est nécessaire ici : l'accès `update` de ces collections est réservé aux
 * admins authentifiés, ce qui est déjà garanti pour arriver jusqu'à ce hook (ces collections ont
 * aussi `read` réservé aux admins), mais l'appel interne à `payload.update` doit explicitement
 * contourner le check d'accès plutôt que de le re-déclencher.
 */
export function markAsReadOnView(collectionSlug: string): CollectionAfterReadHook {
  return async ({ doc, req, findMany, query }) => {
    if (!findMany && query && doc && doc.isRead === false) {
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
