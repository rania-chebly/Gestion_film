import { useState } from 'react'
import './Contact.css'

function Contact() {
  const [messageEnvoye, setMessageEnvoye] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    setMessageEnvoye(true)
    event.currentTarget.reset()
  }

  return (
    <main className="page contact">
      <header className="contact-head">
        <span className="eyebrow">On est à votre écoute</span>
        <h1 className="title">Contactez-nous</h1>
        <p className="intro">
          Une question sur votre catalogue ou une suggestion de film ?
          Écrivez-nous, nous serons ravis de vous lire.
        </p>
      </header>

      <div className="contact-box">
        <aside className="contact-info">
          <span className="contact-label">CinéVault</span>
          <h2>Parlons cinéma.</h2>
          <p>
            Vos idées nous aident à faire évoluer cette collection et à
            partager encore plus de belles histoires.
          </p>
          <div className="contact-item">
            <span className="contact-icon" aria-hidden="true">@</span>
            <div>
              <span className="contact-caption">Email</span>
              <a href="mailto:bonjour@cinevault.example">bonjour@cinevault.example</a>
            </div>
          </div>
          <div className="contact-item">
            <span className="contact-icon" aria-hidden="true">✦</span>
            <div>
              <span className="contact-caption">Notre promesse</span>
              <span>Une réponse avec le générique de fin.</span>
            </div>
          </div>
        </aside>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="contact-fields">
            <div className="field">
              <label htmlFor="contact-name">Votre nom</label>
              <input
                autoComplete="name"
                id="contact-name"
                name="name"
                placeholder="Ex. Camille Martin"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="contact-email">Votre email</label>
              <input
                autoComplete="email"
                id="contact-email"
                name="email"
                placeholder="vous@exemple.fr"
                required
                type="email"
              />
            </div>
            <div className="field field-wide">
              <label htmlFor="contact-subject">Sujet</label>
              <select defaultValue="" id="contact-subject" name="subject" required>
                <option disabled value="">Choisir un sujet</option>
                <option value="suggestion">Suggestion de film</option>
                <option value="question">Question sur le catalogue</option>
                <option value="other">Autre demande</option>
              </select>
            </div>
            <div className="field field-wide">
              <label htmlFor="contact-message">Votre message</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Dites-nous tout..."
                required
                rows="5"
              />
            </div>
          </div>
          <p className="form-note">
            Formulaire de démonstration : aucun message n’est envoyé ni enregistré.
          </p>
          <button className="btn" type="submit">
            Envoyer le message <span aria-hidden="true">→</span>
          </button>
          {messageEnvoye && (
            <p className="success" role="status">
              Merci pour votre message ! L’envoi est simulé dans cette démo.
            </p>
          )}
        </form>
      </div>
    </main>
  )
}

export default Contact
