import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { Work } from './components/Work'
import { RightNow } from './components/RightNow'
import { Contact, Credits, Footer, MoreProjects, Research } from './components/Sections'
import { FilmStrip } from './components/FilmStrip'
import { MusicProvider } from './music/MusicProvider'
import { Dock } from './music/Dock'
import { PointCloud } from './components/PointCloud'

export default function App() {
  return (
    <MusicProvider>
      <PointCloud />
      <a className="skip" href="#work">
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <FilmStrip />
        <Work />
        <Research />
        <RightNow />
        <MoreProjects />
        <Credits />
        <Contact />
      </main>
      <Footer />
      <Dock />
    </MusicProvider>
  )
}
