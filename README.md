# FoodExpress

Application web de commande et de livraison de repas rapide : catalogue de plats, panier, paiement mobile Kkiapay (Moov Money, MTN MoMo, Celtiis — Bénin), suivi des commandes et espace d'administration.

> Projet en cours de développement — le front-end est en cours de structuration.

## Aperçu des maquettes

| Accueil | Paiement |
|---|---|
| ![Maquette de la page d'accueil](Maquette/acceuil.png) | ![Maquette de la page de paiement](Maquette/payment.png) |

## Stack technique

| Couche | Technologie |
|---|---|
| Front-end | React 19, Vite 8, Tailwind CSS 4, React Router 7 |
| Back-end (à venir) | PHP 8.2+, PDO, MySQL |
| Paiement (à venir) | Kkiapay — Mobile Money (Moov Money, MTN MoMo, Celtiis) — Bénin |
| Qualité | ESLint, React Compiler, Vitest, PHPUnit, Playwright, GitHub Actions |

## Prérequis

- [Node.js](https://nodejs.org/) 20 ou supérieur (testé avec Node 26) et npm
- [Git](https://git-scm.com/)
- PHP 8.2+ et MySQL (pour le back-end à venir)

## Installation et lancement

```bash
# Cloner le dépôt
git clone <url-du-depot> foodexpress
cd foodexpress

# Installer les dépendances
npm install

# Copier les variables d'environnement
cp .env.example .env

# Lancer le serveur de développement
npm run dev
```

L'application est disponible par défaut sur `http://localhost:5173`.

## Scripts

| Commande | Description |
|---|---|
| `npm run dev` | Lance le serveur de développement Vite |
| `npm run build` | Génère le build de production dans `dist/` |
| `npm run preview` | Prévisualise le build de production |
| `npm run lint` | Analyse le code avec ESLint |

## Structure du projet

```text
FoodExpress/
├── Maquette/               # Maquettes de référence (accueil, paiement)
├── public/                 # Fichiers statiques servis à la racine (favicon)
├── src/
│   ├── assets/             # Images locales (héros, engagement, plats)
│   │   └── dishes/         # Photos des plats
│   ├── components/
│   │   ├── layout/         # Layout, Header, Footer, Container, ScrollToTop
│   │   ├── product/        # ProductCard
│   │   └── ui/             # Button, Badge, Icon, PageHeader
│   ├── data/               # Données mock : plats, catégories, zones de livraison, navigation, restaurant
│   ├── pages/              # Home, Menu, Cart, Checkout, Login, About, Contact, Legal, NotFound
│   ├── utils/              # formatPrice (formatage FCFA)
│   ├── App.jsx             # Routeur principal (React Router)
│   ├── index.css           # Tailwind CSS v4 + design tokens (couleurs, polices, ombres)
│   └── main.jsx            # Point d'entrée React + BrowserRouter
├── .env.example            # Exemple de variables d'environnement (VITE_API_URL)
├── .editorconfig
├── .gitattributes
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── LICENSE
```

### Pages disponibles

| Route | Page |
|---|---|
| `/` | Accueil (hero, plats populaires filtrables, engagement) |
| `/menu` | Menu |
| `/panier` | Panier |
| `/paiement` | Paiement sécurisé |
| `/connexion` | Connexion |
| `/a-propos` | À propos |
| `/contact` | Contact |
| `/mentions-legales` | Mentions légales |
| `*` | Page 404 |

### Devise et livraison

- Les prix sont exprimés en **FCFA (XOF)**.
- Les frais de livraison dépendent de la **zone de destination** (Cotonou et Abomey-Calavi pour le moment) et sont définis dans `src/data/delivery.js`.
- Le paiement mobile prévu est **Kkiapay** (Moov Money, MTN MoMo, Celtiis).

## Conventions Git

- Branches : `feat/...`, `fix/...`, `chore/...`
- Commits conventionnels : `feat(cart): ...`, `fix(nav): ...`, `chore: ...`
- `main` est protégée : toute modification passe par une pull request.

## Licence

Ce projet est distribué sous licence [MIT](LICENSE).
