import { useState } from 'react'
import Nav from './components/Nav/Nav'
import Hero from './components/Hero/Hero'
import Metrics from './components/Metrics/Metrics'
import FeaturedProjects from './components/Projects/FeaturedProjects'
import AdditionalProjects from './components/Projects/AdditionalProjects'
import Research from './components/Research/Research'
import Experience from './components/Experience/Experience'
import TechStack from './components/TechStack/TechStack'
import About from './components/About/About'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import ProjectDeepDive from './components/ProjectDeepDive/ProjectDeepDive'

import { flagshipProjects, additionalProjects } from './data/content'
import type { Project } from './types'

export default function App() {
  const [activeProjectForDeepDive, setActiveProjectForDeepDive] = useState<Project | null>(null)

  return (
    <>
      <Nav />
      <main id="main-content">
        <Hero />
        <Metrics />
        <FeaturedProjects
          projects={flagshipProjects}
          onSelectProject={(p) => setActiveProjectForDeepDive(p)}
        />
        <AdditionalProjects projects={additionalProjects} />
        <Research />
        <Experience />
        <TechStack />
        <About />
        <Contact />
      </main>
      <Footer />

      {/* Interactive Project Deep Dive Overlay */}
      <ProjectDeepDive
        project={activeProjectForDeepDive}
        onClose={() => setActiveProjectForDeepDive(null)}
      />
    </>
  )
}
