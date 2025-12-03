# Tahami Coach - Backend API

API backend pour la plateforme de coaching Tahami.

## Technologies

- **Node.js** avec **Express**
- **TypeScript**
- **PostgreSQL** avec **Prisma ORM**
- **JWT** pour l'authentification
- **Bcrypt** pour le hashage des mots de passe

## Installation

### Prérequis

- Node.js >= 18
- PostgreSQL >= 14
- npm ou yarn

### Étapes d'installation

1. Installer les dépendances :
```bash
npm install
```

2. Configurer les variables d'environnement :
```bash
cp .env.example .env
```

Puis éditer le fichier `.env` avec vos configurations.

3. Initialiser la base de données :
```bash
npm run prisma:generate
npm run prisma:migrate
```

4. (Optionnel) Ouvrir Prisma Studio pour visualiser la base de données :
```bash
npm run prisma:studio
```

## Démarrage

### Mode développement
```bash
npm run dev
```

### Mode production
```bash
npm run build
npm start
```

## Structure du projet

```
backend/
├── src/
│   ├── config/         # Configuration (DB, env)
│   ├── controllers/    # Controllers des routes
│   ├── middlewares/    # Middlewares (auth, error, validation)
│   ├── routes/         # Définition des routes
│   ├── services/       # Logique métier
│   ├── types/          # Types TypeScript
│   ├── utils/          # Utilitaires (JWT, bcrypt, response)
│   └── index.ts        # Point d'entrée de l'application
├── prisma/
│   └── schema.prisma   # Schéma de base de données
└── package.json
```

## API Endpoints

### Authentification (`/api/auth`)

- `POST /register` - Inscription d'un nouveau coach
- `POST /login` - Connexion
- `GET /profile` - Profil du coach connecté (protégé)

### Coach (`/api/coach`)

- `POST /onboarding` - Sauvegarder une étape d'onboarding
- `POST /onboarding/complete` - Compléter l'onboarding
- `PUT /profile` - Mettre à jour le profil
- `GET /dashboard/stats` - Statistiques du dashboard
- `GET /certifications` - Liste des certifications
- `POST /certifications` - Ajouter une certification
- `DELETE /certifications/:id` - Supprimer une certification
- `GET /experiences` - Liste des expériences
- `POST /experiences` - Ajouter une expérience
- `DELETE /experiences/:id` - Supprimer une expérience
- `GET /pricing` - Tarification
- `PUT /pricing` - Mettre à jour la tarification
- `GET /availability` - Disponibilités
- `POST /availability` - Ajouter une disponibilité
- `DELETE /availability/:id` - Supprimer une disponibilité

### Coachés (`/api/coachees`)

- `GET /` - Liste des coachés (avec filtres)
- `GET /:id` - Détails d'un coaché
- `POST /` - Créer un coaché
- `PUT /:id` - Mettre à jour un coaché
- `DELETE /:id` - Supprimer un coaché
- `GET /:id/stats` - Statistiques d'un coaché

### Sessions (`/api/sessions`)

- `GET /` - Liste des sessions (avec filtres)
- `GET /calendar` - Vue calendrier des sessions
- `GET /:id` - Détails d'une session
- `POST /` - Créer une session
- `PUT /:id` - Mettre à jour une session
- `DELETE /:id` - Supprimer une session

### Contenus (`/api/contents`)

- `GET /` - Liste des contenus (avec filtres)
- `GET /:id` - Détails d'un contenu
- `POST /` - Créer un contenu
- `PUT /:id` - Mettre à jour un contenu
- `DELETE /:id` - Supprimer un contenu
- `POST /:id/publish` - Publier un contenu
- `POST /:id/views` - Incrémenter les vues
- `POST /:id/downloads` - Incrémenter les téléchargements

## Sécurité

- Authentification JWT avec tokens d'accès et de rafraîchissement
- Mots de passe hashés avec bcrypt
- Validation des inputs avec express-validator
- CORS configuré
- Protection contre les injections SQL (Prisma)

## Tests

```bash
npm test
```

## Scripts utiles

- `npm run dev` - Démarrer en mode développement
- `npm run build` - Compiler le TypeScript
- `npm start` - Démarrer en mode production
- `npm run prisma:generate` - Générer le client Prisma
- `npm run prisma:migrate` - Créer et appliquer les migrations
- `npm run prisma:studio` - Ouvrir Prisma Studio
- `npm run lint` - Linter le code
- `npm run format` - Formater le code

## Licence

MIT
