import { BrowserRouter, Routes, Route } from "react-router-dom"
import Navbar from "./components/Navbar"

import Home from "./pages/Home"
import About from "./pages/About"
import Services from "./pages/Services"
import Projects from "./pages/Projects"
import Work from "./pages/Work"
import Gallery from "./pages/Gallery"
import Careers from "./pages/Careers"
import Contact from "./pages/Contact"

import WhatsAppButton from "./components/WhatsAppButton"
import Footer from "./components/Footer"


function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/work" element={<Work />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {/* ✅ GLOBAL COMPONENT — OUTSIDE ROUTES */}
      <WhatsAppButton />

      <Footer />
      
    </BrowserRouter>
  )
}

export default App
