import { useContext } from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import FilmGrid from '../components/FilmGrid.jsx'
import FilmContext from '../context/FilmContext.js'
import './Accueil.css'

function Accueil() {
  const { films } = useContext(FilmContext)
  const filmsEnVedette = films.slice(0, 4)

  return (
    <main>
      <section className="hero">
        <div className="hero-text">
          <img className="hero-logo" src={logo} alt="CinéVault" />
          <span className="eyebrow">Bienvenue dans notre univers</span>
          <h1>Le cinéma,<br /><span>à portée de clic.</span></h1>
          <p>
            Retrouvez les films qui vous marquent, explorez de nouveaux genres
            et gardez votre collection préférée à portée de main.
          </p>
          <Link className="btn" to="/films">Découvrir les films</Link>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="film-frame">
            <img src={films[0]?.affiche} alt="" />
            <span className="play">▶</span>
          </div>
          <span className="stamp">CINÉ<br />CLUB</span>
        </div>
      </section>

      <section className="page featured">
        <div className="section-head">

          <div>
            <span className="eyebrow">À découvrir</span>
            <h2 className="title">Les films du moment</h2>
            <p className="intro">
              Une sélection pour commencer votre prochaine soirée cinéma.
            </p>
          </div>
          <Link className="btn-light" to="/films">Tout le catalogue <span aria-hidden="true">→</span></Link>
        </div>
        {filmsEnVedette.length > 0 ? (
          <FilmGrid films={filmsEnVedette} />
        ) : (
          <div className="empty">
            <h2>Votre catalogue est prêt à commencer</h2>
            <p>Ajoutez un film pour le voir apparaître ici.</p>
            <Link className="btn" to="/films/ajouter">Ajouter un film</Link>
          </div>
        )}
      </section>
    </main>
  )
}

export default Accueil
