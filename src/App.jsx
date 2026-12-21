import { MotionConfig } from 'framer-motion'
import PromoBanner from './components/PromoBanner.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Specialities from './components/Specialities.jsx'
import About from './components/About.jsx'
import MenuCard from './components/MenuCard.jsx'
import Gallery from './components/Gallery.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import FloatingButtons from './components/FloatingButtons.jsx'
import usePrices from './hooks/usePrices.js'

export default function App() {
  const prices = usePrices()
  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <main>
        <Hero />
        <Specialities prices={prices} />
        <MenuCard prices={prices} />
        <PromoBanner />
        <Gallery />
        <About />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </MotionConfig>
  )
}
