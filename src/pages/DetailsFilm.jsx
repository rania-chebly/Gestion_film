import { useContext } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import FilmContext from '../context/FilmContext.js'
import './DetailsFilm.css'

function DetailsFilm() {
  const { films, setFilms, favoris, setFavoris, toggleFavori } = useContext(FilmContext)
  const { id } = useParams()
  const navigate = useNavigate()
  const film = films.find((item) => item.id === Number(id))
  const estFavori = film ? favoris.includes(film.id) : false

  if (!film) {
    return (
      <main className="page">
        <div className="empty">
          <span className="eyebrow">Film introuvable</span>
          <h1 className="title">Ce film n’existe pas dans le catalogue.</h1>
          <p className="intro">Il a peut-être été supprimé ou l’adresse est incorrecte.</p>
          <Link className="btn" to="/films">Retour à la liste</Link>
        </div>
      </main>
    )
  }

  function supprimerFilm() {
    const confirmation = window.confirm(`Voulez-vous vraiment supprimer « ${film.titre} » ?`)
    if (!confirmation) return

    setFilms((currentFilms) => currentFilms.filter((item) => item.id !== film.id))
    setFavoris((currentFavoris) => currentFavoris.filter((favoriId) => favoriId !== film.id))
    navigate('/films')
  }

  return (
    <main className="page details-page">
      <Link className="back" to="/films">← Retour aux films</Link>
      <div className="details">
        <img
          className="poster-large"
          src={film.affiche}
          alt={`Affiche du film ${film.titre}`}
          onError={(event) => {
            event.currentTarget.style.visibility = 'hidden'
          }}
        />
        <section className="details-info">
          <span className="eyebrow">{film.genre} · {film.annee}</span>
          <h1>{film.titre}</h1>
          <p className="director">Un film réalisé par {film.realisateur}</p>
          <dl className="facts">
            <div>
              <dt>Genre</dt>
              <dd>{film.genre}</dd>
            </div>
            <div>
              <dt>Année de sortie</dt>
              <dd>{film.annee}</dd>
            </div>
            <div>
              <dt>Durée</dt>
              <dd>{film.duree} min</dd>
            </div>
            <div>
              <dt>Note</dt>
              <dd><span className="star" aria-hidden="true">★</span> {Number(film.note).toFixed(1)} / 10</dd>
            </div>
          </dl>
          <div className="actions">
            <button
              type="button"
              aria-label={estFavori ? 'Retirer des favoris' : 'Ajouter aux favoris'}
              aria-pressed={estFavori}
              onClick={() => toggleFavori(film.id)}
              style={{ border: 0, background: 'none', color: estFavori ? '#b91c2b' : '#766c6c', cursor: 'pointer', fontSize: '1.3rem' }}
            >
              {estFavori ? '♥ Retirer des favoris' : '♡ Ajouter aux favoris'}
            </button>
            <Link className="btn" to={`/films/modifier/${film.id}`}>Modifier</Link>
            <button className="btn-danger" type="button" onClick={supprimerFilm}>Supprimer</button>
          </div>
        </section>
      </div>
    </main>
  )
}

export default DetailsFilm
