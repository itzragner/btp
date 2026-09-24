# Spécifications SEO avancé, Performance, Accessibilité, RGPD (08-seo-performance-rgpd)

Ce document couvre la Phase 4 : finitions transverses sur ce qui a été construit en Phases 1-3,
avant les deux dernières étapes du projet (IA, Paiement).

## 🏗️ Décision : stockage des médias

Discuté explicitement avec le client : le stockage reste **local** (`public/media` + volume Docker
persistant, déjà prévu dans `docs/specs/05-deploiement-docker.md`), plutôt qu'un service cloud
(Cloudflare R2/S3). Cohérent avec le déploiement VPS déjà planifié, sans coût ni compte
supplémentaire. L'adaptateur S3 reste commenté et prêt dans `payload.config.ts` si le besoin
change (migration vers du serverless, montée en charge forte).

## 🔍 SEO avancé

- **JSON-LD `Product`** ajouté sur les fiches produits
  ([boutique/[slug]/page.tsx](../../src/app/(marketing)/boutique/[slug]/page.tsx)) : prix, devise,
  disponibilité (calculée depuis le stock produit ou la somme des stocks de variantes), vendeur.
- **`BreadcrumbList`** : déjà en place depuis les Phases 1-2 sur réalisations, produits, pôles
  d'activité et À propos (composant [Breadcrumbs.tsx](../../src/components/seo/Breadcrumbs.tsx)).
- **Sitemap** : `/boutique` et les fiches produits publiées y étaient déjà (ajoutés en Phase 2, cf.
  `docs/specs/06-boutique-ecommerce.md`) — rien à ajouter ici.

## ⚡ Performance (Core Web Vitals)

Audit de toutes les utilisations de `next/image` avec `fill` : chacune a un attribut `sizes`
correspondant à sa taille réelle affichée (évite de télécharger une image plus grande que
nécessaire). Vérifié sur l'ensemble du projet (page d'accueil, galeries réalisations/produits,
panier, social wall) — aucune régression trouvée depuis les corrections faites en Phase 1.

`priority` réservé aux images LCP probables (hero de l'accueil, image principale de la fiche
produit) — pas utilisé ailleurs pour ne pas concurrencer le chargement prioritaire.

## ♿ Accessibilité

Audit des boutons icône-seule (quantité panier, suppression d'article, partage) : tous ont déjà un
`aria-label` explicite (fait au fil des Phases 2-3). Aucune correction nécessaire.

## 🔐 RGPD

[politique-de-confidentialite/page.tsx](../../src/app/(marketing)/politique-de-confidentialite/page.tsx)
ne couvrait que le formulaire de devis. Étendu pour couvrir la boutique :
- Données collectées à la commande (identité, adresses de livraison/facturation, détail de
  commande) — section 1.
- Précision explicite : **aucune donnée bancaire n'est collectée ni stockée par GIC**, le paiement
  est traité directement par Stripe (anticipation de la Phase 7).
- Usage des données de commande (traitement, livraison, SAV) — section 2.
- Durée de conservation différenciée : 3 ans pour les leads sans suite (déjà en place), jusqu'à
  10 ans pour les commandes (obligations comptables, article L123-22 du Code de commerce) —
  section 3.

## ⚡ Anticipation des Phases Futures

Aucun changement de schéma de données. La mention Stripe dans la politique de confidentialité est
déjà correcte pour la Phase 7 : aucune modification à prévoir à ce moment-là.
