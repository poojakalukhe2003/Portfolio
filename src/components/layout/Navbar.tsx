import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { profile } from '../../data/profile'
import { cn } from '../../lib/cn'
import { ThemeToggle } from './ThemeToggle'

const NAV_LINKS = [
  { id: 'hero', label: 'Overview', num: '00' },
  { id: 'about', label: 'About', num: '01' },
  { id: 'skills', label: 'Stack', num: '02' },
  { id: 'projects', label: 'Work', num: '03' },
  { id: 'experience', label: 'Internships', num: '04' },
  { id: 'contact', label: 'Contact', num: '05' },
] as const

type NavbarProps = {
  activeId: string
  onOpenCommand: () => void
}

export function Navbar({ activeId, onOpenCommand }: NavbarProps) {
  const reduce = useReducedMotion()
  const [menuOpen, setMenuOpen] = useState(false)

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id)
    el?.scrollIntoView({ behavior: 'auto', block: 'start' })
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
        'border-[#e4e2da] bg-[#f7f6f2]/85 dark:border-white/[0.08] dark:bg-[#0b0c10]/80',
      )}
    >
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
              'flex h-10 w-10 items-center justify-center rounded-xl border font-mono text-sm font-bold transition duration-300',
              'border-[#e4e2da] bg-white text-emerald-700 shadow-xs group-hover:border-emerald-500/50 group-active:scale-[0.97]',
              'dark:border-white/12 dark:bg-[#13151b] dark:text-lime-300 dark:group-hover:border-lime-400/50',
            )}
          >
            PK
          </span>
          <span className="hidden flex-col sm:flex">
            <span className="text-sm font-bold tracking-tight text-zinc-900 dark:text-[#f4f4ef]">
              {profile.name}
            </span>
            <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">Frontend Engineer</span>
          </span>
        </button>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = activeId === link.id
            return (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  aria-current={active ? 'location' : undefined}
                  className={cn(
                    'relative rounded-xl px-3 py-2 text-sm font-medium transition-colors duration-200',
                    active
                      ? 'text-zinc-900 dark:text-[#f4f4ef]'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100',
                  )}
                >
                  {active ? (
                    <motion.span
                      layoutId="nav-pill"
                      className={cn(
                        'absolute inset-0 rounded-xl border',
                        'border-emerald-500/40 bg-emerald-500/10 dark:border-lime-400/35 dark:bg-lime-400/10',
                      )}
                      transition={
                        reduce ? { duration: 0.2 } : { type: 'spring', stiffness: 380, damping: 32 }
                      }
                    />
                  ) : null}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <span className="font-mono text-[10px] text-emerald-700/80 dark:text-lime-300/80">
                      {link.num}
                    </span>
                    {link.label}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommand}
            className={cn(
              'hidden min-h-[38px] items-center gap-2 rounded-xl border px-3 py-1.5 font-mono text-xs transition sm:inline-flex',
              'border-[#e4e2da] bg-white/80 text-zinc-600 hover:border-emerald-500/45 hover:text-zinc-900',
              'dark:border-white/10 dark:bg-[#13151b] dark:text-zinc-400 dark:hover:border-lime-400/40 dark:hover:text-zinc-100',
            )}
            aria-label="Open quick command palette"
          >
            <span>Menu</span>
            <kbd className="rounded border border-[#e4e2da] bg-[#f7f6f2] px-1.5 py-0.5 text-[10px] dark:border-white/10 dark:bg-white/5">
              ⌘K
            </kbd>
          </button>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => scrollTo('contact')}
            className="hidden min-h-[38px] items-center justify-center rounded-xl bg-zinc-900 px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 active:scale-[0.98] sm:flex dark:bg-lime-300 dark:text-zinc-950 dark:hover:bg-lime-200"
          >
            Hire / Contact
          </button>

          <button
            type="button"
            className={cn(
              'flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-xl border lg:hidden',
              'border-[#e4e2da] bg-white/90 text-zinc-800 dark:border-white/10 dark:bg-[#13151b] dark:text-white',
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

      {typeof document !== 'undefined'
        ? createPortal(
            <AnimatePresence>
              {menuOpen ? (
                <>
                  <motion.button
                    type="button"
                    aria-label="Close menu overlay"
                    className="fixed inset-0 z-[90] bg-zinc-950/60 backdrop-blur-sm dark:bg-black/75 lg:hidden"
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
                      'fixed right-0 top-0 z-[95] flex h-[100dvh] w-[min(86vw,20rem)] flex-col overflow-y-auto border-l shadow-2xl lg:hidden',
                      'border-[#e4e2da] bg-[#f7f6f2] dark:border-white/10 dark:bg-[#0b0c10]',
                    )}
                    initial={{ x: '100%' }}
                    animate={{ x: 0 }}
                    exit={{ x: '100%' }}
                    transition={reduce ? { duration: 0.2 } : { type: 'spring', stiffness: 380, damping: 40 }}
                  >
                    <div className="flex items-center justify-between border-b border-[#e4e2da] px-4 py-3.5 dark:border-white/10">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-700 dark:text-zinc-300">
                        Navigation
                      </span>
                      <div className="flex items-center gap-2">
                        <ThemeToggle />
                        <button
                          type="button"
                          onClick={() => setMenuOpen(false)}
                          aria-label="Close navigation menu"
                          className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e4e2da] bg-white text-zinc-700 transition hover:bg-zinc-100 dark:border-white/10 dark:bg-[#13151b] dark:text-zinc-200 dark:hover:bg-white/10"
                        >
                          ✕
                        </button>
                      </div>
                    </div>
                    <nav className="flex flex-1 flex-col gap-1 p-3" aria-label="Mobile primary">
                      {NAV_LINKS.map((link) => {
                        const active = activeId === link.id
                        return (
                          <button
                            key={link.id}
                            type="button"
                            onClick={() => scrollTo(link.id)}
                            aria-current={active ? 'location' : undefined}
                            className={cn(
                              'flex items-center gap-3 rounded-xl px-4 py-3.5 text-left text-base font-medium transition',
                              active
                                ? 'bg-emerald-500/15 text-emerald-900 dark:bg-lime-400/15 dark:text-lime-200'
                                : 'text-zinc-700 hover:bg-black/5 dark:text-zinc-300 dark:hover:bg-white/5',
                            )}
                          >
                            <span className="font-mono text-xs text-emerald-700 dark:text-lime-300">
                              {link.num}
                            </span>
                            {link.label}
                          </button>
                        )
                      })}
                    </nav>
                    <div className="space-y-2.5 border-t border-[#e4e2da] p-4 dark:border-white/10">
                      <button
                        type="button"
                        onClick={() => {
                          setMenuOpen(false)
                          onOpenCommand()
                        }}
                        className="w-full rounded-xl border border-[#e4e2da] bg-white py-3 font-mono text-xs font-semibold text-zinc-800 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
                      >
                        Open Quick Palette (⌘K)
                      </button>
                      <button
                        type="button"
                        onClick={() => scrollTo('contact')}
                        className="w-full rounded-xl bg-zinc-900 py-3.5 text-sm font-semibold text-white shadow-lg dark:bg-lime-300 dark:text-zinc-950"
                      >
                        Hire / Contact
                      </button>
                    </div>
                  </motion.div>
                </>
              ) : null}
            </AnimatePresence>,
            document.body,
          )
        : null}
    </header>
  )
}
