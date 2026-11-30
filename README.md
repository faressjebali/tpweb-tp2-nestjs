# TP2 NestJS

Suite du [TP1](https://github.com/faressjebali/tpweb-tp1) : ce projet part de l'API Todo du TP1.

Énoncés : [`docs/enonce-tp1.pdf`](docs/enonce-tp1.pdf), [`docs/enonce-tp2.pdf`](docs/enonce-tp2.pdf)
et [`docs/enonce-tp2-v2.pdf`](docs/enonce-tp2-v2.pdf).

> **Branche `auth`** : authentification et autorisation (Passport + JWT), créée à partir
> de `master`. Le middleware `auth-user` y est désactivé. Voir [Authentification](#authentification-branche-auth).

## Contenu

### API Todo (TP1)

- **v1** (`/v1/todos`) : stockage en mémoire, id = uuid.
- **v2** (`/v2/todos`) : persistance MySQL via TypeORM, id auto-incrémenté.

### Middleware d'authentification (TP2)

`AuthMiddleware` (`src/common/middlewares`) est appliqué au contrôleur Todo de la
partie persistance (`/v2/todos`) :

- il lit le token JWT du header `auth-user`, le vérifie avec `JWT_SECRET` et en extrait `userId` ;
- `userId` est injecté dans la requête (`req.userId`), récupéré dans le contrôleur avec le décorateur `@UserId()` ;
- sans token, avec un token invalide ou sans `userId` : réponse `401` envoyée avec `res.json` ;
- à l'ajout, le todo est rattaché au user ; update / delete / soft delete / restore : `403` si ce n'est pas son créateur.

Pour générer un token de test : `npm run token -- <userId>` (ou via [jwt.io](https://jwt.io/) avec le secret du `.env`).

### Gestionnaire de cvs (TP2)

```
User 1 ──── * Cv * ──── * Skill
```

- `User` (id, username, email, password) ;
- `Cv` (id, name, firstname, age, cin, job, path) — `ManyToOne` vers User, `ManyToMany` vers Skill (table `cv_skill`) ;
- `Skill` (id, designation).

CRUD complet sur `/users`, `/skills` et `/cvs`. Le code est factorisé dans
`GenericCrudService` (`src/common/crud`) dont héritent les trois services ;
`CvService` redéfinit seulement la transformation de `skillIds` (et, sur `master`, de `userId`) en entités.

### Authentification (branche `auth`)

- `AuthMiddleware` est désactivé (retiré de `AppModule`) ;
- `User` : `username` (unique), `password` (haché avec bcrypt), `email` (unique), `role` ;
- `AuthModule` : `POST /auth/register` et `POST /auth/login` (`{ identifier, password }`, identifier = username ou email)
  qui renvoie `{ access_token }` signé avec `JwtService` (`JWT_SECRET`, 1 h) ;
- `JwtStrategy` (Passport) lit le header `Authorization: Bearer <token>` et injecte le user dans `req.user`,
  récupéré par le décorateur `@User()` ;
- `JwtAuthGuard` protège `/cvs` et `/v2/todos` ;
- `RolesGuard` + décorateur `@Roles(...)` : accès réservé aux rôles déclarés (`@Roles(Role.ADMIN)` sur `/users`
  et sur l'écriture des `/skills`). Aucun rôle n'est codé en dur dans le guard et la colonne `role` est un
  varchar : ajouter un rôle = ajouter une valeur à l'enum `Role` ;
- cvs : le user connecté devient propriétaire, il ne voit / modifie / supprime que ses cvs (`403` sinon),
  un admin récupère tous les cvs.

Le seed crée un admin `admin` / `admin123` ; les users générés ont le mot de passe `password123`.
Requêtes de test : `http/auth.http`.

### Seed

`src/commands/seed.ts` est une application Nest standalone
(`NestFactory.createApplicationContext`) qui réutilise les services pour insérer
des données fictives générées avec [`@ngneat/falso`](https://ngneat.github.io/falso/).

```bash
npm run seed
```

> Le projet est en ESM (Nest 12) : `ts-node` ne sait pas charger les paquets Nest dans ce
> mode, le script compile donc le projet (`nest build`) puis exécute `dist/commands/seed.js`.

## Structure

```
docs/          énoncés
http/          requêtes de test manuel (REST Client) : todos.http, cvs.http, auth.http
scripts/       génération d'un token JWT de test
src/
  auth/        (branche auth) AuthModule, JwtStrategy, guards, décorateurs @User / @Roles
  commands/    seed de la base (application standalone)
  common/      CommonModule (uuid), CRUD générique, middleware, décorateur, timestamps, pagination, messages d'erreur
  cv/ skill/ user/   modules du gestionnaire de cvs
  demo/        démonstration de l'injection du provider uuid
  todo/        module Todo : v1 en mémoire, v2 en base, DTOs
test/          tests e2e
```

## Pré-requis

- Node.js
- Docker (pour MySQL)

## Installation

```bash
npm install
cp .env.example .env   # puis adapter les valeurs (dont JWT_SECRET)
docker compose up -d   # démarre MySQL
```

## Lancement

```bash
npm run start:dev
```

L'API écoute sur le port défini par `PORT` dans `.env`.

## Tests

```bash
npm run test       # tests unitaires
npm run lint       # analyse statique
```

Les requêtes de test manuel sont dans `http/` (extension VS Code « REST Client »).
