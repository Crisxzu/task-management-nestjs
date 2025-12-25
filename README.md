# Task Management API

Projet d'apprentissage NestJS pour la gestion de tâches avec PostgreSQL.

## Description

API REST simple pour gérer des tâches (CRUD complet) utilisant NestJS, TypeORM et PostgreSQL. <br/> 
Ce projet m'a permis d'apprendre les concepts de base de NestJS : modules, contrôleurs, services, validation, connexion à une base de données, etc.

## Technologies utilisées

- **NestJS** - Framework Node.js progressif
- **TypeORM** - ORM pour TypeScript/JavaScript
- **PostgreSQL** - Base de données relationnelle
- **TypeScript** - Langage de programmation
- **class-validator** - Validation des données
- **class-transformer** - Transformation des objets

## Prérequis

- Node.js (v18 ou supérieur)
- npm ou yarn
- PostgreSQL

## Configuration de la base de données

1. Créer une base de données PostgreSQL
2. Créer un fichier `.env` à la racine du projet :

```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=votre_utilisateur
DB_PASSWORD=votre_mot_de_passe
DB_NAME=task_management
DEBUG=true
```

## Installation

```bash
npm install
```

## Lancement de l'application

```bash
# Mode développement
npm run start:dev

# Mode production
npm run build
npm run start:prod
```

L'API sera accessible sur `http://localhost:3000`

## Endpoints API

### Tâches

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| GET | `/tasks` | Récupérer toutes les tâches (avec pagination et filtres) |
| GET | `/tasks/:id` | Récupérer une tâche par ID |
| POST | `/tasks` | Créer une nouvelle tâche |
| PUT | `/tasks/:id` | Mettre à jour une tâche |
| DELETE | `/tasks/:id` | Supprimer une tâche |

### Exemples de requêtes

**Créer une tâche :**
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Ma tâche", "description": "Description de la tâche"}'
```

**Récupérer toutes les tâches :**
```bash
curl http://localhost:3000/tasks
```

**Mettre à jour une tâche :**
```bash
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"status": 1}'
```

### Statuts des tâches

- `0` - Open (Ouvert)
- `1` - InProgress (En cours)
- `2` - Done (Terminé)
- `3` - Cancel (Annulé)

## Structure du projet

```
src/
├── config/           # Configuration de l'application
├── tasks/           # Module des tâches
│   ├── dto/         # Data Transfer Objects
│   ├── entities/    # Entités TypeORM
│   ├── interfaces/  # Interfaces TypeScript
│   ├── tasks.controller.ts
│   ├── tasks.service.ts
│   └── tasks.module.ts
├── app.module.ts    # Module racine
└── main.ts         # Point d'entrée
```

---
Made by Dazu