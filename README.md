# CinéVault

Application React/Vite de gestion d’un catalogue de films. L’interface suit une
organisation simple en `components`, `pages` et `data`, comme le projet
university-app.

## Démarrer

```sh
npm install
npm run dev
```

## Fonctionnalités

- Parcourir les films, rechercher par titre et filtrer par genre.
- Consulter les détails, ajouter, modifier et supprimer un film.
- Valider les champs du formulaire (titre, réalisateur, genre, année, durée,
  note et URL de l’affiche).
- Données d’exemple et modifications conservées en mémoire pendant la session.

Les exemples sont définis dans `src/data/films.js`. Aucun serveur ni appel API
n’est utilisé; les données sont réinitialisées au rechargement de la page.
