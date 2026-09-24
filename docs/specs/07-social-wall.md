# Spécifications Social Wall & Réseaux Sociaux (07-social-wall)

Ce document couvre la Phase 3 : le flux social dynamique et les liens/boutons de partage
demandés par le cahier des charges (§4 "Réseaux Sociaux & Social Wall").

## 🧩 Choix technique : widget d'embed plutôt qu'intégration Graph API

Construire une vraie intégration Instagram/Facebook Graph API nécessite une revue d'application
Meta, un compte business vérifié et la gestion de tokens longue durée — disproportionné pour une
« fonctionnalité générale ». À la place :

- [SocialWall.tsx](../../src/components/marketing/SocialWall.tsx) affiche un `<iframe>` pointant
  vers un widget tiers (format [SnapWidget](https://snapwidget.com), un embed simple sans script
  JS ni SDK) dès que `NEXT_PUBLIC_SOCIAL_WALL_WIDGET_ID` est renseigné dans `.env`.
- **Tant que la variable n'est pas configurée**, le composant affiche une galerie de secours
  construite à partir des dernières réalisations publiées (même logique que les autres fallbacks
  du site — cf. `RealisationsClient`), pour que la section ne soit jamais vide en démo. Ce
  fallback n'est pas un vrai flux Instagram : c'est un point de départ visuel, remplacé
  automatiquement dès que le widget est configuré.
- D'autres fournisseurs d'embed (Behold.so, Elfsight) fonctionnent sur le même principe si
  SnapWidget ne convient pas ; il suffit d'adapter l'URL de l'iframe dans `SocialWall.tsx`.

Affiché sur la page d'accueil ([page.tsx](../../src/app/(marketing)/page.tsx)), entre les
réalisations récentes et la section de réassurance.

## 🔗 Liens vers les profils sociaux

Centralisés dans [organization.ts](../../src/lib/seo/organization.ts) (`socialLinks`), au même
titre que le téléphone/l'adresse. **Comptes de démonstration, marqués
`{{À VALIDER CLIENT}}`** : à remplacer par les vrais profils Instagram/Facebook/Pinterest de GIC.

- Footer : icônes Instagram / Facebook / Pinterest sous les coordonnées, sur toutes les pages
  (marketing + boutique, le Footer étant partagé).
- Header : **volontairement absent**. Le header a déjà 7 liens de navigation + téléphone + panier
  + CTA ; y ajouter 3 icônes sociales aurait recréé le problème de débordement corrigé
  juste avant cette phase. Le Footer, présent sur chaque page, est l'emplacement standard pour ce
  type de lien et suffit à répondre à l'exigence du cahier des charges.

Icônes : [SocialIcons.tsx](../../src/components/icons/SocialIcons.tsx) — lucide-react n'inclut
plus d'icônes de marques déposées (Instagram/Facebook/Pinterest en ont été retirées), donc ces
trois icônes sont de simples SVG dessinés à la main, stylés pour rester cohérents avec le reste
des icônes lucide du site.

## 🔗 Boutons de partage

[ShareButtons.tsx](../../src/components/marketing/ShareButtons.tsx), affiché sous le titre de
chaque fiche réalisation ([realisations/[slug]/page.tsx](../../src/app/(marketing)/realisations/[slug]/page.tsx)) :
- Partage Facebook et Pinterest via les URLs d'intention standard (`sharer.php`,
  `pinterest.com/pin/create/button`), sans dépendance JS tierce.
- Bouton « Copier le lien » (Clipboard API), avec confirmation visuelle et toast.
- Pinterest reçoit l'image principale du chantier en paramètre `media`, ce qui produit un pin
  visuel correct sans configuration supplémentaire.

## ⚡ Anticipation des Phases Futures

Aucun impact sur les Phases 6 (IA) et 7 (Stripe). Si un vrai compte Instagram Business est
disponible plus tard, la seule action requise est de renseigner
`NEXT_PUBLIC_SOCIAL_WALL_WIDGET_ID` — aucun changement de code.
