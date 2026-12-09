import { useContext, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import FilmGrid from '../components/FilmGrid.jsx'
import FilmContext from '../context/FilmContext.js'
import { genres } from '../data/films.js'
import './ListeFilms.css'

function ListeFilms() {
  const { films, loading, error } = useContext(FilmContext)
  const [recherche, setRecherche] = useState('')
  const [genreChoisi, setGenreChoisi] = useState('')

  const filmsFiltres = useMemo(() => {
    const terme = recherche.trim().toLocaleLowerCase('fr')
    return films.filter((film) => {
      const correspondTitre = film.titre.toLocaleLowerCase('fr').includes(terme)
      const correspondGenre = !genreChoisi || film.genre === genreChoisi
      return correspondTitre && correspondGenre
    })
  }, [films, genreChoisi, recherche])

  return (
    <main className="page films-page">
      <div className="section-head">
        <div>
          <span className="eyebrow">Le catalogue</span>
          <h1 className="title">Tous les films</h1>
          <p className="intro">
            Recherchez un titre ou filtrez la collection par genre.
          </p>
        </div>
        <Link className="btn" to="/films/ajouter">
          <span aria-hidden="true">+</span> Ajouter un film
        </Link>
      </div>

      <div className="filters">
        <div className="filter">
          <label htmlFor="recherche-film">Rechercher par titre</label>
          <input
            id="recherche-film"
            type="search"
            placeholder="Ex. Inception"
            value={recherche}
            onChange={(event) => setRecherche(event.target.value)}
          />
        </div>
        <div className="filter">
          <label htmlFor="filtre-genre">Filtrer par genre</label>
          <select
            id="filtre-genre"
            value={genreChoisi}
            onChange={(event) => setGenreChoisi(event.target.value)}
          >
            <option value="">Tous les genres</option>
            {genres.map((genre) => <option key={genre} value={genre}>{genre}</option>)}
          </select>
        </div>
      </div>

      <p className="count" aria-live="polite">
        {filmsFiltres.length} {filmsFiltres.length > 1 ? 'films trouvés' : 'film trouvé'}
      </p>

      {loading ? (
        <div className="empty" role="status">
          <h2>Chargement des films...</h2>
        </div>
      ) : error ? (
        <div className="empty" role="alert">
          <h2>Impossible de charger les films</h2>
          <p>{error}</p>
        </div>
      ) : filmsFiltres.length > 0 ? (
        <FilmGrid films={filmsFiltres} />
      ) : (
        <div className="empty">
          <h2>Aucun film trouvé</h2>
          <p>Essayez un autre titre ou sélectionnez un autre genre.</p>
          <button
            className="btn-light"
            type="button"
            onClick={() => {
              setRecherche('')
              setGenreChoisi('')
            }}
          >
            Effacer les filtres
          </button>
        </div>
      )}
    </main>
  )
}

export default ListeFilms
