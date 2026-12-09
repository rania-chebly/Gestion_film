const API_URL = 'http://localhost:3000/movies'

async function readResponse(response) {
  if (!response.ok) {
    let message = 'Une erreur est survenue lors de la communication avec l’API.'
    try {
      const data = await response.json()
      if (data.errors) message = data.errors.join(' ')
      else if (data.message) message = data.message
    } catch {
      // Garder le message par défaut si la réponse ne contient pas de JSON.
    }
    throw new Error(message)
  }

  if (response.status === 204) return null
  return response.json()
}

export async function getFilms() {
  const response = await fetch(API_URL)
  return readResponse(response)
}

export async function getFilm(id) {
  const response = await fetch(`${API_URL}/${id}`)
  return readResponse(response)
}

export async function addFilm(film) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(film),
  })
  return readResponse(response)
}

export async function updateFilm(id, film) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(film),
  })
  return readResponse(response)
}

export async function deleteFilm(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  })
  return readResponse(response)
}
