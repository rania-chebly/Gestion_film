# CinéVault

Application React/Vite de gestion d’un catalogue de films. L’interface suit une
organisation simple en `components`, `pages` et `data`, comme le projet
university-app.

## Démarrer

Lancez l’API dans un premier terminal :

```sh
cd api-films
npm install
npm start
```

Gardez ce terminal ouvert. Dans un deuxième terminal, à la racine du projet,
lancez l’application React :

```sh
npm install
npm run dev
```

L’API est disponible à l’adresse `http://localhost:3000/movies`.

## Fonctionnalités

- Parcourir les films, rechercher par titre et filtrer par genre.
- Consulter les détails, ajouter, modifier et supprimer un film.
- Valider les champs du formulaire (titre, réalisateur, genre, année, durée,
  note et URL de l’affiche).
- Les données du catalogue sont chargées depuis l’API JSON.
