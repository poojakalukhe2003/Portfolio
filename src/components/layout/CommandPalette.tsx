import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { profile } from '../../data/profile'
import { hasLiveUrl, projects } from '../../data/projects'
import { useTheme } from '../../context/useTheme'
import { cn } from '../../lib/cn'

type CommandAction = {
  id: string
  group: 'Navigate' | 'Live Demos' | 'Quick Actions'
  label: string
  hint: string
  run: () => void
}

type CommandPaletteProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const reduce = useReducedMotion()
  const { theme, toggleTheme } = useTheme()
  const [query, setQuery] = useState('')
  const [copied, setCopied] = useState(false)

  const closePalette = () => {
    setQuery('')
    onOpenChange(false)
  }

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        if (open) {
          setQuery('')
          onOpenChange(false)
        } else {
          onOpenChange(true)
        }
      } else if (e.key === 'Escape' && open) {
        setQuery('')
        onOpenChange(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onOpenChange])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [open])

  const actions = useMemo<CommandAction[]>(() => {
    const jump = (id: string) => {
      onOpenChange(false)
      document.getElementById(id)?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    }

    const navActions: CommandAction[] = [
      { id: 'nav-hero', group: 'Navigate', label: 'Go to Overview', hint: '#hero', run: () => jump('hero') },
      { id: 'nav-about', group: 'Navigate', label: 'Go to About & Education', hint: '#about', run: () => jump('about') },
      { id: 'nav-skills', group: 'Navigate', label: 'Go to Technical Stack', hint: '#skills', run: () => jump('skills') },
      { id: 'nav-projects', group: 'Navigate', label: 'Go to Selected Work', hint: '#projects', run: () => jump('projects') },
      { id: 'nav-exp', group: 'Navigate', label: 'Go to Internships', hint: '#experience', run: () => jump('experience') },
      { id: 'nav-contact', group: 'Navigate', label: 'Go to Contact', hint: '#contact', run: () => jump('contact') },
    ]

    const liveActions: CommandAction[] = projects
      .filter((p) => hasLiveUrl(p.live))
      .map((p) => ({
        id: `live-${p.id}`,
        group: 'Live Demos' as const,
        label: `Open ${p.title}`,
        hint: 'Vercel ↗',
        run: () => {
          onOpenChange(false)
          window.open(p.live, '_blank', 'noopener,noreferrer')
        },
      }))

    const quickActions: CommandAction[] = [
      {
        id: 'copy-email',
        group: 'Quick Actions',
        label: copied ? 'Copied email address!' : `Copy email (${profile.email})`,
        hint: 'Clipboard',
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email)
            setCopied(true)
            window.setTimeout(() => setCopied(false), 1800)
          } catch {
            /* ignore */
          }
        },
      },
      {
        id: 'toggle-theme',
        group: 'Quick Actions',
        label: theme === 'dark' ? 'Switch to Paper Light theme' : 'Switch to Obsidian Dark theme',
        hint: 'Theme',
        run: () => {
          toggleTheme()
          onOpenChange(false)
        },
      },
      {
        id: 'open-resume',
        group: 'Quick Actions',
        label: 'Open Resume PDF',
        hint: 'PDF ↗',
        run: () => {
          onOpenChange(false)
          window.open(profile.resume, '_blank', 'noopener,noreferrer')
        },
      },
      {
        id: 'open-github',
        group: 'Quick Actions',
        label: 'Open GitHub Profile (16 repos)',
        hint: 'GitHub ↗',
        run: () => {
          onOpenChange(false)
          window.open(profile.github, '_blank', 'noopener,noreferrer')
        },
      },
      {
        id: 'open-linkedin',
        group: 'Quick Actions',
        label: 'Open LinkedIn Profile',
        hint: 'LinkedIn ↗',
        run: () => {
          onOpenChange(false)
          window.open(profile.linkedin, '_blank', 'noopener,noreferrer')
        },
      },
    ]

    return [...navActions, ...liveActions, ...quickActions]
  }, [copied, onOpenChange, reduce, theme, toggleTheme])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return actions
    return actions.filter(
      (item) => item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q) || item.hint.toLowerCase().includes(q),
    )
  }, [actions, query])

  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-[12vh]">
          <motion.button
            type="button"
            aria-label="Close command palette"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePalette}
            className="fixed inset-0 bg-zinc-950/50 backdrop-blur-sm dark:bg-black/75"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command Palette"
            initial={{ opacity: 0, scale: reduce ? 1 : 0.96, y: reduce ? 0 : -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: reduce ? 1 : 0.96, y: reduce ? 0 : -10 }}
            transition={{ duration: reduce ? 0.1 : 0.2 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-[#e4e2da] bg-[#f7f6f2] shadow-2xl dark:border-white/15 dark:bg-[#13151b]"
          >
            <div className="flex items-center gap-3 border-b border-[#e4e2da] px-4 py-3.5 dark:border-white/10">
              <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-lime-300">⌘K</span>
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, live Vercel demo, or action…"
                className="w-full bg-transparent text-sm text-zinc-900 outline-none placeholder:text-zinc-500 dark:text-white dark:placeholder:text-zinc-500"
              />
              <button
                type="button"
                onClick={closePalette}
                className="rounded-lg border border-[#e4e2da] px-2 py-0.5 font-mono text-[11px] text-zinc-600 hover:bg-white dark:border-white/10 dark:text-zinc-400 dark:hover:bg-white/10"
              >
                ESC
              </button>
            </div>

            <div className="max-h-[55vh] overflow-y-auto p-2.5">
              {filtered.length === 0 ? (
                <p className="py-8 text-center font-mono text-xs text-zinc-500">No matching commands.</p>
              ) : (
                <ul className="space-y-1">
                  {filtered.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={item.run}
                        className={cn(
                          'flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-left text-sm transition-colors',
                          'text-zinc-800 hover:bg-emerald-500/10 hover:text-emerald-900 dark:text-zinc-200 dark:hover:bg-lime-400/10 dark:hover:text-lime-200',
                        )}
                      >
                        <span className="font-medium">{item.label}</span>
                        <span className="rounded-md border border-[#e4e2da] bg-white/70 px-2 py-0.5 font-mono text-[11px] text-zinc-500 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-400">
                          {item.hint}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  )
}
