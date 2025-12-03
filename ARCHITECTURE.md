# Architecture de la Plateforme Tahami Coach

## Vue d'ensemble

La plateforme Tahami Coach est construite selon une architecture client-serveur moderne avec une séparation claire entre le frontend et le backend.

## Architecture Technique

```
┌─────────────────────────────────────────────────────────────┐
│                        FRONTEND                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  React 18 + TypeScript + Tailwind CSS               │   │
│  │  - React Router (Navigation)                        │   │
│  │  - React Query (Data fetching/caching)              │   │
│  │  - Zustand (State management)                       │   │
│  │  - React Hook Form (Forms)                          │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
                           │
                           │ HTTP/REST
                           │ JWT Token
                           ▼
┌─────────────────────────────────────────────────────────────┐
│                        BACKEND                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  Node.js + Express + TypeScript                     │   │
│  │  - JWT Authentication                               │   │
│  │  - Express Validator (Validation)                   │   │
│  │  - Bcrypt (Password hashing)                        │   │
│  │  - Multer (File uploads)                            │   │
│  └──────────────────────────────────────────────────────┘   │
│                           │                                  │
│                           │ Prisma ORM                       │
│                           ▼                                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │           PostgreSQL Database                        │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Flux de Données

### 1. Authentification

```
User → Login Form → API /auth/login
                    ↓
                JWT Token Generated
                    ↓
                Stored in localStorage
                    ↓
            Sent in Authorization Header
                    ↓
            Verified by Middleware
                    ↓
            Request Processed
```

### 2. Gestion des Sessions

```
Coach → Create Session → Validate Data
                         ↓
                    Check Coachee exists
                         ↓
                    Create in Database
                         ↓
                    Return Session Data
                         ↓
                    Update UI (React Query)
```

## Modèle de Données (Relations)

```
Coach (1) ─────────► (N) Coachee
  │                      │
  │                      │
  └──► (N) Session (N) ◄─┘
  │
  ├──► (N) Content
  │
  ├──► (N) Program
  │
  ├──► (N) Certification
  │
  ├──► (N) Experience
  │
  ├──► (1) Pricing
  │
  └──► (N) Availability
```

## Architecture Backend

### Couches de l'application

1. **Routes** : Définition des endpoints API
2. **Middlewares** : Authentication, validation, error handling
3. **Controllers** : Gestion des requêtes/réponses
4. **Services** : Logique métier
5. **Models** : Prisma models (base de données)
6. **Utils** : Fonctions utilitaires (JWT, bcrypt, etc.)

### Exemple de flux (Création d'un coaché)

```
POST /api/coachees
    ↓
coachee.routes.ts (Validation)
    ↓
authenticate middleware (JWT verification)
    ↓
validate middleware (Data validation)
    ↓
coachee.controller.ts (Handle request)
    ↓
coachee.service.ts (Business logic)
    ↓
Prisma (Database query)
    ↓
Response sent back to client
```

## Architecture Frontend

### Structure des Composants

```
App
├── AuthRoute (Login, Register)
└── ProtectedRoute
    └── MainLayout (Header + Content)
        ├── Dashboard
        ├── Onboarding
        ├── Coachees
        ├── Sessions
        └── Contents
```

### State Management

1. **Local State** : React useState pour états de composants
2. **Form State** : React Hook Form pour formulaires
3. **Server State** : React Query pour données API
4. **Global State** : Zustand pour auth et préférences

### Gestion des Données (React Query)

```
Component renders
    ↓
useQuery hook executes
    ↓
Check cache (if data exists)
    ↓ (if cache miss)
Fetch from API
    ↓
Update cache
    ↓
Component re-renders with data
```

## Sécurité

### Backend

1. **Authentication** :
   - JWT tokens (access + refresh)
   - Bcrypt pour hash des mots de passe
   - Token expiration handling

2. **Authorization** :
   - Middleware d'authentification sur routes protégées
   - Vérification que les ressources appartiennent au coach

3. **Validation** :
   - Express Validator sur toutes les entrées
   - Sanitization des données

4. **Protection** :
   - CORS configuré
   - Rate limiting (à ajouter)
   - HTTPS en production

### Frontend

1. **Auth Management** :
   - Tokens stockés en localStorage
   - Auto-refresh des tokens
   - Redirection automatique si non authentifié

2. **XSS Protection** :
   - React échappe automatiquement les données
   - Pas d'utilisation de dangerouslySetInnerHTML

## Performance

### Backend

1. **Database** :
   - Index sur colonnes fréquemment interrogées
   - Sélection de colonnes spécifiques (pas de SELECT *)
   - Pagination des résultats

2. **Caching** :
   - À implémenter : Redis pour cache
   - Cache des statistiques

### Frontend

1. **React Query** :
   - Cache des requêtes API
   - Stale-while-revalidate pattern
   - Optimistic updates

2. **Code Splitting** :
   - Lazy loading des routes
   - Dynamic imports pour gros composants

3. **Optimisations** :
   - Memo pour composants lourds
   - useMemo/useCallback où nécessaire

## Scalabilité

### Horizontale

- Stateless backend (JWT)
- Load balancer possible
- Multiple instances backend

### Verticale

- Connexions DB poolées
- Optimisation des requêtes
- Indexation appropriée

### Future

- Microservices pour fonctionnalités spécifiques
- Queue system (Bull) pour tâches async
- CDN pour assets statiques
- Stockage cloud (S3) pour fichiers

## Monitoring et Logging

### À implémenter

1. **Logging** :
   - Winston pour logs structurés
   - Différents niveaux (error, warn, info, debug)
   - Rotation des logs

2. **Monitoring** :
   - Health check endpoint
   - Métriques de performance
   - Error tracking (Sentry)

3. **Analytics** :
   - Tracking des actions utilisateurs
   - Métriques business

## Déploiement

### Backend

```
Build TypeScript → dist/
    ↓
Docker container
    ↓
Deploy to server (VPS, AWS, etc.)
    ↓
Nginx reverse proxy
    ↓
SSL/TLS (Let's Encrypt)
```

### Frontend

```
Build React (Vite) → dist/
    ↓
Deploy to CDN/Static hosting
    (Vercel, Netlify, S3+CloudFront)
```

### Database

```
PostgreSQL instance
    ↓
Regular backups
    ↓
Read replicas (scaling)
```

## Tests

### Backend

1. **Unit Tests** : Services et utilitaires
2. **Integration Tests** : Routes et controllers
3. **E2E Tests** : Flux complets

### Frontend

1. **Unit Tests** : Composants et hooks
2. **Integration Tests** : Pages complètes
3. **E2E Tests** : Parcours utilisateur (Playwright)

## Migration et Évolution

### Prisma Migrations

```bash
# Créer une migration
npm run prisma:migrate

# Appliquer les migrations
npm run prisma:push

# Reset la DB (dev uniquement)
npm run prisma:reset
```

### Versioning API

- Versioning par URL (/api/v1/, /api/v2/)
- Backward compatibility
- Deprecation notices

## Best Practices

### Backend

1. Utiliser async/await (pas de callbacks)
2. Gestion d'erreurs avec try/catch
3. Typage strict TypeScript
4. Validation systématique des inputs
5. Logs appropriés

### Frontend

1. Composants fonctionnels avec hooks
2. Typage strict TypeScript
3. Extraction de composants réutilisables
4. Custom hooks pour logique partagée
5. Accessibility (ARIA labels, semantic HTML)

### Database

1. Migrations versionnées
2. Index sur colonnes fréquentes
3. Constraints appropriées
4. Backups réguliers

## Conclusion

Cette architecture modulaire et scalable permet :
- Facilité de maintenance
- Ajout de fonctionnalités sans refonte
- Tests indépendants
- Déploiement flexible
- Performance optimale
