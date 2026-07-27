import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import GeneralData from "./components/GeneralData"
import Skills from "./components/Skills"
import Experience from "./components/Experience"
import Gallery from "./components/Gallery"
import Projects from "./components/Projects"
import FutureIdeas from "./components/FutureIdeas"
import Contact from "./components/Contact"
import Footer from "./components/Footer"

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Experience />
        <Gallery />
        <FutureIdeas />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
