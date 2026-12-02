# Portfolio Professionnel — Amadou Kadri Issoufou

Portfolio moderne, responsive et interactif développé avec **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Lucide React** et **EmailJS**.  
Il présente le parcours académique, les compétences techniques, les projets professionnels, personnels et académiques, les certifications ainsi que les coordonnées d'**Amadou Kadri Issoufou** (Étudiant en Master — Systèmes Distribués & Intelligence Artificielle à l'ENSET Mohammedia, Maroc).

---

## Architecture du projet

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ContactForm.jsx
│   │   ├── Footer.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── SectionTitle.jsx
│   │   └── SkillCard.jsx
│   ├── data/
│   │   ├── certifications.js
│   │   ├── education.js
│   │   ├── personalInfo.js
│   │   ├── projects.js
│   │   └── skills.js
│   ├── sections/
│   │   ├── About.jsx
│   │   ├── Certifications.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Hero.jsx
│   │   ├── Languages.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   └── SoftSkills.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .env.example
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

---

## Prérequis

- **Node.js** (version 18 ou supérieure recommandée)
- **npm** (inclus avec Node.js)

---

## Installation

1. Cloner le dépôt GitHub :

```bash
git clone <url-de-votre-depot>
cd Portfolio
```

2. Installer les dépendances :

```bash
npm install
```

---

## Configuration des variables d'environnement (EmailJS)

Le formulaire de contact utilise **EmailJS** côté client afin d'envoyer des messages sans exposer de clés privées dans le code source.

1. Créez un compte sur [EmailJS](https://www.emailjs.com/).
2. Ajoutez un service d'envoi email (ex. Gmail) pour obtenir votre `Service ID`.
3. Créez un modèle d'email (`Template ID`) utilisant les variables suivantes :
   - `{{from_name}}`
   - `{{from_email}}`
   - `{{reply_to}}`
   - `{{subject}}`
   - `{{message}}`
   - `{{to_name}}`
4. Récupérez votre `Public Key` dans **Account > General**.
5. Copiez `.env.example` vers `.env` à la racine du projet :

```bash
cp .env.example .env
```

6. Renseignez vos identifiants dans `.env` :

```env
VITE_EMAILJS_SERVICE_ID=votre_service_id
VITE_EMAILJS_TEMPLATE_ID=votre_template_id
VITE_EMAILJS_PUBLIC_KEY=votre_public_key
```

> **Important :** Le fichier `.env` est listé dans `.gitignore` et ne doit jamais être commité sur GitHub.

---

## Lancer le serveur local

```bash
npm run dev
```

Ouvrez ensuite l'URL affichée dans le terminal (par défaut `http://localhost:5173`).

---

## Construire la version de production

```bash
npm run build
```

Les fichiers optimisés sont générés dans le dossier `dist/`. Vous pouvez prévisualiser le build localement avec :

```bash
npm run preview
```

---

## Déploiement sur Vercel (en ligne 24h/24)

1. Poussez votre code sur un dépôt **GitHub**.
2. Connectez-vous sur [Vercel](https://vercel.com/) et cliquez sur **Add New... > Project**.
3. Importez votre dépôt GitHub (Vercel détecte automatiquement **Vite** grâce à `vercel.json`).
4. Dans **Settings > Environment Variables**, ajoutez les 3 variables :
   - `VITE_EMAILJS_SERVICE_ID`
   - `VITE_EMAILJS_TEMPLATE_ID`
   - `VITE_EMAILJS_PUBLIC_KEY`
5. Cliquez sur **Deploy**. Chaque `git push` sur la branche principale déclenchera automatiquement un nouveau déploiement.
6. Pour connecter un nom de domaine personnalisé ultérieurement, rendez-vous dans **Project Settings > Domains** sur Vercel et ajoutez votre domaine.
