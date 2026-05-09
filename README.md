# ✦ YourNote

Une application web de gestion de notes personnelles avec système d'authentification, priorités et recherche en temps réel.

Développée avec **React** (frontend) et **Laravel** (backend API REST), connectés via **MySQL**.

---

## 🛠 Technologies utilisées

| Côté            | Stack                    |
| --------------- | ------------------------ |
| Frontend        | React, React Router      |
| Backend         | Laravel (PHP)            |
| Base de données | MySQL                    |
| Auth            | Laravel Sanctum (tokens) |

---

## ⚙️ Installation

### Prérequis

Assure-toi d'avoir installé sur ta machine :

- [Node.js](https://nodejs.org/) (v18+)
- [PHP](https://www.php.net/) (v8.1+)
- [Composer](https://getcomposer.org/)
- [MySQL](https://www.mysql.com/)

---

### 1. Cloner le projet

```bash
git clone https://github.com/kacembaccouch/Application-de-Gestion-de-Notes-Personnelles.git
cd GESTIONDESNOTES
```

---

### 2. Backend — Laravel

```bash
# Aller dans le dossier backend
cd backend

# Installer les dépendances PHP
composer install

# Copier le fichier d'environnement
cp .env.example .env

# Générer la clé de l'application
php artisan key:generate
```

Ouvre le fichier `.env` et configure ta base de données :

```env
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=notes_db
DB_USERNAME=root
DB_PASSWORD=pass
```

Ensuite :

```bash
# Créer la base de données et lancer les migrations
php artisan migrate

# (Optionnel) Remplir avec des données de test
php artisan db:seed

# Lancer le serveur Laravel
php artisan serve
```

L'API sera disponible sur : `http://localhost:8000`

---

### 3. Frontend — React

```bash
# Aller dans le dossier frontend
cd ../frontend

# Installer les dépendances
npm install

# Lancer l'application React
npm run dev
```

L'application sera disponible sur : `http://localhost:5173`

---

## 🚀 Lancement rapide (résumé)

Ouvre **deux terminaux** en parallèle :

**Terminal 1 — Backend :**

```bash
cd backend
php artisan serve
```

**Terminal 2 — Frontend :**

```bash
cd frontend
npm run dev
```

---

## ✨ Fonctionnalités

- Inscription et connexion sécurisée
- Créer, modifier et supprimer des notes
- Filtrer les notes par priorité (Haute / Moyenne / Basse)
- Recherche en temps réel
- Interface sombre responsive

---

## 👤 Auteur

Developped By **kacem Baccouch**
