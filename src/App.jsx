import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Navbar from './components/Navbar.jsx'
import { initialFilms } from './data/films.js'
import Accueil from './pages/Accueil.jsx'
import AjouterFilm from './pages/AjouterFilm.jsx'
import Contact from './pages/Contact.jsx'
import DetailsFilm from './pages/DetailsFilm.jsx'
import ListeFilms from './pages/ListeFilms.jsx'
import ModifierFilm from './pages/ModifierFilm.jsx'
import NotFound from './pages/NotFound.jsx'
import './App.css'

function App() {
  const [films, setFilms] = useState(initialFilms)

  return (
    <BrowserRouter>
      <div className="app">
        <Header />
        <Navbar />
        <Routes>
          <Route path="/" element={<Accueil films={films} />} />
          <Route
            path="/films"
            element={<ListeFilms films={films} />}
          />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/films/ajouter"
            element={<AjouterFilm films={films} setFilms={setFilms} />}
          />
          <Route
            path="/films/modifier/:id"
            element={<ModifierFilm films={films} setFilms={setFilms} />}
          />
          <Route
            path="/films/:id"
            element={<DetailsFilm films={films} setFilms={setFilms} />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
