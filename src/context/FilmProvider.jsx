import { useEffect, useState } from 'react'
import FilmContext from './FilmContext.js'
import { initialFilms } from '../data/films.js'

function FilmProvider({ children }) {
  const [films, setFilms] = useState(initialFilms)
  const [favoris, setFavoris] = useState(() => {
    const favorisSauvegardes = localStorage.getItem('favoris')
    return favorisSauvegardes ? JSON.parse(favorisSauvegardes) : []
  })

  useEffect(() => {
    localStorage.setItem('favoris', JSON.stringify(favoris))
  }, [favoris])

  function toggleFavori(id) {
    setFavoris((currentFavoris) =>
      currentFavoris.includes(id)
        ? currentFavoris.filter((favoriId) => favoriId !== id)
        : [...currentFavoris, id],
    )
  }

  return (
    <FilmContext.Provider value={{ films, setFilms, favoris, setFavoris, toggleFavori }}>
      {children}
    </FilmContext.Provider>
  )
}

export default FilmProvider
