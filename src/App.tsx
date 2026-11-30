import { useState } from 'react'
import { BackgroundGlow } from './components/layout/BackgroundGlow'
import { CommandPalette } from './components/layout/CommandPalette'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { Hero } from './components/hero/Hero'
import { About } from './components/sections/About'
import { Skills } from './components/sections/Skills'
import { Projects } from './components/sections/Projects'
import { Experience } from './components/sections/Experience'
import { Contact } from './components/sections/Contact'
import { useActiveSection } from './hooks/useActiveSection'

const SECTION_IDS = ['hero', 'about', 'skills', 'projects', 'experience', 'contact'] as const

function App() {
  const activeId = useActiveSection(SECTION_IDS)
  const [commandOpen, setCommandOpen] = useState(false)

  return (
    <div className="relative min-h-svh overflow-x-clip bg-[#f7f6f2] text-zinc-900 antialiased transition-colors duration-300 dark:bg-[#0b0c10] dark:text-[#f4f4ef]">
      <ScrollProgress />
      <BackgroundGlow />
      <Navbar activeId={activeId} onOpenCommand={() => setCommandOpen(true)} />
      <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer onOpenCommand={() => setCommandOpen(true)} />
    </div>
  )
}

export default App
