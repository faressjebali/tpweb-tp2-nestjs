# TP2 NestJS

Suite du [TP1](https://github.com/faressjebali/tpweb-tp1) : ce projet part de l'API Todo du TP1.

## API Todo (TP1)

API de gestion de todos en deux versions :

- **v1** (`/v1/todos`) : stockage en mémoire, id = uuid.
- **v2** (`/v2/todos`) : persistance MySQL via TypeORM, id auto-incrémenté.

Énoncés : [`docs/enonce-tp1.pdf`](docs/enonce-tp1.pdf) et [`docs/enonce-tp2.pdf`](docs/enonce-tp2.pdf).

## Structure

```
docs/          énoncé du TP
http/          requêtes de test manuel (REST Client)
src/
  common/      CommonModule (provider uuid), entité de timestamps, pagination, messages d'erreur
  demo/        module de démonstration de l'injection du provider uuid
  todo/        module Todo : v1 en mémoire, v2 en base, DTOs
test/          tests e2e
```

## Pré-requis

- Node.js
- Docker (pour MySQL)

## Installation

```bash
npm install
cp .env.example .env   # puis adapter les valeurs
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

Les requêtes de test manuel de chaque exercice sont dans `http/todos.http`
(extension VS Code « REST Client »).
