# Prompt — Refonte visuelle du site GIC (page d'accueil + toutes les pages)

> À coller tel quel dans Antigravity IDE, à la racine du projet `project1`.

---

## Rôle et contexte

Tu es un développeur front-end senior et un directeur artistique spécialisé dans les sites d'entreprises du BTP haut de gamme. Tu travailles sur le site de **GIC — Gestion Immobilière Consulting** (marque « GIC Constructions — Bâtiment Travaux Public »). L'entreprise fait de la construction, de la rénovation, des travaux publics, du VRD et de l'aménagement en Île-de-France depuis 2019. Ses clients sont des particuliers, des professionnels et des collectivités.

**Stack existante (ne pas la changer) :** Next.js 16 (App Router) + TypeScript, Tailwind CSS v4 (`src/app/globals.css`, tokens dans `@theme inline`), shadcn/ui (`src/components/ui`), Payload CMS 3 + Postgres, lucide-react, pnpm.

⚠️ Avant d'écrire du code, lis `AGENTS.md` : cette version de Next.js a des changements incompatibles. Consulte la doc dans `node_modules/next/dist/docs/` (notamment `next/image` et `images` dans `next.config`) avant d'utiliser une API.

## Le retour du client (à satisfaire)

Le client trouve le site pas assez **éclatant, animé, moderne, dynamique et prestigieux**, surtout la page d'accueil. Pour lui, la première impression ne reflète pas son expertise ni son savoir-faire technique. Il veut :

- un visuel principal saisissant qui montre **la construction, la rénovation, les travaux publics, l'aménagement et la création d'espaces contemporains** : bâtiments récents et avant-gardistes, édifices élégants, espaces publics minimalistes, routes et aménagements urbains actuels, réalisations qui donnent une impression de **technicité, de précision et de maîtrise** ;
- idéalement une **composition de plusieurs types de réalisations** pour montrer l'étendue de ses compétences ;
- qu'en arrivant sur le site, le visiteur comprenne que GIC réalise des **projets complets, modernes et exigeants**, et pas seulement des travaux classiques ;
- une apparence **raffinée, professionnelle et actuelle**, avec plus de profondeur et de personnalité ;
- des visuels **cohérents avec son activité réelle**.

**Accroche imposée :** « GIC — Construire, rénover et aménager les espaces de demain. »

## Charte graphique (règles strictes)

- **Couleurs (les seules couleurs de marque autorisées) :**
  - Vert foncé principal `#345030` : boutons principaux, titres forts, fonds sombres.
  - Vert sauge `#719363` : accents, survols, petits libellés, filets. **Jamais** en couleur de titre ou de texte long sur fond blanc (contraste trop faible).
  - Anthracite `#3C3C3B` : texte courant et titres sur fond clair.
  - Neutres autorisés : blanc, gris très clairs (`#F4F6F3`, `slate-50`) et une variante très sombre du vert pour les sections immersives (`#1c2419` / `#141b12`).
  - Sur fond sombre, l'accent clair à utiliser est `#9cbf8c` (sauge éclaircie, lisible).
  - Interdit : bleu, orange, jaune chantier ou toute couleur hors charte dans l'interface.
- **Typographie :** Montserrat (déjà chargée via `next/font` dans `src/app/(marketing)/layout.tsx`). Titres en 800–900, éventuellement en majuscules avec un interlettrage serré. Petits libellés (eyebrows) en majuscules, 11–12 px, interlettrage large (`tracking-[0.2em]` à `[0.28em]`).
- **Logo :** utiliser uniquement les fichiers de `/public` (`logo.png`, `logo-horizontal.png`, `logo_icone.png`, `logo-negative.png` pour les fonds sombres). **Ne jamais** le recolorer, changer son opacité, le déformer ni le faire pivoter. Respecter une zone de protection autour, égale à la hauteur du « S » de CONSTRUCTIONS.
- **Esprit :** sobre, architectural, précis. Grands visuels, beaucoup d'espace, lignes fines, trame discrète de « plan technique ». Pas d'effets gadgets.

## Ce qui est déjà en place (à conserver et à utiliser comme base)

La page d'accueil a déjà été retravaillée. **Garde ces fichiers et appuie-toi dessus pour le reste du site :**

- `src/components/marketing/HeroShowcase.tsx` : hero plein écran avec 5 visuels en fondu (Construction, Rénovation, Aménagement, Travaux publics, VRD & terrassement), un léger zoom lent, l'accroche du client, une carte légende et une navigation avec barre de progression.
- `src/components/marketing/Reveal.tsx` : apparition au défilement (IntersectionObserver), qui respecte `prefers-reduced-motion`.
- `src/app/globals.css` : classes `gic-kenburns`, `gic-rise`, `gic-progress`, `gic-bob`, `gic-blueprint`, `gic-reveal`.
- `next.config.ts` : `images.remotePatterns` autorise `images.unsplash.com`.
- `src/app/(marketing)/page.tsx` : contient le hero, une barre de garanties, les deux pôles avec photo, la section sombre « Du terrassement aux finitions » (4 étapes), les partenaires, les réalisations, le mur social et le bloc devis.
- Les anciennes versions sont sauvegardées dans `docs/backup-accueil-2026-10-05/`.

## Travail demandé

### 0. Fondations communes (à faire en premier)

1. Ajoute dans `globals.css` des tokens nommés (`--brand-night: #1c2419`, `--brand-night-deep: #141b12`, `--brand-sage-light: #9cbf8c`), exposés dans `@theme inline`. Remplace progressivement les couleurs écrites en dur (`#345030`, `#719363`…) par les classes de tokens (`bg-primary`, `text-vert-fonce`, `bg-night`…).
2. **Corrige la couleur des titres :** les `h1`/`h2` des pages internes utilisent `text-secondary` (= `#719363`, contraste insuffisant). Passe-les en `text-ink` (`#3C3C3B`) ou `text-primary` (`#345030`) et garde le sauge pour les eyebrows.
3. Crée un composant réutilisable **`src/components/marketing/PageHero.tsx`** pour l'en-tête de toutes les pages internes :
   - bandeau sombre (`#1c2419`) avec photo de fond (`next/image`, `fill`, `priority`), voile dégradé, trame `gic-blueprint`, effet `gic-kenburns` léger ;
   - props : `eyebrow`, `title`, `highlight?` (partie du titre en `#9cbf8c`), `description`, `image`, `imageAlt`, `breadcrumbs?` (réutiliser `src/components/seo/Breadcrumbs.tsx` en version claire), `actions?` (CTA) ;
   - hauteur environ 55–65vh sur desktop (min. 420px), texte animé avec `gic-rise` et délais en cascade.
4. Crée **`src/components/marketing/SectionHeading.tsx`** (eyebrow + titre + sous-titre, alignement `left | center`, variante `light | dark`) et remplace tous les en-têtes de section répétés.
5. Crée **`src/components/marketing/CtaBand.tsx`**, une bande d'appel à l'action finale commune à toutes les pages : fond `#345030` avec trame, titre, texte et deux boutons (« Demander un devis » vers `/devis`, téléphone en `tel:`).
6. Mets les visuels du site dans **un seul fichier `src/lib/visuals.ts`** (src, alt, position) pour pouvoir remplacer facilement les photos d'illustration par les vraies photos de chantier du client.

### 1. Header (`src/components/marketing/Header.tsx`)

- Sur la page d'accueil, le header doit paraître **transparent au-dessus du hero** : position absolue/sticky, texte blanc et `logo-negative.png`. Au défilement, il passe en blanc semi-opaque avec flou, texte anthracite et logo couleur. Sur les autres pages, garde le comportement actuel (fond clair).
- Lien actif : petit filet `#719363` sous le libellé plutôt qu'un simple changement de couleur.
- Bouton « Demander un devis » : `#345030`, survol `#719363`, coins `rounded-xl`.
- Menu mobile : panneau plein écran sombre (`#1c2419`), liens en grand, apparition animée, et le corps de page bloqué pendant l'ouverture.
- Si le header devient transparent sur l'accueil, ajuste la hauteur du hero dans `HeroShowcase.tsx` (`h-[100svh]`) pour qu'il passe sous le header.

### 2. Page d'accueil (`src/app/(marketing)/page.tsx`) : peaufiner, pas tout refaire

- Garde `HeroShowcase`. Vérifie le rendu avec les vraies images et la lisibilité du texte sur chaque photo. Ajuste `position` et le voile si besoin.
- Ajoute, entre le bloc « deux pôles » et la section sombre, un **bandeau de chiffres clés animés** (compteur qui démarre quand il apparaît à l'écran) : « Depuis 2019 », « 3 types de clients : particuliers, pros, collectivités », « Garantie décennale », « Île-de-France ». ⚠️ **N'invente aucun chiffre** (nombre de chantiers, m², CA…). Prévois des emplacements avec un commentaire `// TODO: chiffre à confirmer par le client`.
- Section « Réalisations récentes » : passe en **grille éditoriale asymétrique** (1 grande carte + 2 petites) avec la catégorie, le lieu et l'année en surimpression, et un survol avec zoom.
- Bloc devis final : remplace-le par `CtaBand`.
- Rythme des fonds : alterne clair / sombre / clair pour donner de la profondeur, sans plus de deux sections sombres d'affilée.

### 3. Pages métiers : `renovation-interieure/page.tsx` et `vrd-amenagements-exterieurs/page.tsx`

Même structure pour les deux :
1. `PageHero` avec une photo du métier (intérieur rénové contemporain / voirie et aménagement extérieur).
2. Introduction en deux colonnes : texte + photo, avec un léger décalage graphique (cadre en filet `#719363`).
3. **Grille des prestations** en cartes avec icônes lucide, au survol fond `#345030` et texte blanc (s'inspirer des 4 étapes de l'accueil).
4. Section « Notre méthode » en 4 étapes (réutiliser le design de l'accueil, extrait en composant `ProcessSteps.tsx`).
5. 3 réalisations liées au pôle (requête Payload `where: { pole: { equals: 'renovation' | 'vrd' } }` avec repli sur les données de démonstration existantes).
6. FAQ courte en accordéon (3–4 questions réalistes, sans engagement chiffré).
7. `CtaBand`.

### 4. `realisations/page.tsx` et `realisations/[slug]/page.tsx`

- Liste : `PageHero` + filtres par pôle sous forme de « pills » animées (`RealisationsClient.tsx`) + grille masonry ou éditoriale, avec les cartes qui apparaissent en cascade (`Reveal`).
- Détail : grande image d'ouverture plein écran avec le titre en surimpression, fiche technique dans une colonne collante (client, lieu, année, pôle, surface si disponible), galerie avec lightbox (`ProjectGallery.tsx`), puis « Projets similaires » et `CtaBand`.

### 5. `a-propos/page.tsx`

- `PageHero` : « Bâtir avec exigence depuis 2019 ».
- Section manifeste : grande citation en Montserrat 800 sur fond clair, avec un filet vert.
- « Notre savoir-faire » et « Nos engagements » en cartes harmonisées (`SectionHeading`).
- « Des solutions pour chaque profil » : 3 cartes avec image (Particuliers / Professionnels / Collectivités).
- Partenaires : réutiliser `PartnerMarquee`.
- Frise chronologique simple : 2019 création, puis étapes **à compléter par le client** (`TODO`).

### 6. `contact/page.tsx`, `devis/page.tsx`

- `PageHero` en version compacte (environ 40vh).
- Contact : coordonnées en cartes avec icônes, horaires, zone d'intervention (Île-de-France) avec une carte stylisée ou un visuel, et un bouton vers `/devis`.
- Devis : formulaire `DevisForm.tsx` dans une carte blanche surélevée qui chevauche le hero, avec une colonne latérale de réassurance (réponse sous 48 h, devis gratuit, garantie décennale). Champs aux couleurs de la charte (focus `ring-[#345030]`). **Ne pas toucher** à la logique (server action `leads.ts`, validation zod).

### 7. `recrutement`, `boutique`, `panier`, `commande`, `mentions-legales`, `politique-de-confidentialite`

- Appliquer `PageHero` (compact pour les pages légales) et `SectionHeading`, et harmoniser cartes, boutons et champs.
- Boutique : cartes produits harmonisées (coins `rounded-2xl`, survol avec zoom, prix en `#345030`). **Ne pas toucher** à la logique panier/Stripe.

### 8. Footer (`src/components/marketing/Footer.tsx`)

- Fond `#1c2419` avec trame `gic-blueprint` très légère, `logo-negative.png`, l'accroche « Construire, rénover et aménager les espaces de demain. » et 4 colonnes (Expertises, Entreprise, Contact, Réseaux). Ligne du bas : mentions légales, confidentialité, ©.

## Visuels : règles

- Le client exige des visuels **cohérents avec son activité réelle** : bâtiments contemporains, rénovation intérieure haut de gamme, voirie, VRD, terrassement, aménagements urbains minimalistes. **Aucune** image avec le logo ou la marque d'une autre entreprise (l'ancienne image `images/placeholders/hero_bg.png` montrait des casques « ARC » : ne plus jamais l'utiliser). Pas d'images de travaux « artisanaux » vieillots.
- En attendant les photos réelles du client, utilise des photos Unsplash **gratuites (licence Unsplash, pas Unsplash+)**, centralisées dans `src/lib/visuals.ts`. Chaque image doit avoir un `alt` descriptif en français.
- Toutes les images passent par `next/image` avec un `sizes` adapté. Seule l'image du hero au-dessus de la ligne de flottaison a `priority`.

## Animations : règles

- Utiliser les utilitaires existants (`gic-rise`, `gic-reveal`/`Reveal`, `gic-kenburns`) et uniquement CSS + IntersectionObserver. **Pas de nouvelle librairie** (pas de framer-motion / GSAP) sauf nécessité réelle.
- Durées entre 0,5 et 0,9 s, courbe `cubic-bezier(.2,.7,.2,1)`, apparitions en cascade de 100–150 ms.
- Toujours respecter `prefers-reduced-motion` (animations coupées, contenu visible).
- Ne pas mettre `transition-colors` sur un élément enveloppé dans `Reveal` (cela annule l'animation d'apparition) : utiliser `transition-all`.

## Contraintes de qualité

- Responsive parfait à 375, 768, 1024, 1440 et 1920 px, sans défilement horizontal.
- Accessibilité : contraste AA, focus visible, `aria-label` sur les boutons-icônes, un seul `h1` par page, hiérarchie des titres respectée.
- SEO : conserver `metadata`, `JsonLd`, `Breadcrumbs`, `sitemap.ts`. Ne casser aucune route.
- Ne pas modifier : collections Payload, `payload.config.ts`, server actions, logique panier/commande, emails.
- Textes en français, ton professionnel et assuré, **sans promesses chiffrées inventées**.
- `pnpm lint` et `pnpm build` doivent passer sans erreur.

## Méthode de travail

1. Lis les fichiers concernés et la doc Next.js locale, puis propose-moi un **plan court** (liste des fichiers créés/modifiés) avant de coder.
2. Avance **par lots** : (a) fondations + Header + Footer, (b) accueil, (c) pages métiers, (d) réalisations, (e) à propos / contact / devis, (f) autres pages.
3. Après chaque lot : lance `pnpm build`, ouvre la page dans le navigateur, vérifie desktop et mobile, puis résume ce qui a changé.
4. Termine par une **checklist de conformité à la charte** (couleurs, logo, typographie) et la liste des `TODO` à faire valider par le client (chiffres, photos réelles, frise).
