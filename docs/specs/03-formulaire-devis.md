# Spécifications du Formulaire de Devis (03-formulaire-devis)

Le formulaire de demande de devis est le point de conversion stratégique du site. Il doit être fluide, rassurant, et sécurisé.

## 📋 Champs du Formulaire

| Nom du Champ (Code) | Type UI | Optionnel / Requis | Valeurs / Contraintes |
| :--- | :--- | :--- | :--- |
| `projectType` | Radio / Select | Requis | `renovation` (Rénovation) \| `vrd` (VRD & Extérieurs) |
| `clientType` | Radio / Select | Requis | `particulier` \| `professionnel` \| `collectivite` |
| `description` | Textarea | Requis | Min 10 caractères, max 2000 caractères |
| `approximateSurface` | Input (Nombre) | Optionnel | Nombre positif en m² |
| `location` | Input (Texte) | Requis | Code postal ou Ville (ex: "92190 Meudon") |
| `desiredDeadline` | Select | Requis | `urgent` (< 1 mois) \| `medium` (1-3 mois) \| `long` (> 3 mois) |
| `name` | Input (Texte) | Requis | Nom et Prénom |
| `email` | Input (Email) | Requis | Format email valide |
| `phone` | Input (Tel) | Requis | Format téléphone français valide (+33 ou 06/07...) |
| `gdprConsent` | Checkbox | Requis | Doit être coché (`true`) |

---

## 🛡️ Validation & Anti-Spam

### 1. Validation de Données (Zod + TypeScript)
- Définition d'un schéma de validation `quoteFormSchema` partagé entre le client (React Hook Form) et le serveur.
- Messages d'erreur clairs et conviviaux en français (ex. : "Veuillez renseigner un numéro de téléphone valide").

### 2. Honeypot (Anti-Bot)
- Un champ caché `faxNumber` ou `website` est ajouté au formulaire (invisible pour les humains via CSS, ex: `position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); border: 0;`).
- Si ce champ est rempli lors de la soumission, la requête est rejetée immédiatement comme spam, sans déclencher d'erreur visible pour le bot (retourne un succès factice ou une erreur silencieuse).

### 3. Rate Limiting (Limitation du trafic)
- Limitation basée sur l'adresse IP du client.
- Nombre maximum de soumissions : 3 requêtes par heure par adresse IP.
- En cas de dépassement, renvoi d'une erreur claire de limitation (`HTTP 429 Too Many Requests`).

---

## ⚡ Flux de Soumission (Server Actions)

Lorsqu'un utilisateur valide le formulaire, l'action serveur suivante se déroule :

```mermaid
graph TD
    A[Utilisateur clique sur Envoyer] --> B{Validation Client}
    B -- Non --> C[Afficher erreurs UI]
    B -- Oui --> D[Appel Server Action]
    D --> E{Validation Honeypot & Rate Limit}
    E -- Spam/Limite --> F[Rejeter silencieusement ou Retourner HTTP 429]
    E -- Ok --> G{Validation Zod Serveur}
    G -- Invalide --> H[Retourner erreurs de validation]
    G -- Valide --> I[Enregistrer dans la collection Leads de Payload]
    I --> J[Envoyer Email de Notification à GIC via Resend]
    I --> K[Envoyer Email de Confirmation au client via Resend]
    J & K --> L[Retourner Succès à l'UI]
    L --> M[Afficher Toast de succès + Rediriger vers page de remerciement]
```

### 1. Enregistrement dans Payload CMS
Le lead est enregistré dans la base Postgres via Payload avec le statut initial du projet, les détails de contact et la source forcée à `website_form`.

### 2. Notifications Emails (Via Resend)
- **Email à l'équipe GIC** :
  - Destinataire : `contact@gic-consulting.fr` (ou boîte configurée dans `.env`).
  - Contenu : Récapitulatif complet de toutes les données saisies par le prospect, structuré pour une lecture rapide par un commercial.
- **Email de Confirmation au Client** :
  - Destinataire : Email saisi par l'utilisateur.
  - Contenu : Email soigné, confirmant la bonne réception de la demande de devis, indiquant un délai de traitement indicatif (ex. : sous 48h ouvrées) et signé par l'équipe GIC.
