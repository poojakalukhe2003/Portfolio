import { BackgroundGlow } from './components/layout/BackgroundGlow'
import { Navbar } from './components/layout/Navbar'
import { Hero } from './components/hero/Hero'
import { About } from './components/sections/About'
import { Skills } from './components/sections/Skills'
import { Projects } from './components/sections/Projects'
import { Experience } from './components/Experience'
import { Contact } from './components/sections/Contact'
import { useActiveSection } from './hooks/useActiveSection'

const SECTION_IDS = ['hero', 'about', 'skills', 'projects', 'experience', 'contact'] as const

function App() {
  const activeId = useActiveSection(SECTION_IDS)

  return (
    <div className="relative min-h-svh overflow-x-hidden bg-zinc-50 text-zinc-900 antialiased transition-colors duration-300 dark:bg-zinc-950 dark:text-zinc-100">
      <BackgroundGlow />
      <Navbar activeId={activeId} />
      <main className="relative">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <footer className="border-t border-zinc-200/80 bg-gradient-to-t from-zinc-100/50 to-transparent py-12 text-center dark:border-white/[0.06] dark:from-black/40 dark:to-transparent sm:py-14">
        <p className="mx-auto max-w-md text-pretty text-[13px] leading-relaxed text-zinc-600 dark:text-zinc-600">
          © {new Date().getFullYear()} Pooja Kalukhe. Crafted with React, Tailwind & Framer Motion.
        </p>
      </footer>
    </div>
  )
}

export default App
