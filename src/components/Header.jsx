import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'
import './Header.css'

function Header() {
  return (
    <header className="header">
      <Link className="brand" to="/" aria-label="CinéVault, accueil">
        <img className="logo" src={logo} alt="CinéVault" />
        <span className="tagline">Votre collection de cinéma</span>
      </Link>
      <div className="note">
        <span className="note-icon" aria-hidden="true">●</span>
        <span>Le cinéma, à portée de clic.</span>
      </div>
    </header>
  )
}

export default Header
