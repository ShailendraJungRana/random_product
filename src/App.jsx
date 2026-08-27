import { useState } from 'react'
import Header from './components/Header'
import MobileNav from './components/MobileNav'
import BulbRow from './components/BulbRow'
import Hero from './components/Hero'
import FilmStrip from './components/FilmStrip'
import NowScreening from './components/NowScreening'
import Wardrobe from './components/Wardrobe'
import PropRoom from './components/PropRoom'
import BehindSeams from './components/BehindSeams'
import Newsletter from './components/Newsletter'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'

export default function App() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  return (
    <div className="relative">
      <div className="grain-overlay fixed inset-0 pointer-events-none z-[999] opacity-[0.05] mix-blend-overlay animate-grain" />
      <div className="vignette-overlay fixed inset-0 pointer-events-none z-[998]" />

      <Header onBurgerClick={() => setMobileNavOpen(true)} />
      <MobileNav isOpen={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />

      <BulbRow />
      <Hero />
      <BulbRow />
      <FilmStrip />

      <NowScreening />
      <Wardrobe />
      <PropRoom />
      <BehindSeams />
      <Newsletter />
      <Footer />

      <CartDrawer />
    </div>
  )
}
