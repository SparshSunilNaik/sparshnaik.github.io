import Nav from './components/Nav/Nav'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import TechStrip from './components/TechStrip/TechStrip'
import Projects from './components/Projects/Projects'
import Skills from './components/Skills/Skills'
import Experience from './components/Experience/Experience'
import Focus from './components/Focus/Focus'
import Journey from './components/Journey/Journey'
import Contact from './components/Contact/Contact'

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <div className="divider" />
        <About />
        <TechStrip />
        <div className="divider" />
        <Projects />
        <div className="divider" />
        <Skills />
        <div className="divider" />
        <Experience />
        <div className="divider" />
        <Focus />
        <div className="divider" />
        <Journey />
        <div className="divider" />
        <Contact />
      </main>
    </>
  )
}
