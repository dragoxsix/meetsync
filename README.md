# ⚡ MeetSync — Dashboard IA de Résumés de Réunions

> **Un tableau de bord professionnel dark/neon pour centraliser, analyser et gérer vos réunions avec l'aide de l'intelligence artificielle.**

![MeetSync Screenshot](./docs/screenshot.png)

---

## 🚀 Fonctionnalités

| Page | Description |
|------|-------------|
| **🏠 Accueil** | Vue d'ensemble avec statistiques clés, réunions récentes et avancement des tâches |
| **📚 Wiki** | Base de connaissances avec recherche, filtres par catégorie et articles accordéon |
| **🤖 Conseil IA** | Chat interactif avec l'assistant IA pour analyser réunions et générer recommandations |
| **✅ Liste des tâches** | Gestion complète des action items avec priorités, filtres et formulaire de création |
| **📝 Transcription** | Visualiseur de transcriptions avec surlignage, recherche et compte rendu imprimable |
| **⚙️ Administration** | Panel admin : choix de thème, notifications, profil, sécurité et données |

---

## 🎨 Design

- **Palette** : Neon Dark (noir/orange) avec 5 thèmes : Orange, Cyberpunk, Matrix, Ocean, Crimson
- **Typographie** : Outfit (UI), Fira Code (monospace)
- **Effets** : Glow, glassmorphism, animations micro-interactions
- **Responsive** : Mobile-first, breakpoints 375px / 768px / 1024px / 1440px

---

## 🔒 Sécurité

Les bonnes pratiques de sécurité web sont appliquées :

- **XSS** : Sanitisation des inputs avec `sanitizeText()` et validation avant rendu
- **CSP** : Content-Security-Policy via meta tag
- **Headers HTTP** : `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`
- **Validation** : Formulaires validés côté client avec messages d'erreur explicites
- **Pas de données sensibles** exposées dans le bundle JS

---

## 🛠️ Stack Technique

| Technologie | Usage |
|-------------|-------|
| **React 18** | Framework UI + hooks |
| **Vite 7** | Bundler ultra-rapide |
| **React Router v6** | Routage SPA |
| **Lucide React** | Icônes SVG |
| **Vanilla CSS** | Design system custom (5 thèmes) |

---

## ⚡ Démarrage rapide

### Prérequis
- Node.js 18+
- npm 9+

### Installation

```bash
# Cloner le dépôt
git clone https://github.com/VOTRE_USERNAME/meetsync.git
cd meetsync

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

L'application sera disponible sur `http://localhost:5173`

### Build de production

```bash
npm run build
npm run preview
```

---

## 📁 Structure du projet

```
meetsync/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx       # Navigation latérale responsive
│   │   └── Topbar.jsx        # Barre supérieure
│   ├── context/
│   │   └── ThemeContext.jsx  # Gestion des 5 thèmes
│   ├── data/
│   │   └── mockData.js       # Données fictives réalistes
│   ├── pages/
│   │   ├── Home.jsx          # Tableau de bord principal
│   │   ├── Wiki.jsx          # Base de connaissances
│   │   ├── AI.jsx            # Conseil IA (chat)
│   │   ├── Tasks.jsx         # Liste des tâches
│   │   ├── Transcription.jsx # Visualiseur de transcription
│   │   └── Admin.jsx         # Panel d'administration
│   ├── utils/
│   │   └── helpers.js        # Sanitisation, validation, formatage
│   ├── App.jsx               # Router + layout shell
│   ├── index.css             # Design system CSS complet
│   └── main.jsx              # Point d'entrée React
├── index.html                # Meta sécurité + Google Fonts
└── vite.config.js
```

---

## 🔧 Configuration des thèmes (Admin)

Les thèmes sont configurables directement depuis le panel Admin → Apparence & Thèmes. Le thème choisi est persisté dans `localStorage`.

| Thème | Couleur principale |
|-------|-------------------|
| Neon Orange | `#ff6400` |
| Cyberpunk | `#6400ff` |
| Matrix | `#00ff46` |
| Ocean | `#00b4ff` |
| Crimson | `#ff0050` |

---

## 🖨️ Impression

Chaque page de transcription génère un compte rendu imprimable via le bouton **Imprimer** de la topbar ou `Ctrl+P`. Les éléments de navigation sont masqués à l'impression.

---

## 📄 Licence

MIT © 2026 MeetSync
