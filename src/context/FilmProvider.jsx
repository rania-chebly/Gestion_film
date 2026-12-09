import { useEffect, useState } from 'react'
import FilmContext from './FilmContext.js'
import { addFilm, deleteFilm, getFilms, updateFilm } from '../services/filmService.js'

function FilmProvider({ children }) {
  const [films, setFilms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [favoris, setFavoris] = useState(() => {
    const favorisSauvegardes = localStorage.getItem('favoris')
    return favorisSauvegardes ? JSON.parse(favorisSauvegardes) : []
  })

  useEffect(() => {
    localStorage.setItem('favoris', JSON.stringify(favoris))
  }, [favoris])

  useEffect(() => {
    async function chargerFilms() {
      setLoading(true)
      setError('')
      try {
        const filmsApi = await getFilms()
        setFilms(filmsApi)
      } catch (erreur) {
        setError(erreur.message)
      } finally {
        setLoading(false)
      }
    }

    chargerFilms()
  }, [])

  function toggleFavori(id) {
    setFavoris((currentFavoris) =>
      currentFavoris.includes(id)
        ? currentFavoris.filter((favoriId) => favoriId !== id)
        : [...currentFavoris, id],
    )
  }

  async function ajouterFilm(film) {
    setError('')
    try {
      const nouveauFilm = await addFilm(film)
      setFilms((currentFilms) => [...currentFilms, nouveauFilm])
      return true
    } catch (erreur) {
      setError(erreur.message)
      return false
    }
  }

  async function modifierFilm(id, film) {
    setError('')
    try {
      const filmModifie = await updateFilm(id, film)
      setFilms((currentFilms) =>
        currentFilms.map((item) => item.id === filmModifie.id ? filmModifie : item),
      )
      return true
    } catch (erreur) {
      setError(erreur.message)
      return false
    }
  }

  async function supprimerFilm(id) {
    setError('')
    try {
      await deleteFilm(id)
      setFilms((currentFilms) => currentFilms.filter((item) => item.id !== id))
      setFavoris((currentFavoris) => currentFavoris.filter((favoriId) => favoriId !== id))
      return true
    } catch (erreur) {
      setError(erreur.message)
      return false
    }
  }

  return (
    <FilmContext.Provider
      value={{
        films,
        loading,
        error,
        favoris,
        setFavoris,
        toggleFavori,
        ajouterFilm,
        modifierFilm,
        supprimerFilm,
      }}
    >
      {children}
    </FilmContext.Provider>
  )
}

export default FilmProvider
