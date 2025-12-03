# 🚀 Guide de Démarrage Rapide - Tahami Coach

Ce guide vous permet de démarrer rapidement avec la plateforme Tahami Coach.

## 📋 Prérequis

Assurez-vous d'avoir installé :
- Node.js >= 18 ([Télécharger](https://nodejs.org/))
- PostgreSQL >= 14 ([Télécharger](https://www.postgresql.org/download/))
- npm ou yarn

## ⚡ Installation Rapide (5 minutes)

### 1. Cloner le projet

```bash
git clone <repo-url>
cd TahamiP
```

### 2. Configuration de PostgreSQL

Créez une base de données PostgreSQL :

```bash
# Connectez-vous à PostgreSQL
psql -U postgres

# Créez la base de données
CREATE DATABASE tahami_coach;

# Quittez psql
\q
```

### 3. Configuration du Backend

```bash
cd backend

# Installer les dépendances
npm install

# Le fichier .env existe déjà, éditez-le si nécessaire
# Notamment la DATABASE_URL pour correspondre à votre configuration PostgreSQL
nano .env  # ou utilisez votre éditeur préféré

# Générer le client Prisma
npm run prisma:generate

# Créer les tables en base de données
npm run prisma:push

# Démarrer le serveur backend
npm run dev
```

Le backend sera disponible sur http://localhost:5000

### 4. Configuration du Frontend (nouveau terminal)

```bash
cd frontend

# Installer les dépendances
npm install

# Le fichier .env existe déjà
# Vérifiez qu'il pointe vers votre backend
cat .env

# Démarrer l'application React
npm run dev
```

Le frontend sera disponible sur http://localhost:5173

## ✅ Vérification de l'installation

1. **Backend** : Ouvrez http://localhost:5000 dans votre navigateur
   - Vous devriez voir un message JSON de bienvenue

2. **Frontend** : Ouvrez http://localhost:5173
   - Vous devriez voir la page de connexion Tahami

3. **Base de données** : Vérifiez les tables créées

```bash
cd backend
npm run prisma:studio
```

Cela ouvrira Prisma Studio dans votre navigateur pour visualiser la base de données.

## 🎯 Premier Test

1. **Créer un compte coach** :
   - Allez sur http://localhost:5173/register
   - Remplissez le formulaire d'inscription
   - Email : test@tahami.com
   - Mot de passe : test1234

2. **Connexion** :
   - Connectez-vous avec vos identifiants
   - Vous serez redirigé vers l'onboarding

3. **Compléter l'onboarding** :
   - Cliquez sur "Activer mon compte coach"
   - Vous serez redirigé vers le dashboard

4. **Explorer le dashboard** :
   - Vous verrez les KPIs (actuellement à 0)
   - Naviguez dans les différentes sections :
     - Mes Coachés
     - Mes Sessions
     - Mes Contenus

## 🔧 Configuration Avancée

### Variables d'environnement Backend

Éditez `backend/.env` :

```env
# Exemple de configuration pour PostgreSQL local
DATABASE_URL="postgresql://postgres:password@localhost:5432/tahami_coach?schema=public"

# Changez ces secrets en production !
JWT_SECRET="votre_secret_super_securise"
JWT_REFRESH_SECRET="votre_refresh_secret_super_securise"

# Configuration email (optionnel pour dev)
EMAIL_HOST="smtp.gmail.com"
EMAIL_USER="your-email@gmail.com"
EMAIL_PASSWORD="your-app-password"
```

### Variables d'environnement Frontend

Éditez `frontend/.env` si le backend n'est pas sur le port 5000 :

```env
VITE_API_URL=http://localhost:5000/api
```

## 🐛 Dépannage

### Erreur de connexion à la base de données

```bash
# Vérifiez que PostgreSQL est lancé
sudo service postgresql status

# Démarrez PostgreSQL si nécessaire
sudo service postgresql start

# Vérifiez la connexion
psql -U postgres -d tahami_coach
```

### Port déjà utilisé

Si le port 5000 ou 5173 est déjà utilisé :

**Backend :**
```bash
# Éditez backend/.env et changez PORT=5000 pour un autre port
PORT=5001

# Puis redémarrez le serveur
```

**Frontend :**
```bash
# Le frontend choisira automatiquement un autre port
# Ou éditez frontend/vite.config.ts pour changer le port
```

### Erreur lors de npm install

```bash
# Supprimez node_modules et réinstallez
rm -rf node_modules package-lock.json
npm install
```

### Erreur Prisma

```bash
# Régénérez le client Prisma
npm run prisma:generate

# Réinitialisez la base de données (ATTENTION : supprime toutes les données)
npm run prisma:migrate reset
```

## 📚 Ressources

- [Documentation complète](./README.md)
- [Architecture](./ARCHITECTURE.md)
- [Backend API](./backend/README.md)

## 🆘 Besoin d'aide ?

Si vous rencontrez des problèmes :

1. Vérifiez les logs du terminal backend et frontend
2. Consultez la documentation complète
3. Vérifiez que toutes les dépendances sont installées
4. Assurez-vous que PostgreSQL est en cours d'exécution

## 🎉 Prochaines Étapes

Maintenant que tout fonctionne, vous pouvez :

1. Créer des coachés (page Mes Coachés)
2. Planifier des sessions (page Mes Sessions)
3. Créer des contenus (page Mes Contenus)
4. Explorer les API endpoints (voir README.md)
5. Personnaliser le code selon vos besoins

**Bon coaching ! 🚀**
