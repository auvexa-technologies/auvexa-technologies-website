import BackgroundDesign from "./components/BackgroundDesign";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Solutions from "./pages/Solutions";
import Portfolio from "./pages/Portfolio";
import Technologies from "./pages/Technologies";
import OurProcess from "./pages/OurProcess";
import Contact from "./pages/Contact";

/* Single-page site: every section is rendered once, in order, with an id the navbar scrolls to. */
export default function App() {
  return (
    <>
      <BackgroundDesign />
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1 pt-[88px] lg:pt-20">
          <Home />
          <About />
          <Services />
          <Solutions />
          <Portfolio />
          <Technologies />
          <OurProcess />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
