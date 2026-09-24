# Spécifications de Déploiement Docker & Configuration VPS (05-deploiement-docker)

Ce document décrit l'architecture de conteneurisation pour le développement local et le déploiement en production sur le VPS Hostinger via Coolify.

## 🐳 Architecture Docker & Fichiers Requis

L'application Next.js + Payload CMS 3 tourne dans un conteneur Node.js autonome. Elle se connecte à une base de données PostgreSQL qui tourne sur le même VPS.

### 1. Fichier de Configuration Docker Compose (`docker-compose.yml`)
Destiné à l'environnement de développement local.

```yaml
services:
  app:
    build:
      context: .
      dockerfile: Dockerfile
      target: runner
    ports:
      - "3000:3000"
    environment:
      - DATABASE_URI=postgresql://postgres:postgres_password@db:5432/gic_db
      - PAYLOAD_SECRET=your_super_secret_payload_key
      - NEXT_PUBLIC_SERVER_URL=http://localhost:3000
    depends_on:
      db:
        condition: service_healthy
    volumes:
      - .:/app
      - /app/node_modules
      - payload_media:/app/public/media

  db:
    image: postgres:15-alpine
    environment:
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=postgres_password
      - POSTGRES_DB=gic_db
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres -d gic_db"]
      interval: 5s
      timeout: 5s
      retries: 5

volumes:
  pgdata:
  payload_media:
```

### 2. Dockerfile Multi-stage pour la Production
Un build optimisé en plusieurs étapes pour réduire la taille de l'image de production et sécuriser le build.

- **Stage 1: Base & Dependencies** : Installation de pnpm et montage des dépendances.
- **Stage 2: Builder** : Compilation du code TypeScript et build de Next.js (`next build`).
- **Stage 3: Runner** : Image finale allégée avec uniquement les fichiers nécessaires au runtime Next.js et Payload, exécutée sous un utilisateur non-root.

Les médias téléchargés via Payload sont stockés sur le disque local dans `public/media`. Ce dossier doit être lié à un volume persistant Docker sur le VPS (ex: géré automatiquement par Coolify).

---

## 🔐 Configuration des Variables d'Environnement (`.env.example`)

Le fichier `.env.example` à la racine doit lister l'ensemble des variables d'environnement suivantes :

```bash
# ------------------------------------------------------------------------------
# APPLICATION & SERVEUR
# ------------------------------------------------------------------------------
PORT=3000
NEXT_PUBLIC_SERVER_URL=http://localhost:3000 # URL publique du site vitrine

# ------------------------------------------------------------------------------
# BASE DE DONNÉES (POSTGRESQL)
# ------------------------------------------------------------------------------
# Utilisé par Payload CMS (doit être au format postgresql://user:pass@host:port/db)
DATABASE_URI=postgresql://postgres:postgres_password@localhost:5432/gic_db

# ------------------------------------------------------------------------------
# SÉCURITÉ PAYLOAD CMS
# ------------------------------------------------------------------------------
# Une clé secrète aléatoire de longue taille pour chiffrer les sessions Payload
PAYLOAD_SECRET=developement_only_secret_key

# ------------------------------------------------------------------------------
# TRANSACTIONNEL (EMAILS - RESEND)
# ------------------------------------------------------------------------------
RESEND_API_KEY=re_your_resend_api_key
EMAIL_FROM=contact@gic-consulting.fr
EMAIL_TO_NOTIFICATION=leads@gic-consulting.fr

# ------------------------------------------------------------------------------
# OPTIONNEL - CONFIGURATION S3 (GARDÉ EN RÉSERVE COMMENTÉ)
# ------------------------------------------------------------------------------
# S3_ENDPOINT=
# S3_ACCESS_KEY_ID=
# S3_SECRET_ACCESS_KEY=
# S3_BUCKET=
# S3_REGION=
```

## 🛠️ Déploiement VPS Linux + Coolify

### 1. Configuration sur Coolify
- **Type de ressource** : Application Dockerfile.
- **Chemin du Dockerfile** : `./Dockerfile`.
- **Base de données** : PostgreSQL provisionné par Coolify (ou lié à l'application).
- **Volumes** : Un volume persistant monté sur `/app/public/media` pour conserver les fichiers téléchargés (logos partenaires, images de réalisations) lors des redéploiements.

### 2. Build Next.js 15
Puisque le build s'exécute dans Docker, il n'y a aucune dépendance avec Vercel ou d'autres plateformes propriétaires. Le serveur Next.js tourne en mode `standalone` (défini dans `next.config.js`).
