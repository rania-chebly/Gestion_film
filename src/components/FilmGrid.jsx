import FilmCard from './FilmCard.jsx'

function FilmGrid({ films }) {
  return (
    <div className="films">
      {films.map((film) => <FilmCard key={film.id} film={film} />)}
    </div>
  )
}

export default FilmGrid
