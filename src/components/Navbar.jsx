import { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import FilmContext from '../context/FilmContext.js'
import './Navbar.css'

function Navbar() {
  const { favoris } = useContext(FilmContext)

  return (
    <nav className="nav" aria-label="Navigation principale">
      <div className="nav-inner">
        <NavLink className="nav-link" to="/" end>
          Accueil
        </NavLink>
        <NavLink className="nav-link" to="/films">
          Films
        </NavLink>
        <NavLink className="nav-link" to="/favoris">
          Mes favoris ({favoris.length})
        </NavLink>
        <NavLink className="nav-link" to="/contact">
          Contact
        </NavLink>
        <NavLink className="nav-link nav-add" to="/films/ajouter">
          <span aria-hidden="true">+</span> Ajouter un film
        </NavLink>
      </div>
    </nav>
  )
}

export default Navbar
