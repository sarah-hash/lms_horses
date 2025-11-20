# Guide d'installation complet

## Étape 1 : Télécharger et extraire

1. Téléchargez le ZIP du projet
2. Décompressez-le
3. Ouvrez un terminal dans le dossier du projet

## Étape 2 : Installer les dépendances

\`\`\`bash
npm install --legacy-peer-deps
\`\`\`

Si vous avez des erreurs de dépendances, utilisez :

\`\`\`bash
npm install --force --legacy-peer-deps
\`\`\`

## Étape 3 : Créer un compte Supabase

1. Allez sur https://supabase.com
2. Cliquez "Sign Up"
3. Créez un compte avec email ou GitHub
4. Cliquez "New Project"
5. Remplissez les infos :
   - Name: `horse-configurator`
   - Region: Europe (France)
   - Password: Votre mot de passe
6. Cliquez "Create" et attendez ~2 minutes

## Étape 4 : Récupérer les clés API

1. Allez dans **Settings** → **API**
2. Copiez :
   - **Project URL** (à côté du logo Supabase)
   - **anon public** (dans la section Anon Key)

## Étape 5 : Configurer l'environnement

1. À la racine du projet, créez un fichier `.env.local`
2. Collez-y :

\`\`\`
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxxxxxxxxx
\`\`\`

Remplacez `xxxxx` par vos vraies clés.

## Étape 6 : Créer les tables

1. Retournez sur Supabase
2. Cliquez sur **SQL Editor** (en bas à gauche)
3. Cliquez **New Query**
4. Ouvrez le fichier `scripts/create-crud-tables.sql` de votre projet
5. Copiez tout le contenu
6. Collez-le dans Supabase
7. Cliquez le bouton ▶ pour exécuter

Vous verrez 3 tables créées : `products`, `models`, `dimensions`

## Étape 7 : Lancer l'app

\`\`\`bash
npm run dev
\`\`\`

Allez à http://localhost:3000

## Étape 8 : Tester

1. Cliquez "Commencer la configuration"
2. Sélectionnez un produit
3. Sélectionnez un modèle
4. Sélectionnez des dimensions
5. Voyez le résumé avec le prix total

## Troubleshooting

### Erreur : "Cannot find module '@supabase/ssr'"

Solution :
\`\`\`bash
npm install @supabase/ssr --legacy-peer-deps
\`\`\`

### Erreur : "NEXT_PUBLIC_SUPABASE_URL is not defined"

Vérifiez que :
- Le fichier `.env.local` existe
- Les clés sont correctes
- Vous avez relancé `npm run dev` après ajouter les clés

### Les produits ne s'affichent pas

Vérifiez que :
- Les tables sont créées dans Supabase
- Le script SQL a été exécuté sans erreur
- Les données de test sont présentes (Table Editor → products)

## Pour aller plus loin

- Modifier les produits/modèles/dimensions dans Supabase
- Ajouter un système d'authentification
- Intégrer à WordPress (voir WORDPRESS-INTEGRATION.md)
- Ajouter un système de paiement
