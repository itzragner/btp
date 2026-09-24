# Spécifications SEO & Optimisation Métadonnées (04-seo)

Le référencement naturel (SEO) est une exigence majeure du client. Ce document spécifie la structure technique mise en œuvre pour garantir une visibilité optimale sur les moteurs de recherche.

## 🔑 Mots-Clés Cibles & Fichier de Référence
Pour éviter d'inscrire les mots-clés en dur dans le code et permettre au client de les ajuster, la liste des mots-clés stratégiques est stockée séparément dans `docs/specs/seo.md` (qui sera créé à la racine).
Les métadonnées des pages dynamiques (réalisations) proviendront directement des champs renseignés par le client dans Payload.

---

## 🏗️ Structure Technique SEO

### 1. Titres & Descriptions (Next.js Metadata API)
Chaque page doit comporter des métadonnées uniques et optimisées.

- **Accueil** :
  - **Titre** : GIC - Entreprise de Rénovation Intérieure & VRD en Île-de-France
  - **Description** : Depuis 2019, GIC réalise vos travaux de rénovation d'intérieurs et d'aménagements extérieurs (VRD). Devis gratuit et garantie décennale.
- **Rénovation Intérieure** :
  - **Titre** : Rénovation Intérieure et Second Œuvre | GIC BTP
  - **Description** : Travaux de rénovation intérieure : isolation, plâtrerie, peinture, pose de carrelage et parquet. Découvrez notre savoir-faire de qualité.
- **VRD & Extérieurs** :
  - **Titre** : VRD, Terrassement et Aménagements Extérieurs | GIC BTP
  - **Description** : Travaux d'aménagements extérieurs, terrassement, pavage d'allées, pose de clôtures et création de terrasses pour particuliers et pros.
- **Réalisations** :
  - **Titre** : Nos Réalisations et Chantiers Récents | GIC
  - **Description** : Découvrez nos derniers chantiers de rénovation intérieure et de VRD. GIC, entreprise de confiance depuis 2019.
- **Détail d'une Réalisation** :
  - **Titre (Dynamique)** : `[Nom de la Réalisation] - Chantier GIC [Ville]`
  - **Description (Dynamique)** : `[Résumé du projet]` (limité à 160 caractères).

### 2. Balisage Sémantique Hn
- **Un seul H1 par page** : Correspondant au titre principal de la page.
- **Hiérarchie logique** : Les sections secondaires doivent utiliser des balises `H2`, et les sous-sections des `H3`. Aucune balise de titre ne doit être sautée (ex: passer de H1 à H3).

---

## 🗺️ Indexation & Sitemap Dynamique

### 1. Fichier Sitemap (`src/app/sitemap.ts`)
Génération dynamique au format XML listant toutes les pages du site :
- Les routes statiques (`/`, `/renovation-interieure`, `/vrd-amenagements-exterieurs`, `/realisations`, `/a-propos`, `/contact`, `/devis`).
- Les routes dynamiques des réalisations, récupérées directement via une requête API locale vers Payload CMS (ex: `/realisations/renovation-appartement-paris`).

### 2. Fichier Robots (`src/app/robots.ts`)
Génération du fichier `robots.txt` autorisant l'exploration de toutes les pages publiques, pointant vers le sitemap, et bloquant l'accès aux dossiers administratifs de Payload (ex: `/admin/*`, `/api/*`).

---

## 📊 Données Structurées JSON-LD

Des scripts JSON-LD doivent être injectés dans l'entête des pages clés pour aider Google à comprendre la nature de l'entreprise.

### 1. LocalBusiness (Page d'accueil & Contact)
```json
{
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "name": "Gestion Immobilière Consulting (GIC)",
  "image": "https://www.gic-consulting.fr/images/logo.png",
  "@id": "https://www.gic-consulting.fr/#organization",
  "url": "https://www.gic-consulting.fr",
  "telephone": "+33100000000",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Adresse du Siège",
    "addressLocality": "Ville",
    "postalCode": "Code Postal",
    "addressCountry": "FR"
  },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday"
    ],
    "opens": "08:00",
    "closes": "18:00"
  }
}
```

### 2. BreadcrumbList (Sur les pages de sous-catégories & détails)
Permet d'afficher le fil d'Ariane dans les résultats de recherche.

---

## 🖼️ Optimisation des Images
- **Composant `next/image`** : Utilisé systématiquement pour toutes les images du site (statiques et dynamiques issues de Payload).
- **Formats Modernes** : Next.js convertit automatiquement les images en WebP ou AVIF à la volée.
- **Balise `alt` obligatoire** : Configurée comme requise dans la collection `media` de Payload. L'application Next.js lèvera une erreur de compilation ou de validation si une image est affichée sans texte alternatif.
