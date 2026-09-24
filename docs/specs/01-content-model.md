# Spécifications du Modèle de Données Payload (01-content-model)

Ce document détaille les collections Payload CMS et les champs configurés pour répondre aux besoins de la Phase 1, tout en anticipant les extensions des Phases 2 et 3.

## 🗄️ Collections Payload (Phase 1)

### 1. Users (Utilisateurs de l'administration)
- **Slug** : `users`
- **Champs** :
  - `email` (fourni par défaut, requis, unique)
  - `name` (text, requis, pour l'affichage)
  - **Permissions** : Accès complet pour les administrateurs.

### 2. Media (Médias et Images)
- **Slug** : `media`
- **Upload** : Activé
  - Enregistrement local sur le disque dans le dossier `/public/media`.
  - Types de fichiers : images (jpg, png, webp, avif, svg).
  - Redimensionnements d'images (thumbnails, card, hero) pour optimiser les performances Next.js.
- **Champs** :
  - `alt` (text, **requis**, validation stricte, pour l'accessibilité et le SEO).
- **Notes d'implémentation** : Conserver l'adaptateur S3 (ex: AWS S3 ou Cloudflare R2) commenté dans la configuration de Payload.

### 3. Realisations (Projets et Chantiers réalisés)
- **Slug** : `realisations`
- **Champs** :
  - `title` (text, requis)
  - `slug` (text, requis, unique, indexé, autogénéré à partir du titre)
  - `pole` (select, requis, options: `renovation` [Rénovation d'intérieurs], `vrd` [VRD & Aménagements extérieurs])
  - `summary` (textarea, requis, max 200 caractères, pour la liste et le SEO)
  - `content` (richText, requis, pour le détail du projet)
  - `gallery` (relationship, multiple, collection: `media`, requis, minimum 1 image)
  - `location` (text, requis, ex: "Paris 15e", "Nice")
  - `year` (number, requis, validation min: 2019, max: année en cours)
  - `client` (text, requis, ex: "Particulier", "Mairie de X")

### 4. Partners (Partenaires et Références)
- **Slug** : `partners`
- **Champs** :
  - `name` (text, requis, unique)
  - `logo` (relationship, collection: `media`, requis)

### 5. Pages (Contenu des pages vitrine)
Cette collection permet d'éditer le contenu des pages vitrine sans modifier le code.
- **Slug** : `pages`
- **Champs** :
  - `title` (text, requis)
  - `slug` (text, requis, unique, indexé)
  - `metaTitle` (text, requis, SEO)
  - `metaDescription` (textarea, requis, SEO)
  - `layout` (blocks) :
    - Block `Hero` (title, subtitle, image, ctaLabel, ctaLink)
    - Block `Content` (richText)
    - Block `Features` (list of title, description, icon)

### 6. Leads (Formulaire de demande de devis & contacts)
- **Slug** : `leads`
- **Accès** : Création publique (Server Action), Lecture seule dans l'administration pour éviter les modifications manuelles. Export CSV activé.
- **Champs** :
  - `projectType` (select, requis, options : `renovation`, `vrd`)
  - `clientType` (select, requis, options : `particulier`, `professionnel`, `collectivite`)
  - `description` (textarea, requis)
  - `approximateSurface` (number, optionnel, surface en m²)
  - `location` (text, requis, ville ou code postal)
  - `desiredDeadline` (select, requis, options : `urgent` [Moins d'un mois], `medium` [1 à 3 mois], `long` [Plus de 3 mois])
  - `name` (text, requis, nom complet)
  - `email` (email, requis)
  - `phone` (text, requis)
  - `gdprConsent` (checkbox, requis, true uniquement)
  - `source` (select, requis, options : `website_form` [Formulaire site web], `chatbot` [Réservé Phase 3], par défaut `website_form`)

## ⚡ Anticipation des Phases Futures

- **Phase 2 (E-commerce)** :
  - Ajout des collections `products` (nom, slug, description, prix, images, stock) et `orders` (référence, client, produits, total, statut de paiement Stripe).
  - Liaison potentielle entre `realisations` et certains `products` utilisés sur le chantier.
- **Phase 3 (IA)** :
  - La collection `leads` possède déjà le champ `source` pour distinguer les prospects qualifiés par le chatbot IA (`chatbot`) de ceux venant du formulaire web.
