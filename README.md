# TP2 NestJS

Suite du [TP1](https://github.com/faressjebali/tpweb-tp1) : ce projet part de l'API Todo du TP1.

Énoncés : [`docs/enonce-tp1.pdf`](docs/enonce-tp1.pdf), [`docs/enonce-tp2.pdf`](docs/enonce-tp2.pdf)
et [`docs/enonce-tp2-v2.pdf`](docs/enonce-tp2-v2.pdf).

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
`CvService` redéfinit seulement la transformation de `userId` / `skillIds` en entités.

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
http/          requêtes de test manuel (REST Client) : todos.http, cvs.http
scripts/       génération d'un token JWT de test
src/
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
