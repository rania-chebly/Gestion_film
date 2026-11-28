import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <main className="page">
      <div className="empty notfound">
        <span className="eyebrow">Erreur 404</span>
        <h1 className="title">Page introuvable</h1>
        <p>La page que vous cherchez n’existe pas ou a été déplacée.</p>
        <Link className="btn" to="/">Retour à l’accueil</Link>
      </div>
    </main>
  )
}

export default NotFound
