# novaCart

## Application et Docker

NovaCart utilise Express pour gérer les produits. PostgreSQL enregistre les produits et Redis garde la liste en mémoire pendant 60 secondes. Quand on ajoute un produit, la liste en mémoire est effacée pour être mise à jour à la prochaine demande.

Le Dockerfile construit l’image en deux étapes. La première installe les paquets npm. La deuxième récupère ces paquets et ajoute le code. L’application tourne avec l’utilisateur `novacartuser`, qui a des droits limités. Le fichier `.dockerignore` exclut les fichiers inutiles à la construction de l’image, comme `node_modules/` sur le poste.

## Nginx et mot de passe

Nginx reçoit les requêtes sur le port `8080` et les transmet à Express sur le port `3000`.

En développement, l’application reçoit le mot de passe de la base depuis `.env`. En production, Docker Compose fournit le mot de passe dans un fichier secret ignoré par Git.

## Vérification

Une fois le projet lancé en production, exécuter :

```bash
curl -i http://localhost:8080/health
```

Si la réponse est `200 OK`, la requête est bien passée par Nginx et Express a pu se connecter à PostgreSQL.
