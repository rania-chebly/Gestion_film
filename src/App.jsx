import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import Navbar from './components/Navbar.jsx'
import FilmProvider from './context/FilmProvider.jsx'
import Accueil from './pages/Accueil.jsx'
import AjouterFilm from './pages/AjouterFilm.jsx'
import Contact from './pages/Contact.jsx'
import DetailsFilm from './pages/DetailsFilm.jsx'
import Favoris from './pages/Favoris.jsx'
import ListeFilms from './pages/ListeFilms.jsx'
import ModifierFilm from './pages/ModifierFilm.jsx'
import NotFound from './pages/NotFound.jsx'
import './App.css'

function App() {
  return (
    <FilmProvider>
      <BrowserRouter>
        <div className="app">
          <Header />
          <Navbar />
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/films" element={<ListeFilms />} />
            <Route path="/favoris" element={<Favoris />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/films/ajouter" element={<AjouterFilm />} />
            <Route path="/films/modifier/:id" element={<ModifierFilm />} />
            <Route path="/films/:id" element={<DetailsFilm />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </FilmProvider>
  )
}

export default App
