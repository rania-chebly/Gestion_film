import { useContext } from 'react'
import { Link, useParams } from 'react-router-dom'
import FilmForm from '../components/FilmForm.jsx'
import FilmContext from '../context/FilmContext.js'

function ModifierFilm() {
  const { films, setFilms } = useContext(FilmContext)
  const { id } = useParams()
  const film = films.find((item) => item.id === Number(id))

  if (!film) {
    return (
      <main className="page">
        <div className="empty">
          <h1 className="title">Film introuvable</h1>
          <p>Impossible de modifier un film qui n’est pas dans le catalogue.</p>
          <Link className="btn" to="/films">Retour à la liste</Link>
        </div>
      </main>
    )
  }

  function modifierFilm(updatedFilm) {
    setFilms((currentFilms) =>
      currentFilms.map((item) => item.id === film.id ? { ...updatedFilm, id: film.id } : item),
    )
  }

  return (
    <main className="page form-page">
      <span className="eyebrow">Votre collection</span>
      <h1 className="title">Modifier un film</h1>
      <p className="intro">
        Mettez à jour les informations de « {film.titre} ».
      </p>
      <FilmForm
        key={film.id}
        initialFilm={film}
        onSave={modifierFilm}
        submitLabel="Enregistrer les modifications"
      />
    </main>
  )
}

export default ModifierFilm
