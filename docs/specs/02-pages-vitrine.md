# Spécifications des Pages Vitrines (02-pages-vitrine)

Ce document détaille l'organisation, le contenu et le maillage des pages publiques du site vitrine GIC (Phase 1). Toutes les routes et l'interface utilisateur sont en français.

## 🧭 Plan du Site & Structure de Navigation

L'en-tête (Header) et le pied de page (Footer) sont présents sur toutes les pages.
- **Header** : Logo GIC, Liens de navigation (`Accueil`, `Rénovation Intérieure`, `Aménagements Extérieurs`, `Réalisations`, `À Propos`, `Contact`), Bouton d'action principal `Demander un Devis` (accentué).
- **Footer** : Logo, Liens légaux (Mentions Légales, Politique de Confidentialité), Coordonnées (Téléphone, Email, Adresse), Horaires, Liens rapides.

---

## 📄 Détail des Pages (Phase 1)

### 1. Accueil (`/`)
Page d'entrée majeure du site, visant à convertir le trafic en demandes de devis.
- **Section Hero** :
  - Accroche : "Expert du bâtiment et de l'aménagement depuis 2019"
  - Sous-titre : Rénovation intérieure haut de gamme & aménagement extérieur / VRD pour particuliers, professionnels et collectivités.
  - Deux boutons d'action : `Demander un Devis` (Principal) | `Nos Réalisations` (Secondaire).
  - Image de fond : Réalisation GIC marquante (récupérée du CMS).
- **Section Pôles d'Activité** :
  - Présentation côte à côte des 2 cœurs de métier avec liens clairs :
    1. **Rénovation Intérieure** (peinture, isolation, aménagement).
    2. **VRD & Aménagements Extérieurs** (terrassement, pavage, terrasses).
- **Section Réalisations Récentes** :
  - Affiche les 3 derniers chantiers publiés sur le CMS avec image, pôle et résumé.
- **Bandeau Partenaires** :
  - Défilement fluide des logos des partenaires (Colas, Bouygues, Citeos, Sanofi, Disneyland Paris, etc.) récupérés depuis la collection `partners` de Payload.
- **Section Réassurance** :
  - 4 points forts clés : Garantie Décennale, Fondé en 2019 (expérience), Proximité, Respect des Délais.
- **CTA Final** :
  - Appel à l'action invitant à demander un devis gratuit.

### 2. Rénovation Intérieure (`/renovation-interieure`)
Pôle d'activité Second Œuvre et Aménagement.
- **Contenu** :
  - **Second œuvre & Aménagement** : Optimisation d'espace, pose de cloisons, plâtrerie.
  - **Isolation** : Isolation thermique et acoustique des murs et combles (éligibilité aides).
  - **Peinture & Revêtements** : Peinture d'intérieurs, pose de parquets, carrelages et sols souples.
- **Galerie d'inspiration** : Photos filtrées sur le pôle Rénovation.
- **CTA** : Bouton redirigeant vers `/devis` avec le paramètre `?pole=renovation`.

### 3. VRD & Aménagements Extérieurs (`/vrd-amenagements-exterieurs`)
Pôle d'activité Aménagement paysager et gros œuvre extérieur.
- **Contenu** :
  - **Terrassement & Gros œuvre** : Préparation de sols, fondations de terrasses.
  - **Pavage & Allées** : Pavage en pierre, béton désactivé, création d'allées de garage ou piétonnes.
  - **Terrasses** : Conception de terrasses en bois, composite ou dalles.
  - **Aménagements Paysagers** : Clôtures, engazonnement, maçonnerie paysagère.
- **Galerie d'inspiration** : Photos filtrées sur le pôle VRD.
- **CTA** : Bouton redirigeant vers `/devis` avec le paramètre `?pole=vrd`.

### 4. Liste des Réalisations (`/realisations`)
Page dynamique listant les chantiers de l'entreprise.
- **Filtrage interactif** (côté client, ultra-rapide) :
  - Tous les projets | Rénovation Intérieure | VRD & Extérieur.
- **Affichage sous forme de grille** :
  - Chaque carte affiche : image principale, titre, pôle, année, lieu. au survol, l'image zoome légèrement.

### 5. Détail d'une Réalisation (`/realisations/[slug]`)
Fiche projet complète alimentée par le CMS.
- **Header du Projet** : Titre, pôle, localisation (ex: "Meudon"), année de livraison, client (ex: "Particulier" ou "Bouygues").
- **Galerie d'images** : Affichage en grille ou carrousel avec système de visionneuse (lightbox) au clic pour zoomer sur les détails du chantier.
- **Description du Projet** :
  - Contexte / Problématique de départ.
  - Prestations réalisées (liste à puces).
  - Texte de présentation riche édité via Payload.
- **Maillage Interne** :
  - Section "Autres projets similaires" en bas de page pour garder l'utilisateur sur le site.

### 6. À Propos (`/a-propos`)
Histoire et valeurs de l'entreprise.
- **Histoire** : Création en 2019, évolution des équipes et des services.
- **Engagements de GIC** :
  - Sécurité sur les chantiers.
  - Matériaux durables et de qualité.
  - Devis détaillés et transparents.
- **Certifications & Assurances** : Mention claire de l'assurance Décennale et Responsabilité Civile Professionnelle.

### 7. Contact (`/contact`)
Page de contact simple pour le support général.
- **Coordonnées de l'entreprise** : Téléphone, Adresse mail, Adresse du siège social.
- **Horaires d'ouverture** du bureau.
- **Carte** : Emplacement du siège social (carte OpenStreetMap statique ou visuel).
- **Formulaire de contact rapide** (Nom, Email, Sujet, Message) redirigeant ou complétant le formulaire de devis.

### 8. Mentions Légales & Politique de Confidentialité
- **Mentions Légales** : Éditeur du site (GIC), hébergeur (Coolify sur VPS Hostinger), directeur de la publication, RGPD.
- **Politique de Confidentialité** : Explications claires sur le traitement des données du formulaire de devis (durée de conservation de 3 ans max, droit d'accès et de rectification par mail).
