import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { profile } from '../../data/profile'
import { cn } from '../../lib/cn'
import { ThemeToggle } from './ThemeToggle'

const NAV_LINKS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const

type NavbarProps = {
  activeId: string
}

export function Navbar({ activeId }: NavbarProps) {
  const reduce = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id)
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    setMenuOpen(false)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [menuOpen])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b backdrop-blur-2xl backdrop-saturate-150 transition-colors duration-300',
        'border-zinc-200/80 bg-white/80 shadow-[0_8px_32px_rgb(0_0_0/0.06)] dark:border-white/[0.06] dark:bg-zinc-950/75 dark:shadow-[0_8px_32px_rgb(0_0_0/0.35)]',
        'dark:[box-shadow:0_8px_32px_rgb(0_0_0/0.35),inset_0_1px_0_0_rgb(255_255_255/0.05)]',
      )}
    >
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent opacity-80 dark:via-violet-500/35"
        aria-hidden
      />
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:gap-4 md:px-8"
        aria-label="Primary"
      >
        <button
          type="button"
          onClick={() => scrollTo('hero')}
          className="group flex min-h-[44px] min-w-[44px] items-center gap-2.5 rounded-xl text-left sm:min-h-0 sm:min-w-0"
        >
          <span
            className={cn(
              'flex h-10 w-10 items-center justify-center rounded-xl border text-sm font-bold transition duration-300',
              'border-zinc-200 bg-white text-violet-700 shadow-md group-hover:border-violet-300 group-active:scale-[0.97]',
              'dark:border-white/10 dark:bg-white/[0.06] dark:text-white dark:shadow-[0_0_28px_rgb(139_92_246/0.4)] dark:group-hover:border-violet-400/45',
            )}
          >
            PK
          </span>
          <span className="hidden flex-col sm:flex">
            <span className="text-sm font-semibold tracking-tight text-zinc-900 dark:text-white">
              {profile.name}
            </span>
            <span className="text-xs text-zinc-500 dark:text-zinc-500">Frontend Developer</span>
          </span>
        </button>

        <ul className="hidden items-center gap-0.5 md:flex">
          {NAV_LINKS.map((link) => {
            const active = activeId === link.id
            return (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  className={cn(
                    'relative rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors duration-200',
                    active
                      ? 'text-zinc-900 dark:text-white'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100',
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="nav-pill"
                      className={cn(
                        'absolute inset-0 rounded-xl border shadow-md',
                        'border-violet-200/80 bg-violet-50/90 dark:border-violet-400/35 dark:bg-white/[0.09] dark:shadow-[0_0_32px_rgb(139_92_246/0.28)]',
                        'dark:[box-shadow:0_0_32px_rgb(139_92_246/0.28),inset_0_1px_0_0_rgb(255_255_255/0.08)]',
                      )}
                      transition={
                        reduce ? { duration: 0.2 } : { type: 'spring', stiffness: 380, damping: 32 }
                      }
                    />
                  ) : null}
                  <span className="relative z-10">{link.label}</span>
                </button>
              </li>
            )
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => scrollTo('projects')}
            className={cn(
              'hidden min-h-[40px] rounded-xl border px-3.5 py-2 text-sm font-medium transition duration-300 sm:inline-flex sm:items-center sm:justify-center',
              'border-zinc-200/90 bg-white/90 text-zinc-800 shadow-sm hover:border-violet-300 hover:bg-white',
              'dark:border-white/[0.1] dark:bg-white/[0.05] dark:text-white dark:hover:border-violet-400/35 dark:hover:bg-white/[0.1] dark:hover:shadow-[0_0_24px_rgb(139_92_246/0.15)]',
            )}
          >
            View work
          </button>
          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className="hidden min-h-[40px] items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 via-violet-500 to-fuchsia-600 px-3.5 py-2 text-sm font-semibold text-white shadow-lg transition duration-300 hover:brightness-[1.06] active:scale-[0.98] sm:flex dark:shadow-[0_8px_32px_rgb(139_92_246/0.45)] dark:[box-shadow:0_8px_32px_rgb(139_92_246/0.45),inset_0_1px_0_0_rgb(255_255_255/0.15)]"
          >
            Let&apos;s talk
          </button>

          <button
            type="button"
            className={cn(
              'flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl border md:hidden',
              'border-zinc-200 bg-white/90 text-zinc-800 dark:border-white/10 dark:bg-white/[0.06] dark:text-white',
            )}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <motion.span
              className="block h-0.5 w-5 rounded-full bg-current"
              animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="block h-0.5 w-5 rounded-full bg-current"
              animate={menuOpen ? { opacity: 0, x: -8 } : { opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className="block h-0.5 w-5 rounded-full bg-current"
              animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.2 }}
            />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {menuOpen ? (
          <>
            <motion.button
              type="button"
              aria-label="Close menu overlay"
              className="fixed inset-0 z-[60] bg-zinc-950/40 backdrop-blur-sm dark:bg-black/60 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
            />
            <motion.div
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation"
              className={cn(
                'fixed right-0 top-0 z-[70] flex h-full w-[min(100%,20rem)] flex-col border-l shadow-2xl md:hidden',
                'border-zinc-200/90 bg-white/95 dark:border-white/10 dark:bg-zinc-950/95',
              )}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={reduce ? { duration: 0.2 } : { type: 'spring', stiffness: 380, damping: 40 }}
            >
              <div className="flex items-center justify-between border-b border-zinc-200/80 p-4 dark:border-white/10">
                <span className="text-sm font-semibold text-zinc-900 dark:text-white">Menu</span>
                <ThemeToggle />
              </div>
              <nav className="flex flex-1 flex-col gap-1 p-3" aria-label="Mobile primary">
                {NAV_LINKS.map((link) => {
                  const active = activeId === link.id
                  return (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => scrollTo(link.id)}
                      className={cn(
                        'rounded-xl px-4 py-3.5 text-left text-base font-medium transition',
                        active
                          ? 'bg-violet-100 text-violet-900 dark:bg-white/10 dark:text-white'
                          : 'text-zinc-700 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-white/5',
                      )}
                    >
                      {link.label}
                    </button>
                  )
                })}
              </nav>
              <div className="border-t border-zinc-200/80 p-4 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => scrollTo('contact')}
                  className="w-full rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 py-3.5 text-sm font-semibold text-white shadow-lg"
                >
                  Let&apos;s talk
                </button>
              </div>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  )
}
