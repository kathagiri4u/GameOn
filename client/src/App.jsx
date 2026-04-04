import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './pages/Home/Home'
import { Navigate } from 'react-router-dom'
import Food from './pages/Menu/Food'
import Brunch from './pages/Menu/Brunch'
import Drinks from './pages/Menu/Drinks'
import Events from './pages/Events/Events'
import Gallery from './pages/Gallery/Gallery'
import About from './pages/About/About'
import Contact from './pages/Contact/Contact'
import Employment from './pages/Employment/Employment'

export default function App() {
  return (
    <BrowserRouter basename="/GameOn">
      <Layout>
        <Routes>
          <Route path="/"            element={<Home />} />
          <Route path="/menu"        element={<Navigate to="/menu/food" replace />} />
          <Route path="/menu/food"   element={<Food />} />
          <Route path="/menu/brunch" element={<Brunch />} />
          <Route path="/menu/drinks" element={<Drinks />} />
          <Route path="/events"      element={<Events />} />
          <Route path="/gallery"     element={<Gallery />} />
          <Route path="/about"       element={<About />} />
          <Route path="/contact"     element={<Contact />} />
          <Route path="/employment"  element={<Employment />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
