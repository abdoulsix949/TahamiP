# 🎯 Tahami Coach Platform

Plateforme de coaching professionnelle pour l'Afrique, permettant aux coachs de gérer leurs coachés, sessions, contenus et programmes de coaching.

## 🌟 Fonctionnalités

### Pour les Coachs

- ✅ **Onboarding complet** : 7 étapes pour configurer son profil de coach
- 📊 **Dashboard intelligent** : Vue d'ensemble avec KPIs (revenus, sessions, coachés, satisfaction)
- 👥 **Gestion des coachés** : Profils détaillés, suivi de progression, objectifs
- 📅 **Gestion des sessions** : Planning, calendrier, comptes-rendus
- 📚 **Création de contenus** : Documents, vidéos, articles, exercices
- 🎓 **Programmes de coaching** : Création et gestion de parcours structurés
- 💬 **Messagerie intégrée** : Communication avec les coachés
- 🔔 **Notifications** : Rappels et alertes en temps réel
- 💰 **Facturation** : Tarification flexible, paiements (Mobile Money, carte)

## 🏗️ Architecture

### Stack Technique

**Backend :**
- Node.js + Express
- TypeScript
- PostgreSQL
- Prisma ORM
- JWT Authentication
- Bcrypt pour sécurité

**Frontend :**
- React 18
- TypeScript
- Tailwind CSS
- React Router v6
- React Query (TanStack Query)
- Zustand (state management)
- React Hook Form
- Date-fns

### Structure du Projet

```
tahami-coach-platform/
├── backend/                 # API Backend
│   ├── src/
│   │   ├── config/         # Configuration (DB, env)
│   │   ├── controllers/    # Controllers des routes
│   │   ├── middlewares/    # Auth, validation, error handling
│   │   ├── routes/         # Définition des routes API
│   │   ├── services/       # Logique métier
│   │   ├── types/          # Types TypeScript
│   │   ├── utils/          # Utilitaires (JWT, bcrypt, etc.)
│   │   └── index.ts        # Point d'entrée
│   ├── prisma/
│   │   └── schema.prisma   # Schéma de base de données
│   └── package.json
│
├── frontend/               # Application React
│   ├── src/
│   │   ├── components/     # Composants réutilisables
│   │   │   ├── common/    # Composants UI de base
│   │   │   ├── layout/    # Layout (Header, Sidebar)
│   │   │   ├── onboarding/
│   │   │   ├── dashboard/
│   │   │   ├── coachees/
│   │   │   ├── sessions/
│   │   │   └── contents/
│   │   ├── pages/          # Pages de l'application
│   │   ├── services/       # Services API
│   │   ├── store/          # State management (Zustand)
│   │   ├── types/          # Types TypeScript
│   │   ├── hooks/          # Custom React hooks
│   │   ├── utils/          # Utilitaires
│   │   └── styles/         # Styles globaux
│   └── package.json
│
└── README.md
```

## 🚀 Installation et Démarrage

### Prérequis

- Node.js >= 18
- PostgreSQL >= 14
- npm ou yarn

### Installation

1. **Cloner le repository**

```bash
git clone <repo-url>
cd TahamiP
```

2. **Configuration du Backend**

```bash
cd backend
npm install

# Configurer les variables d'environnement
cp .env.example .env
# Éditer .env avec vos configurations

# Initialiser la base de données
npm run prisma:generate
npm run prisma:migrate

# Démarrer le serveur backend
npm run dev
```

Le backend sera disponible sur `http://localhost:5000`

3. **Configuration du Frontend**

```bash
cd ../frontend
npm install

# Configurer les variables d'environnement
cp .env.example .env
# Éditer .env si nécessaire

# Démarrer l'application frontend
npm run dev
```

Le frontend sera disponible sur `http://localhost:5173`

## 📝 Variables d'Environnement

### Backend (.env)

```env
# Base de données
DATABASE_URL="postgresql://user:password@localhost:5432/tahami_coach"

# JWT
JWT_SECRET="votre_secret_jwt"
JWT_EXPIRES_IN="7d"
JWT_REFRESH_SECRET="votre_secret_refresh"
JWT_REFRESH_EXPIRES_IN="30d"

# Serveur
PORT=5000
NODE_ENV="development"

# CORS
FRONTEND_URL="http://localhost:5173"

# Email
EMAIL_HOST="smtp.gmail.com"
EMAIL_PORT=587
EMAIL_USER="your-email@gmail.com"
EMAIL_PASSWORD="your-app-password"
EMAIL_FROM="Tahami <noreply@tahami.com>"

# Upload
MAX_FILE_SIZE=10485760
UPLOAD_DIR="./uploads"
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:5000/api
```

## 🔑 API Endpoints

### Authentification

```
POST   /api/auth/register         # Inscription
POST   /api/auth/login            # Connexion
GET    /api/auth/profile          # Profil (protégé)
```

### Coach

```
POST   /api/coach/onboarding      # Sauvegarder étape onboarding
POST   /api/coach/onboarding/complete  # Compléter onboarding
PUT    /api/coach/profile         # Mettre à jour profil
GET    /api/coach/dashboard/stats # Statistiques dashboard
GET    /api/coach/certifications  # Liste certifications
POST   /api/coach/certifications  # Ajouter certification
DELETE /api/coach/certifications/:id  # Supprimer certification
GET    /api/coach/experiences     # Liste expériences
POST   /api/coach/experiences     # Ajouter expérience
DELETE /api/coach/experiences/:id # Supprimer expérience
GET    /api/coach/pricing         # Tarification
PUT    /api/coach/pricing         # Mettre à jour tarifs
GET    /api/coach/availability    # Disponibilités
POST   /api/coach/availability    # Ajouter disponibilité
DELETE /api/coach/availability/:id # Supprimer disponibilité
```

### Coachés

```
GET    /api/coachees              # Liste des coachés
GET    /api/coachees/:id          # Détails d'un coaché
POST   /api/coachees              # Créer un coaché
PUT    /api/coachees/:id          # Mettre à jour un coaché
DELETE /api/coachees/:id          # Supprimer un coaché
GET    /api/coachees/:id/stats    # Statistiques d'un coaché
```

### Sessions

```
GET    /api/sessions              # Liste des sessions
GET    /api/sessions/calendar     # Vue calendrier
GET    /api/sessions/:id          # Détails d'une session
POST   /api/sessions              # Créer une session
PUT    /api/sessions/:id          # Mettre à jour une session
DELETE /api/sessions/:id          # Supprimer une session
```

### Contenus

```
GET    /api/contents              # Liste des contenus
GET    /api/contents/:id          # Détails d'un contenu
POST   /api/contents              # Créer un contenu
PUT    /api/contents/:id          # Mettre à jour un contenu
DELETE /api/contents/:id          # Supprimer un contenu
POST   /api/contents/:id/publish  # Publier un contenu
POST   /api/contents/:id/views    # Incrémenter vues
POST   /api/contents/:id/downloads # Incrémenter téléchargements
```

## 🎨 Design System

### Couleurs

```css
/* Primaire (Orange Tahami) */
primary: #fd7c57

/* Secondaire */
secondary: #2d3436

/* Statuts */
success: #00b894
warning: #fdcb6e
danger: #e74c3c
info: #74b9ff
```

### Composants UI

- **Button** : Variantes (primary, secondary, danger), tailles (sm, md, lg)
- **Input** : Champs de formulaire avec validation
- **Card** : Conteneurs pour sections
- **Badge** : Indicateurs de statut
- **Modal** : Dialogues
- **Toast** : Notifications temporaires

## 🔐 Sécurité

- Authentification JWT avec tokens d'accès et de rafraîchissement
- Mots de passe hashés avec bcrypt (10 rounds)
- Validation des inputs avec express-validator
- Protection CSRF
- CORS configuré
- Rate limiting (à implémenter en production)
- Sanitization des données
- Protection contre les injections SQL (via Prisma)

## 🧪 Tests

```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm test
```

## 📦 Build et Déploiement

### Backend

```bash
cd backend
npm run build
npm start
```

### Frontend

```bash
cd frontend
npm run build
# Les fichiers sont générés dans /dist
```

## 🗂️ Modèles de Données

### Coach
- Informations personnelles (nom, email, photo, etc.)
- Informations professionnelles (titre, bio, expérience)
- Certifications et formations
- Expériences professionnelles
- Tarification
- Disponibilités
- Statut (PENDING, ACTIVE, SUSPENDED, INACTIVE)

### Coachee
- Informations personnelles
- Objectifs de coaching
- Statut (ACTIVE, INACTIVE, PAUSED, NEW)
- Relations avec coach

### Session
- Date et heure planifiées
- Durée
- Type (DISCOVERY, INDIVIDUAL, FOLLOWUP, EVALUATION, GROUP)
- Modalité (VIDEO, PHONE, IN_PERSON)
- Statut (SCHEDULED, CONFIRMED, IN_PROGRESS, COMPLETED, CANCELLED)
- Notes et compte-rendus

### Content
- Type (DOCUMENT, VIDEO, AUDIO, ARTICLE, EXERCISE)
- Métadonnées (titre, description, tags, catégories)
- Niveau (BEGINNER, INTERMEDIATE, ADVANCED, ALL)
- Accès (FREE, PAID, PREMIUM, PRIVATE)
- Statistiques (vues, téléchargements, notes)
- Statut (DRAFT, PUBLISHED, ARCHIVED)

### Program
- Titre et description
- Durée estimée
- Étapes du programme
- Contenus associés
- Coachés assignés

## 🛣️ Roadmap

### Phase 1 (Actuelle)
- ✅ Authentification et onboarding
- ✅ Dashboard avec KPIs
- ✅ Gestion basique des coachés
- ✅ Gestion basique des sessions
- ✅ Gestion basique des contenus

### Phase 2 (À venir)
- 🔄 Onboarding complet en 7 étapes
- 🔄 Système de calendrier avancé
- 🔄 Système de messagerie en temps réel
- 🔄 Notifications push et email
- 🔄 Gestion des programmes de coaching
- 🔄 Upload et gestion de fichiers (Multer + S3)

### Phase 3
- 📋 Système de paiement intégré (Mobile Money, Stripe)
- 📋 Facturation automatique
- 📋 Rapports et analytics avancés
- 📋 Export de données (PDF, Excel)
- 📋 API publique pour intégrations

### Phase 4
- 📋 Application mobile (React Native)
- 📋 Visioconférence intégrée
- 📋 Intelligence artificielle pour recommandations
- 📋 Marketplace de coachs
- 📋 Système de certification

## 🤝 Contribution

Les contributions sont les bienvenues ! Veuillez consulter notre guide de contribution.

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

MIT

## 👥 Équipe

Tahami Coach Platform - Coaching professionnel pour l'Afrique

## 📞 Contact

Pour toute question ou suggestion, contactez-nous à : contact@tahami.com

---

**Fait avec ❤️ pour l'écosystème du coaching en Afrique**
