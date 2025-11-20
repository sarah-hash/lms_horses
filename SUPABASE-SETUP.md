# Guide d'installation Supabase

## Étapes pour configurer Supabase localement

### 1. Créer un compte Supabase
- Allez sur https://supabase.com
- Cliquez "Sign Up"
- Créez un compte avec email ou GitHub
- Cliquez "New Project"
- Remplissez le formulaire et cliquez "Create"

### 2. Récupérer les clés API
1. Dans votre projet Supabase
2. Allez dans Settings → API
3. Copiez :
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### 3. Ajouter les variables d'environnement
1. À la racine du projet, ouvrez ou créez `.env.local`
2. Ajoutez :
\`\`\`
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxxxxxxxxx
\`\`\`

### 4. Créer les tables
1. Dans votre projet Supabase
2. Allez dans SQL Editor
3. Copiez le contenu de `scripts/create-tables.sql`
4. Collez et exécutez

### 5. Installer les dépendances
\`\`\`bash
npm install @supabase/ssr
\`\`\`

### 6. Relancer le serveur
\`\`\`bash
npm run dev
\`\`\`

## Fonctionnalités

### Configurateur
- URL: http://localhost:3000/configurateur/produit
- Permet de configurer et commander des produits
- Sauvegarde automatique dans Supabase

### Tableau de bord Admin
- URL: http://localhost:3000/admin
- Voir toutes les commandes
- Filtrer par statut
- Voir les statistiques de vente

### Suivi des commandes
- URL: http://localhost:3000/commandes
- Clients peuvent chercher leurs commandes par email
- Voir l'état et le détail de chaque commande

## Déploiement

Quand tout fonctionne localement:
1. Cliquez "Publish" dans v0
2. Utilisez les mêmes variables d'environnement dans Vercel
3. Supabase reste le même (Cloud)
