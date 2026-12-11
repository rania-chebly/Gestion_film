import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { genres } from '../data/genres.js'

const currentYear = new Date().getFullYear()

function validateFilm(film) {
  const errors = {}
  const title = film.titre.trim()
  const director = film.realisateur.trim()
  if (!title) errors.titre = 'Le titre est obligatoire.'
  if (!director) errors.realisateur = 'Le réalisateur est obligatoire.'
  if (!film.genre) errors.genre = 'Veuillez choisir un genre.'

  const year = Number(film.annee)
  if (!film.annee || !Number.isInteger(year) || year < 1888 || year > currentYear) {
    errors.annee = `L’année doit être comprise entre 1888 et ${currentYear}.`
  }
  const duration = Number(film.duree)
  if (!film.duree || !Number.isFinite(duration) || duration <= 0) {
    errors.duree = 'La durée doit être un nombre positif.'
  }

  const rating = Number(film.note)
  if (film.note === '' || !Number.isFinite(rating) || rating < 0 || rating > 10) {
    errors.note = 'La note doit être comprise entre 0 et 10.'
  }

  try {
    const imageUrl = new URL(film.affiche)
    if (!['http:', 'https:'].includes(imageUrl.protocol)) {
      errors.affiche = 'L’affiche doit être une URL http ou https valide.'
    }
  } catch {
    errors.affiche = 'Veuillez saisir une URL d’affiche valide.'
  }

  return errors
}

function FilmForm({ initialFilm, onSave, submitLabel }) {
  const navigate = useNavigate()
  const [film, setFilm] = useState({
    titre: initialFilm?.titre ?? '',
    realisateur: initialFilm?.realisateur ?? '',
    genre: initialFilm?.genre ?? '',
    annee: initialFilm?.annee?.toString() ?? '',
    duree: initialFilm?.duree?.toString() ?? '',
    note: initialFilm?.note?.toString() ?? '',
    affiche: initialFilm?.affiche ?? '',
  })
  const [errors, setErrors] = useState({})

  function updateField(event) {
    const { name, value } = event.target
    setFilm((currentFilm) => ({ ...currentFilm, [name]: value }))
    setErrors((currentErrors) => ({ ...currentErrors, [name]: '' }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const validationErrors = validateFilm(film)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) return

    const success = await onSave({
      ...film,
      titre: film.titre.trim(),
      realisateur: film.realisateur.trim(),
      annee: Number(film.annee),
      duree: Number(film.duree),
      note: Number(film.note),
    })
    if (success) {
      navigate(initialFilm ? `/films/${initialFilm.id}` : '/films')
    }
  }

  return (
    <form className="form-box" onSubmit={handleSubmit} noValidate>
      <div className="fields">
        <div className="field field-wide">
          <label htmlFor="titre">Titre</label>
          <input
            id="titre"
            name="titre"
            value={film.titre}
            onChange={updateField}
            aria-invalid={Boolean(errors.titre)}
            aria-describedby={errors.titre ? 'titre-error' : undefined}
          />
          {errors.titre && <span className="error" id="titre-error">{errors.titre}</span>}
        </div>

        <div className="field">
          <label htmlFor="realisateur">Réalisateur</label>
          <input
            id="realisateur"
            name="realisateur"
            value={film.realisateur}
            onChange={updateField}
            aria-invalid={Boolean(errors.realisateur)}
            aria-describedby={errors.realisateur ? 'realisateur-error' : undefined}
          />
          {errors.realisateur && <span className="error" id="realisateur-error">{errors.realisateur}</span>}
        </div>

        <div className="field">
          <label htmlFor="genre">Genre</label>
          <select
            id="genre"
            name="genre"
            value={film.genre}
            onChange={updateField}
            aria-invalid={Boolean(errors.genre)}
            aria-describedby={errors.genre ? 'genre-error' : undefined}
          >
            <option value="">Choisir un genre</option>
            {genres.map((genre) => <option key={genre} value={genre}>{genre}</option>)}
          </select>
          {errors.genre && <span className="error" id="genre-error">{errors.genre}</span>}
        </div>

        <div className="field">
          <label htmlFor="annee">Année de sortie</label>
          <input
            id="annee"
            name="annee"
            type="number"
            min="1888"
            max={currentYear}
            step="1"
            value={film.annee}
            onChange={updateField}
            aria-invalid={Boolean(errors.annee)}
            aria-describedby={errors.annee ? 'annee-error' : undefined}
          />
          {errors.annee && <span className="error" id="annee-error">{errors.annee}</span>}
        </div>

        <div className="field">
          <label htmlFor="duree">Durée (minutes)</label>
          <input
            id="duree"
            name="duree"
            type="number"
            min="1"
            step="1"
            value={film.duree}
            onChange={updateField}
            aria-invalid={Boolean(errors.duree)}
            aria-describedby={errors.duree ? 'duree-error' : undefined}
          />
          {errors.duree && <span className="error" id="duree-error">{errors.duree}</span>}
        </div>

        <div className="field">
          <label htmlFor="note">Note sur 10</label>
          <input
            id="note"
            name="note"
            type="number"
            min="0"
            max="10"
            step="0.1"
            value={film.note}
            onChange={updateField}
            aria-invalid={Boolean(errors.note)}
            aria-describedby={errors.note ? 'note-error' : undefined}
          />
          {errors.note && <span className="error" id="note-error">{errors.note}</span>}
        </div>

        <div className="field field-wide">
          <label htmlFor="affiche">URL de l’affiche</label>
          <input
            id="affiche"
            name="affiche"
            type="url"
            placeholder="https://exemple.com/affiche.jpg"
            value={film.affiche}
            onChange={updateField}
            aria-invalid={Boolean(errors.affiche)}
            aria-describedby={errors.affiche ? 'affiche-error' : undefined}
          />
          {errors.affiche && <span className="error" id="affiche-error">{errors.affiche}</span>}
        </div>
      </div>

      <div className="form-buttons">
        <button className="btn" type="submit">{submitLabel}</button>
        <Link className="btn-light" to={initialFilm ? `/films/${initialFilm.id}` : '/films'}>
          Annuler
        </Link>
      </div>
    </form>
  )
}

export default FilmForm
