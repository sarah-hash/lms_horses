# Horse Stop - CRUD Configurateur

Un configurateur professionnel pour les produits équestres avec Supabase et Next.js.

## Fonctionnalités

- **4 étapes simples** : Produit → Modèle → Dimension → Résumé
- **Routes dynamiques** : `/crud/produit`, `/crud/modele`, `/crud/dimension`, `/crud/resume`
- **Intégration Supabase** : Base de données PostgreSQL avec relations
- **Calcul automatique des prix** : Multiplicateurs appliqués à chaque étape
- **Fiche résumé complète** : Affiche toutes les sélections et le détail du calcul

## Installation locale

### 1. Prérequis

- Node.js v18+ et npm
- Compte Supabase (gratuit sur https://supabase.com)

### 2. Cloner et installer

\`\`\`bash
npm install --legacy-peer-deps
\`\`\`

### 3. Configurer Supabase

1. Créez un compte sur https://supabase.com
2. Créez un nouveau projet
3. Allez dans Settings → API et copiez :
   - `Project URL`
   - `anon public` (clé d'anonyme)

4. Créez un fichier `.env.local` à la racine :

\`\`\`
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxxxxxxxxx
\`\`\`

### 4. Créer les tables

1. Allez dans l'onglet **SQL Editor** de Supabase
2. Copiez-collez le contenu de `scripts/create-crud-tables.sql`
3. Exécutez le script

Les tables et données de test seront créées automatiquement.

### 5. Lancer le projet

\`\`\`bash
npm run dev
\`\`\`

Accédez à http://localhost:3000

## Déploiement

### Sur Vercel

1. Push votre code sur GitHub
2. Allez sur https://vercel.com
3. Importez votre repository
4. Ajoutez les variables d'environnement Supabase
5. Cliquez Deploy

## Support

Pour toute question, consultez SETUP-GUIDE.md ou WORDPRESS-INTEGRATION.md
