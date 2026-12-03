import BackgroundDesign from './components/BackgroundDesign'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Solutions from './pages/Solutions'
import Portfolio from './pages/Portfolio'
import Technologies from './pages/Technologies'
import OurProcess from './pages/OurProcess'
import OurTeam from './pages/OurTeam'
import Contact from './pages/Contact'

/* Single-page site: every section is rendered once, in order, with an id the navbar scrolls to. */
export default function App() {
  return (
    <>
      <BackgroundDesign />
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">
          <Home />
          <About />
          <Services />
          <Solutions />
          <Portfolio />
          <Technologies />
          <OurProcess />
          <OurTeam />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}
