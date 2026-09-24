# Spécifications de la Boutique E-commerce (06-boutique-ecommerce)

Ce document décrit la Phase 2 : la boutique e-commerce dans sa version « fonctionnalités
générales ». Le paiement en ligne réel (Stripe) est volontairement **hors scope** de cette
phase — voir `10-integration-paiement-stripe.md` (Phase 7, dernière étape du projet). Les
commandes sont enregistrées avec le statut `pending_payment` ; la Phase 7 ne fera que brancher
Stripe sur ce flux déjà fonctionnel, sans le modifier.

## 🗄️ Collections Payload

### `Products` ([src/collections/Products.ts](../../src/collections/Products.ts))
- `name`, `slug` (auto-généré comme `Realisations`), `status` (`draft` / `published`).
- `shortDescription`, `description` (richText).
- `images` (relationship `media`, hasMany, requis).
- `price` / `compareAtPrice` : **en centimes** (entier), pour éviter les erreurs d'arrondi.
- `sku`, `category` (`materiaux` / `entretien` / `decoration` / `outillage`).
- `weight` (kg, utilisé pour le calcul de livraison), `stock` (global, si pas de variantes).
- `variants` (array optionnel) : `label`, `priceModifier` (centimes, peut être négatif), `stock`.
  Si des variantes existent, le client **doit** en choisir une ; le prix et le stock de la
  variante prévalent sur les champs globaux du produit.
- `relatedRealisation` : lien optionnel vers une `Realisation`, anticipé dans
  `01-content-model.md`.

### `Orders` ([src/collections/Orders.ts](../../src/collections/Orders.ts))
- `orderNumber` (généré côté serveur, format `GIC-<timestamp36>-<suffixe>`).
- `status` : `pending_payment` (défaut) → `paid` → `processing` → `shipped` → `delivered`, plus
  `cancelled` / `refunded`. La Phase 7 se contente de faire passer `pending_payment` → `paid`.
- `customerName` / `customerEmail` / `customerPhone`, `shippingAddress` (group), `billingAddress`
  (group, conditionnel sur `billingSameAsShipping`).
- `items` (array) : `product` (relation), `productName`, `variantLabel`, `quantity`, `unitPrice`
  **figés au moment de la commande** (une baisse/hausse de prix ultérieure ne modifie pas les
  commandes déjà passées).
- `subtotal`, `shippingCost`, `total` (centimes), `stripeSessionId` / `stripePaymentIntentId`
  (vides, réservés à la Phase 7).
- Accès : `create` public (comme `Leads`, via Server Action), `read`/`update`/`delete` réservés
  aux admins connectés.

## 🛒 Panier (client-side)

[src/lib/cart/CartContext.tsx](../../src/lib/cart/CartContext.tsx) fournit un `CartProvider`
(monté dans [src/app/(marketing)/layout.tsx](../../src/app/(marketing)/layout.tsx), donc partagé
entre le site vitrine et la boutique — les deux vivent dans le même groupe de routes, voir la note
sur les *root layouts* ci-dessous) et un hook `useCart()`. Le panier est un panier **invité**, persistant en
`localStorage` (clé `gic-cart`), sans collection Payload dédiée. Le
[Header](../../src/components/marketing/Header.tsx) affiche un badge avec le nombre d'articles.

Les prix affichés dans le panier sont indicatifs (capturés au moment de l'ajout) : le total
définitif est **toujours recalculé côté serveur** à la commande (voir ci-dessous), jamais fait
confiance au panier client.

## 🚚 Calcul des frais de livraison

[src/lib/shop/shipping.ts](../../src/lib/shop/shipping.ts) : règle simple sans API transporteur,
suffisante pour la phase générale.
- Franco de port au-delà de 150 € de sous-total.
- Sinon, forfait par palier de poids total de la commande (5,90 € jusqu'à 5kg, 9,90 € jusqu'à
  20kg, 19,90 € jusqu'à 50kg, 39,90 € au-delà).

## ⚡ Flux Panier → Commande

```mermaid
graph TD
    A[Ajout au panier] --> B[/panier - édition quantités/]
    B --> C[/commande - formulaire coordonnées + adresse/]
    C --> D{Validation Zod + honeypot + rate-limit}
    D -- Invalide --> C
    D -- Valide --> E[Recalcul serveur : prix, stock, livraison]
    E -- Stock insuffisant / produit indisponible --> C
    E -- OK --> F[Création de la commande Payload - pending_payment]
    F --> G[Décrément du stock produit/variante]
    G --> H[Email de notification à GIC + email de confirmation au client]
    H --> I[/commande/confirmation/[orderNumber]/]
```

Server Action : [src/app/actions/orders.ts](../../src/app/actions/orders.ts)
(`createOrderAction`). Réutilise les patterns déjà en place pour `Leads` :
[rate-limit.ts](../../src/lib/rate-limit.ts) (5 commandes / IP / heure), honeypot (`faxNumber`),
[resend.ts](../../src/lib/email/resend.ts) et deux nouveaux templates dans
[templates.ts](../../src/lib/email/templates.ts) (`getOrderNotificationEmailTemplate`,
`getOrderConfirmationEmailTemplate`).

Le décrément de stock est **best-effort** (une mise à jour Payload par produit après création de
la commande, non transactionnelle). Pour le volume attendu d'une boutique BTP secondaire, ce
niveau de rigueur est suffisant ; une vraie réservation de stock transactionnelle serait à
envisager si la boutique devenait un canal de vente principal à fort trafic.

## 🖥️ Pages (`src/app/(marketing)/`)

> Les routes boutique vivent dans le groupe `(marketing)` (et non un groupe `(shop)` séparé comme
> envisagé initialement) : Next.js n'autorise qu'un seul `<html>/<body>` par groupe de routes
> racine, et Payload fournit déjà le sien pour `(payload)`. Avoir un deuxième groupe frontend
> aurait dupliqué inutilement le layout (fonts, `CartProvider`, cookie banner). Cela n'a aucun
> impact sur les URLs : les groupes de routes ne sont jamais présents dans le chemin final.

| Route | Description |
| :--- | :--- |
| `/boutique` | Catalogue, filtrage par catégorie côté client (pattern identique à `RealisationsClient`). |
| `/boutique/[slug]` | Fiche produit : galerie (réutilise `ProjectGallery`), sélecteur de variante/quantité, description riche. |
| `/panier` | Édition du panier, estimation des frais de livraison, CTA vers `/commande`. |
| `/commande` | Formulaire de coordonnées + adresse (React Hook Form + Zod, pattern `DevisForm`), récapitulatif. |
| `/commande/confirmation/[orderNumber]` | Page de remerciement, statut « en attente de paiement ». |

`/panier` et `/commande` sont exclues du sitemap et bloquées dans `robots.ts` (pages
transactionnelles, non indexables). `/boutique` et les fiches produits publiées sont ajoutées au
sitemap dynamique.

## 🧪 Mode démonstration (catalogue vide)

Tant qu'aucun produit n'est publié dans Payload, `/boutique` et `/boutique/[slug]` affichent un
catalogue de démonstration ([fallback-products.ts](../../src/lib/shop/fallback-products.ts)),
selon le même principe que les réalisations de démonstration de la Phase 1. **Ces produits de
démonstration ne sont pas commandables** : `createOrderAction` détecte les identifiants non
numériques (`fallback-*`) et renvoie une erreur explicite invitant à contacter GIC directement.
Le tunnel de commande n'est donc pleinement fonctionnel qu'une fois de vrais produits publiés
dans `/admin`.

## ⚡ Anticipation des Phases Futures

- **Phase 6 (IA)** : aucun impact sur ce module.
- **Phase 7 (Stripe)** : `Orders.stripeSessionId` / `stripePaymentIntentId` sont déjà prévus. Le
  formulaire `/commande` créera une Stripe Checkout Session au lieu d'enregistrer directement la
  commande en `pending_payment` ; un webhook fera passer le statut à `paid`. Aucun changement de
  schéma de données n'est anticipé.
