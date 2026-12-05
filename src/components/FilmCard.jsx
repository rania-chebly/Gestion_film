import { useContext } from 'react'
import { Link } from 'react-router-dom'
import FilmContext from '../context/FilmContext.js'
import './FilmCard.css'

function FilmCard({ film }) {
  const { favoris, toggleFavori } = useContext(FilmContext)
  const estFavori = favoris.includes(film.id)

  return (
    <article className="card">
      <Link
        className="poster-link"
        to={`/films/${film.id}`}
        aria-label={`Voir les détails de ${film.titre}`}
      >
        <img
          className="poster"
          src={film.affiche}
          alt={`Affiche du film ${film.titre}`}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.visibility = 'hidden'
          }}
        />
        <span className="year">{film.annee}</span>
      </Link>
      <div className="card-body">
        <div className="card-top">
          <span className="genre">{film.genre}</span>
          <span className="rating" aria-label={`Note ${film.note} sur 10`}>
            <span aria-hidden="true">★</span> {Number(film.note).toFixed(1)}
          </span>
          <button
            type="button"
            aria-label={estFavori ? 'Retirer des favoris' : 'Ajouter aux favoris'}
            aria-pressed={estFavori}
            onClick={() => toggleFavori(film.id)}
            style={{ border: 0, background: 'none', color: estFavori ? '#b91c2b' : '#766c6c', cursor: 'pointer', fontSize: '1.3rem' }}
          >
            {estFavori ? '♥' : '♡'}
          </button>
        </div>
        <h3 className="card-title">{film.titre}</h3>
        <p className="card-director">Réalisé par {film.realisateur}</p>
        <Link className="more" to={`/films/${film.id}`}>
          Voir les détails <span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  )
}

export default FilmCard
