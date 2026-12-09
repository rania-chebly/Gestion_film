import { useContext } from 'react'
import FilmForm from '../components/FilmForm.jsx'
import FilmContext from '../context/FilmContext.js'

function AjouterFilm() {
  const { ajouterFilm, error } = useContext(FilmContext)

  return (
    <main className="page form-page">
      <span className="eyebrow">Votre collection</span>
      <h1 className="title">Ajouter un film</h1>
      <p className="intro">
        Renseignez les informations du film pour l’ajouter à votre catalogue.
      </p>
      {error && <p className="error" role="alert">{error}</p>}
      <FilmForm onSave={ajouterFilm} submitLabel="Ajouter le film" />
    </main>
  )
}

export default AjouterFilm
