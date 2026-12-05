import { useContext } from 'react'
import FilmGrid from '../components/FilmGrid.jsx'
import FilmContext from '../context/FilmContext.js'

function Favoris() {
  const { films, favoris } = useContext(FilmContext)
  const filmsFavoris = films.filter((film) => favoris.includes(film.id))

  return (
    <main className="page">
      <div className="section-head">
        <div>
          <span className="eyebrow">Votre sélection</span>
          <h1 className="title">Mes favoris</h1>
          <p className="intro">Retrouvez ici les films que vous avez ajoutés à vos favoris.</p>
        </div>
      </div>

      {filmsFavoris.length > 0 ? (
        <FilmGrid films={filmsFavoris} />
      ) : (
        <div className="empty">
          <h2>Aucun favori pour le moment</h2>
          <p>Cliquez sur le cœur d’un film pour l’ajouter à vos favoris.</p>
        </div>
      )}
    </main>
  )
}

export default Favoris
