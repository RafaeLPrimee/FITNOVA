# 🏋️ FITNOVA - Push Beyond Limits

**Site Web Premium pour Startup de Salle de Sport**

Un site web ultra-moderne, élégant et entièrement responsive créé avec HTML5, CSS3, et JavaScript Vanilla.

---

## 📋 Table des Matières

- [Aperçu](#aperçu)
- [Structure du Projet](#structure-du-projet)
- [Technologie](#technologie)
- [Caractéristiques](#caractéristiques)
- [Installation](#installation)
- [Pages](#pages)
- [Animations & Interactions](#animations--interactions)
- [Design & Couleurs](#design--couleurs)
- [Responsive](#responsive)
- [Optimisations](#optimisations)

---

## 🎯 Aperçu

**FITNOVA** est un site web complet pour une startup de salle de sport premium. Le design est inspiré de marques leaders comme Nike, Adidas, Technogym, et Gymshark.

### Slogan
> **"Push Beyond Limits"**

---

## 📁 Structure du Projet

```
FITNOVA/
├── index.html                 # Page d'accueil
├── pages/
│   ├── about.html            # À Propos
│   ├── classes.html          # Cours (avec filtres)
│   ├── trainers.html         # Coachs
│   ├── pricing.html          # Tarifs
│   ├── planning.html         # Planning & Réservation
│   ├── contact.html          # Contact
│   ├── login.html            # Connexion
│   ├── register.html         # Inscription
│   └── dashboard.html        # Dashboard Premium (SaaS)
├── assets/
│   ├── css/
│   │   ├── styles.css        # Styles principaux
│   │   └── animations.css    # Animations CSS
│   ├── js/
│   │   └── main.js           # JavaScript principal
│   ├── images/               # Dossier images
│   ├── videos/               # Dossier vidéos
│   └── components/           # Composants réutilisables
└── README.md                 # Ce fichier
```

---

## 🛠️ Technologie

### Frontend
- **HTML5** - Structure sémantique
- **CSS3** - Design moderne avec variables CSS
- **JavaScript Vanilla** - Interactions fluides

### Bibliothèques
- **GSAP 3.12** - Animations fluides
- **ScrollTrigger** - Animations au scroll
- **Lenis** - Smooth scrolling
- **Chart.js** - Graphiques interactifs
- **Font Awesome 6.4** - Icônes premium

### CDN Utilisés
```html
<!-- Google Fonts -->
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;600;700;900&family=Bebas+Neue&display=swap" rel="stylesheet">

<!-- Font Awesome -->
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">

<!-- GSAP -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>

<!-- Lenis -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/lenis/1.1.9/lenis.min.js"></script>

<!-- Chart.js -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/Chart.js/3.9.1/chart.min.js"></script>
```

---

## ✨ Caractéristiques

### Design
✓ Ultra-moderne et minimaliste  
✓ Palette premium: Blanc, Rouge #e10600, Noir #0a0a0a  
✓ Typographies: Poppins & Bebas Neue  
✓ Beaucoup d'espace blanc pour l'élégance  
✓ Gros titres impactants  
✓ Glassmorphism léger  
✓ Ombres modernes et subtiles  

### Interactions
✓ Navbar sticky intelligente (transparente → blanche)  
✓ Menu responsive burger mobile  
✓ Animations GSAP sur scroll  
✓ Compteurs animés pour les statistiques  
✓ Filtres dynamiques pour les cours  
✓ Système de réservation interactif  
✓ Formulaires avec validation JS  
✓ Dashboard SaaS avec graphiques  
✓ Smooth scrolling avec Lenis  

### Pages
✓ 10 pages complètes & fonctionnelles  
✓ Système multi-pages navigable  
✓ Footer premium sur chaque page  
✓ Navigation cohérente  

---

## 🚀 Installation

### Prérequis
- Un navigateur moderne (Chrome, Firefox, Safari, Edge)
- Un serveur local (optional, pour une meilleure expérience)

### Méthode 1: Ouvrir directement
1. Clonez ou téléchargez le projet
2. Double-cliquez sur `index.html`

### Méthode 2: Avec un serveur local (recommandé)

**Avec Python 3:**
```bash
cd FITNOVA
python -m http.server 8000
# Ouvrez http://localhost:8000
```

**Avec Node.js (http-server):**
```bash
npm install -g http-server
cd FITNOVA
http-server
# Ouvrez http://localhost:8080
```

**Avec VS Code (Live Server):**
1. Installez l'extension Live Server
2. Clic droit sur index.html → "Open with Live Server"

---

## 📄 Pages

### 1. **Accueil (index.html)**
- Hero section fullscreen avec vidéo de fond
- Section statistiques animées avec compteurs
- Présentation et avantages FITNOVA
- Cours populaires (aperçu)
- Coachs experts (aperçu)
- Tarifs abonnements (cartes animées)
- Témoignages clients
- FAQ interactive
- Section newsletter
- CTA "Prêt à transformer votre vie?"

### 2. **À Propos (about.html)**
- Notre histoire et mission
- Valeurs de l'entreprise
- Avantages principaux

### 3. **Cours (classes.html)**
- **Système de filtres** : Tous, Cardio, Force, Flexibilité, Mixte
- 9 cours variés avec descriptions
- Durée, calories, difficulté pour chaque cours
- Cartes premium avec hover effects

### 4. **Coachs (trainers.html)**
- 6 coachs experts présentés
- Photos, spécialités, bio
- Liens réseaux sociaux

### 5. **Tarifs (pricing.html)**
- 3 forfaits principaux (Basique, Premium, Elite)
- Forfait populaire en évidence
- 4 options supplémentaires (Coaching personnel, Nutrition, etc.)

### 6. **Planning (planning.html)**
- **Système de réservation** interactif
- 8 séances avec horaires, coaches, places disponibles
- Boutons "Réserver" fonctionnels
- Badges "Complet" pour séances pleines
- Toast notifications

### 7. **Contact (contact.html)**
- Formulaire de contact complet
- Informations de contact (adresse, téléphone, email)
- Horaires d'ouverture
- Intégration de localisation

### 8. **Connexion (login.html)**
- Formulaire d'authentification premium
- Options "Me souvenir" & "Mot de passe oublié"
- Lien vers inscription

### 9. **Inscription (register.html)**
- Formulaire d'inscription complet
- Validation des mots de passe
- Sélection de forfait
- Acceptation des CGU

### 10. **Dashboard (dashboard.html)**
- **Sidebar navigation** fixe
- Statistiques principales en cartes
- Graphique Chart.js avec progression mensuelle
- Prochaines séances
- Derniers exercices
- Informations abonnement
- Suivi des objectifs
- Responsive sur mobile (sidebar adaptative)

---

## 🎬 Animations & Interactions

### GSAP Animations
- **Hero Title**: Fade-in up avec stagger
- **Cards**: Apparition staggerée au scroll
- **Compteurs**: Animation numérique fluide (0 → target)
- **Buttons**: Scale hover effect
- **Sections**: Reveal animations au scroll
- **Parallax**: Effect léger

### CSS Animations
- 30+ animations CSS définies dans `animations.css`
- Loading spinner
- Pulse effect
- Glow animations
- Typing effect
- Bounce, shake, flip, rotate, zoom
- Gradient animations

### Interactions JavaScript
- **Navbar sticky** : Change style au scroll
- **Mobile menu** : Burger menu responsive
- **FAQ Toggle** : Sections dépliables
- **Filtres dynamiques** : En temps réel
- **Formulaires validés** : Avec feedback visuel
- **Toast notifications** : Pour feedbacks utilisateur
- **Scroll to top** : Bouton flottant
- **Lazy loading** : Pour les images

---

## 🎨 Design & Couleurs

### Palette de Couleurs
```css
--white: #ffffff       /* Couleur dominante */
--red: #e10600         /* Accent principal (intense) */
--black: #0a0a0a       /* Contrastes */
--gray-light: #f5f5f5  /* Backgrounds */
--gray-dark: #1a1a1a   /* Textes secondaires */
--gray-medium: #3a3a3a /* Contrastes */
```

### Typographies
- **Bebas Neue** : Gros titres, h1, h2
- **Poppins** : Corps du texte, descriptifs

### Espaces (Spacing System)
```css
--spacing-xs: 0.5rem    /* Petits espaces */
--spacing-sm: 1rem      /* Espaces mineurs */
--spacing-md: 2rem      /* Espaces standards */
--spacing-lg: 3rem      /* Espaces majeurs */
--spacing-xl: 4rem      /* Grands espaces */
--spacing-2xl: 6rem     /* Très grands espaces */
```

---

## 📱 Responsive

### Breakpoints CSS
```css
/* Desktop: 1400px+ */
/* Tablet: 769px - 1399px */
/* Mobile: 320px - 768px */
```

### Features Responsive
- ✓ Menu burger sur mobile
- ✓ Grids adaptatifs
- ✓ Images fluides
- ✓ Textes scalables (clamp)
- ✓ Padding/margin adaptatif
- ✓ Sidebar dashboard adaptative

### Media Queries Principales
```css
@media (max-width: 768px) { /* Tablette */ }
@media (max-width: 480px) { /* Mobile */ }
```

---

## ⚡ Optimisations

### Performance
- ✓ CSS variables pour optimisation
- ✓ Minimal JavaScript (vanilla)
- ✓ CDN pour librairies
- ✓ Images Unsplash optimisées
- ✓ Animations GPU-accelerées (transform, opacity)
- ✓ Lazy loading pour images

### SEO
- ✓ Structure HTML5 sémantique
- ✓ Meta tags appropriés
- ✓ Alt text sur les images
- ✓ Heading hierarchy correcte
- ✓ URLs propres et descriptives

### Accessibilité
- ✓ Contraste des couleurs WCAG
- ✓ Labels sur formulaires
- ✓ Navigation au clavier
- ✓ Semantic HTML

### Code Quality
- ✓ Code commenté et propre
- ✓ Noms de classes logiques
- ✓ Modulaire et maintenable
- ✓ Validation JavaScript
- ✓ Gestion des erreurs

---

## 🎯 Fonctionnalités Bonus

✓ **Compteurs animés** pour statistiques  
✓ **Filtrage dynamique** sans rechargement  
✓ **Validation formulaires** côté client  
✓ **Toast notifications** élégantes  
✓ **Smooth scrolling** avec Lenis  
✓ **Scroll-triggered animations** GSAP  
✓ **Dashboard SaaS** complet avec Chart.js  
✓ **Glassmorphism** subtil  
✓ **Hover effects** sophistiqués  
✓ **Micro-interactions** partout  

---

## 🔧 Personnalisation

### Changer les couleurs
Modifiez les variables CSS dans `assets/css/styles.css`:
```css
:root {
  --red: #e10600;        /* Changez cette valeur */
  --black: #0a0a0a;
  --white: #ffffff;
}
```

### Changer les textes
Tous les textes sont en HTML, facilement modifiables.

### Ajouter des pages
1. Créez une nouvelle `.html` dans `/pages`
2. Copiez la structure d'une page existante
3. Modifiez le contenu

### Remplacer les images
Les images viennent d'Unsplash. Vous pouvez:
- Télécharger les images localement
- Remplacer les URLs
- Utiliser vos propres images

---

## 📚 Ressources

- **GSAP Docs**: https://greensock.com/docs/
- **Chart.js Docs**: https://www.chartjs.org/
- **Lenis**: https://github.com/studio-freight/lenis
- **Font Awesome**: https://fontawesome.com/
- **Google Fonts**: https://fonts.google.com/

---

## 🎓 Apprentissage

Ce projet montre comment construire un site web premium avec:
- ✓ Animations GSAP avancées
- ✓ Smooth scrolling
- ✓ Design moderne et minimaliste
- ✓ Responsive design
- ✓ JavaScript vanilla
- ✓ Glassmorphism
- ✓ Micro-interactions
- ✓ Validation formulaires

---

## 📝 Licence

Libre d'utilisation pour projets personnels et commerciaux.

---

## 🚀 Support

Pour toute question ou amélioration, n'hésitez pas à modifier et améliorer le code!

---

## 💡 Prochaines Améliorations Possibles

- [ ] Backend avec Node.js/Express
- [ ] Base de données (MongoDB/PostgreSQL)
- [ ] Authentification réelle (JWT)
- [ ] Système de paiement (Stripe)
- [ ] PWA (Progressive Web App)
- [ ] Analytics intégrées
- [ ] Email notifications
- [ ] Calendar intégré
- [ ] Video streaming
- [ ] Mobile app (React Native)

---

**Créé avec ❤️ pour FITNOVA**

**Push Beyond Limits! 💪**
