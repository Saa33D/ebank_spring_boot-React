# Ebank

Application de banque en ligne composée de :

- **Backend** : API REST Spring Boot (Java 17, Spring Security, JPA/Hibernate, MySQL, JWT)
- **Frontend** : SPA React + Vite (React Router, Axios, TailwindCSS)

---

## 1. Structure du projet

- `/ebank` : backend Spring Boot
- `/ebank-front` : frontend React

Chaque partie peut être lancée indépendamment (backend sur un port type `8080`, frontend sur un port Vite type `3000`).

---

## 2. Prérequis

- **Java 17**
- **Maven 3+**
- **Node.js** (version LTS recommandée) + **npm**
- Une base de données **MySQL** accessible

---

## 3. Backend : Spring Boot (`/ebank`)

### 3.1. Configuration

1. Se placer dans le dossier backend :

```bash
cd ebank
```

2. Configurer la connexion à la base de données MySQL dans `src/main/resources/application.properties` (URL, utilisateur, mot de passe, nom de la base, etc.).

3. Vérifier/adapter la configuration de sécurité (JWT, secret key, durée de validité, etc.).

### 3.2. Lancement en mode développement

```bash
mvn spring-boot:run
```

Par défaut, l’API est disponible sur :

- `http://localhost:8080`

---

## 4. Frontend : React + Vite (`/ebank-front`)

### 4.1. Installation des dépendances

1. Se placer dans le dossier frontend :

```bash
cd ebank-front
```

2. Installer les dépendances :

```bash
npm install
```

### 4.2. Lancement en mode développement

```bash
npm run dev
```

Par défaut, l’application est accessible sur un port type :

- `http://localhost:3000`

Si nécessaire, adapter l’URL de l’API backend (baseURL) dans les services Axios (par exemple dans `src/services/api.js`).

---

## 5. Build & production

### Backend

```bash
cd ebank
mvn clean package
```

Le jar généré dans `target/` peut être exécuté avec :

```bash
java -jar target/ebank-0.0.1-SNAPSHOT.jar
```

### Frontend

```bash
cd ebank-front
npm run build
```

Les fichiers statiques sont générés dans `dist/` et peuvent être servis par un serveur web ou intégrés derrière un reverse proxy.

---

## 6. Fonctionnalités principales

- Authentification avec JWT (clients et agents de guichet)
- Gestion des rôles côté backend (Spring Security) et frontend (ProtectedRoute)
- Portail **client** :
  - Dashboard (comptes, soldes)
  - Virements
  - Changement de mot de passe
- Portail **admin / agent** :
  - Gestion des clients
  - Gestion des comptes

---

## 7. Contributions

Les contributions sont les bienvenues :

- Fork du dépôt
- Création d’une branche de fonctionnalité
- Pull Request avec une description claire des changements

---

## 8. Licence

Préciser ici la licence choisie (MIT, Apache 2.0, propriétaire, etc.).
