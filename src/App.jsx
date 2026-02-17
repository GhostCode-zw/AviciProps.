import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './Components/Home'
import OurProperties from './Components/OurProperties'
import About from './Components/About'
import Contact from './Components/Contact'
import Footer from './Components/Footer'
import Navbar from './Components/Navbar'
import GallerySection from './Components/Gallery'
import PropertyCatalogue from './Components/PropertyCatalogue'
import ExploreCities from './Components/ExploreCities'

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <Home />
            <OurProperties id="properties" />
            <Footer />
          </>
        } />
        <Route path="/properties" element={
          <>
            <PropertyCatalogue />
            <Footer />
          </>
        } />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/gallery" element={<GallerySection />} />
        <Route path="/catalogue" element={
          <>
            <PropertyCatalogue />
            <Footer />
          </>
        } />
        <Route path="/explore-cities" element={
          <>
            <ExploreCities />
            <Footer />
          </>
        } />
      </Routes>
    </Router>
  )
}

export default App
