<<<<<<< HEAD

# novaCart

=======

# novaCart https://github.com/amelbdj/novaCart

> > > > > > > origin/main

## Application et Docker

NovaCart utilise Express pour gérer les produits. PostgreSQL enregistre les produits et Redis garde la liste en mémoire pendant 60 secondes. Quand on ajoute un produit, la liste en mémoire est effacée pour être mise à jour à la prochaine demande.

Le Dockerfile construit l’image en deux étapes. La première installe les paquets npm. La deuxième récupère ces paquets et ajoute le code. L’application tourne avec l’utilisateur `novacartuser`, qui a des droits limités. Le fichier `.dockerignore` exclut les fichiers inutiles à la construction de l’image, comme `node_modules/` sur le poste.

## Nginx et mot de passe

Nginx reçoit les requêtes sur le port `8080` et les transmet à Express sur le port `3000`.

En développement, l’application reçoit le mot de passe de la base depuis `.env`. En production, Docker Compose fournit le mot de passe dans un fichier secret ignoré par Git.

## Prérequis

Pour exécuter NovaCart, il faut disposer de :

- Docker Engine ou Docker Desktop
- Docker Compose
- Git pour récupérer le projet
- Un terminal pour exécuter les commandes
- curl pour tester les routes de l'API

Vérifier que Docker et Docker Compose sont installés :

```bash
docker --version
docker compose version
```

Cloner le projet :

```bash
git clone https://github.com/amelbdj/novaCart.git
cd novaCart
```

## Lancer le projet en production

Depuis le dossier `novaCart`, exécuter :

```bash
cp .env.example .env
mkdir -p secrets
```

Choisir un mot de passe dans `.env`, puis créer `secrets/db_password.txt`. Dans ce fichier, écrire uniquement le même mot de passe, sur une ligne, sans `POSTGRES_PASSWORD=`.

Si PostgreSQL a déjà été lancé, utiliser le mot de passe actuel de la base.

Démarrer les conteneurs :

```bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d --build
```

## Vérification

Une fois le projet lancé en production, exécuter :

```bash
curl -i http://localhost:8080/health
```

Si la réponse est `200 OK`, la requête est bien passée par Nginx et Express a pu se connecter à PostgreSQL.
<<<<<<< HEAD
=======

## Architecture Docker

L'application NovaCart repose sur quatre services :

- **proxy (Nginx)** : reçoit les requêtes HTTP et les transmet à l'application Express.
- **app (Node.js / Express)** : expose les routes de l'API.
- **db (PostgreSQL)** : stocke les produits dans une base de données.
- **cache (Redis)** : conserve temporairement la liste des produits pendant 60 secondes.

L'infrastructure utilise deux réseaux Docker :

- **public** : communication entre Nginx et Express.
- **private** : communication entre Express, PostgreSQL et Redis.

Seul le port de Nginx est publié sur l'hôte. PostgreSQL et Redis restent accessibles par les réseaux Docker sans publication de leurs ports.

Le volume nommé `db_data` assure la persistance des données PostgreSQL après la suppression ou la recréation des conteneurs.

## Environnement de développement

Créer un fichier `.env` à partir de `.env.example` et renseigner `POSTGRES_PASSWORD`.

Pour démarrer :

```bash
docker compose up -d --build
```

Docker Compose utilise automatiquement `docker-compose.yml` et `docker-compose.override.yml`.

En développement, le dossier `./app/src` est monté dans `/app/src` pour rendre les modifications du code source disponibles dans le conteneur.

L'application est accessible sur :

`http://localhost:8080`

Pour afficher les services :

```bash
docker compose ps
```

Pour arrêter les conteneurs sans supprimer les volumes :

```bash
docker compose down
```

## Tests

Le script `test.sh` permet de démarrer la pile, consulter les conteneurs, tester les routes `/health` et `/products`, créer un produit et arrêter les services.

Pour l'exécuter :

```bash
chmod +x test.sh
./test.sh
```

Le script crée un nouveau produit à chaque exécution.

La persistance PostgreSQL a également été vérifiée manuellement en recréant les conteneurs sans supprimer le volume.

## Tests de production isolés

Le fichier facultatif `docker-compose.test.yml` permet de tester la configuration de production sans modifier le volume PostgreSQL du développement.

Cet environnement utilise :

- Le projet Compose `novacart-test`
- Le port local `8081`
- Le volume PostgreSQL `novacart_test_db_data`
- Le secret `db_password`
- Une limite de 512 Mio de RAM et de 0,5 CPU pour l'application

Ce fichier sert aux tests locaux et ne remplace pas `docker-compose.prod.yml`.

## Validation réalisée

Les tests manuels ont confirmé :

- Le démarrage des quatre services avec des healthchecks réussis.
- Les réponses de `/health` et `/products`.
- La création de produits dans PostgreSQL.
- La persistance des produits après recréation des conteneurs.
- La création et l'invalidation du cache Redis.
- Le fonctionnement de l'application avec une configuration de production isolée.

## Schéma d'architecture

```mermaid
flowchart TD
    U[Utilisateur] --> P[Nginx - proxy]
    P -->|Réseau public| A[Node.js Express - app]
    A -->|Réseau privé| D[(PostgreSQL - db)]
    A -->|Réseau privé| R[(Redis - cache)]
    D --> V[(Volume db_data)]
```

### Résultat de l'exécution

![Résultat du script test.sh](docs/test-sh.png)

> > > > > > > origin/main
