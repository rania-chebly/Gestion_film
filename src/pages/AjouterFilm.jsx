import { useContext } from 'react'
import FilmForm from '../components/FilmForm.jsx'
import FilmContext from '../context/FilmContext.js'

function AjouterFilm() {
  const { films, setFilms } = useContext(FilmContext)

  function ajouterFilm(newFilm) {
    const nextId = films.reduce((highestId, film) => Math.max(highestId, film.id), 0) + 1
    setFilms((currentFilms) => [...currentFilms, { ...newFilm, id: nextId }])
  }

  return (
    <main className="page form-page">
      <span className="eyebrow">Votre collection</span>
      <h1 className="title">Ajouter un film</h1>
      <p className="intro">
        Renseignez les informations du film pour l’ajouter à votre catalogue.
      </p>
      <FilmForm onSave={ajouterFilm} submitLabel="Ajouter le film" />
    </main>
  )
}

export default AjouterFilm
