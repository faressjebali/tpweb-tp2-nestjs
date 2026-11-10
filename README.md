# TP1 NestJS — API Todo

API de gestion de todos en deux versions :

- **v1** (`/v1/todos`) : stockage en mémoire, id = uuid.
- **v2** (`/v2/todos`) : persistance MySQL via TypeORM, id auto-incrémenté.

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
