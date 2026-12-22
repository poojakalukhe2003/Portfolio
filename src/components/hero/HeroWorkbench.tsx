import { useState, type MouseEvent } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { developerMetrics, education, profile } from '../../data/profile'
import { experience } from '../../data/experience'
import { hasLiveUrl, projects } from '../../data/projects'
import { useSpotlight } from '../../hooks/useSpotlight'
import { cn } from '../../lib/cn'

type WorkbenchTab = 'developer' | 'deployments' | 'experience'

const TABS: { id: WorkbenchTab; label: string; badge: string }[] = [
  { id: 'developer', label: 'developer.ts', badge: 'TS' },
  { id: 'deployments', label: 'deployments.json', badge: 'LIVE' },
  { id: 'experience', label: 'experience.log', badge: 'LOG' },
]

export function HeroWorkbench() {
  const reduce = useReducedMotion()
  const [activeTab, setActiveTab] = useState<WorkbenchTab>('developer')
  const [copied, setCopied] = useState(false)
  const { active, background, handleMouseMove } = useSpotlight(true)

  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 24 })
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 24 })

  function onPointerMove(e: MouseEvent<HTMLDivElement>) {
    handleMouseMove(e)
    if (reduce) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    rawRotateX.set(-py * 6)
    rawRotateY.set(px * 6)
  }

  function onPointerLeave() {
    rawRotateX.set(0)
    rawRotateY.set(0)
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard unavailable */
    }
  }

  const liveProjects = projects.filter((p) => hasLiveUrl(p.live))

  return (
    <div className="w-full min-w-0 max-w-full" style={{ perspective: 1100 }}>
      <motion.div
        onMouseMove={onPointerMove}
        onMouseLeave={onPointerLeave}
        style={reduce ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={cn(
          'group/wb relative w-full min-w-0 overflow-hidden rounded-3xl border shadow-2xl backdrop-blur-2xl transition-colors duration-300',
          'border-[#e4e2da] bg-white/90 shadow-zinc-900/10',
          'dark:border-white/[0.1] dark:bg-[#13151b]/90 dark:shadow-[0_24px_80px_rgb(0_0_0/0.6)]',
        )}
      >
        {active ? (
          <motion.div
            className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover/wb:opacity-100"
            style={{ background }}
            aria-hidden
          />
        ) : null}

        {/* Window Chrome */}
        <div className="relative z-20 flex items-center justify-between border-b border-[#e4e2da] bg-[#f1efe8]/80 px-4 py-3 dark:border-white/[0.08] dark:bg-white/[0.03]">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/90" aria-hidden />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/90" aria-hidden />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" aria-hidden />
            <span className="ml-2 font-mono text-[11px] font-medium text-zinc-600 dark:text-zinc-400">
              pooja.studio
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:border-lime-400/30 dark:bg-lime-400/10 dark:text-lime-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-lime-300" aria-hidden />
            open_to_work
          </span>
        </div>

        {/* Interactive File Tabs */}
        <div
          role="tablist"
          aria-label="Developer studio views"
          className="relative z-20 flex items-center gap-1 overflow-x-auto border-b border-[#e4e2da] bg-[#f7f6f2]/80 px-3 py-2 nav-chips-scroll dark:border-white/[0.06] dark:bg-[#0e1015]/80"
        >
          {TABS.map((tab) => {
            const isSelected = activeTab === tab.id
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  'relative flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-xs font-medium transition-colors',
                  isSelected
                    ? 'text-zinc-900 dark:text-[#f4f4ef]'
                    : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200',
                )}
              >
                {isSelected ? (
                  <motion.span
                    layoutId="workbench-tab"
                    transition={reduce ? { duration: 0.15 } : { type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl border border-emerald-500/40 bg-white shadow-2xs dark:border-lime-400/35 dark:bg-white/[0.08]"
                  />
                ) : null}
                <span className="relative z-10 rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700 dark:bg-lime-400/15 dark:text-lime-300">
                  {tab.badge}
                </span>
                <span className="relative z-10">{tab.label}</span>
              </button>
            )
          })}
        </div>

        {/* Tab Panel Body */}
        <div className="relative z-20 min-h-[280px] p-4 sm:min-h-[325px] sm:p-6">
          <AnimatePresence mode="wait">
            {activeTab === 'developer' ? (
              <motion.div
                key="developer"
                initial={{ opacity: 0, y: reduce ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : -6 }}
                transition={{ duration: reduce ? 0.1 : 0.22 }}
                className="min-w-0 space-y-4 font-mono text-[11.5px] leading-relaxed sm:text-[13px]"
              >
                <div className="min-w-0 space-y-1.5 break-words text-zinc-700 dark:text-zinc-300">
                  <p>
                    <span className="text-emerald-700 dark:text-lime-300">export const</span>{' '}
                    <span className="text-zinc-900 dark:text-white">engineer</span> = {'{'}
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-500">name:</span>{' '}
                    <span className="text-emerald-700 dark:text-emerald-300">&apos;{profile.fullName}&apos;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-500">education:</span>{' '}
                    <span className="text-emerald-700 dark:text-emerald-300">
                      &apos;B.E. AI &amp; DS ({education[0].score})&apos;
                    </span>
                    ,
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-500">location:</span>{' '}
                    <span className="text-emerald-700 dark:text-emerald-300">&apos;{profile.location}&apos;</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-500">coreStack:</span> [
                    <span className="text-amber-700 dark:text-amber-300">&apos;React&apos;</span>,{' '}
                    <span className="text-amber-700 dark:text-amber-300">&apos;Next.js&apos;</span>,{' '}
                    <span className="text-amber-700 dark:text-amber-300">&apos;TypeScript&apos;</span>],
                  </p>
                  <p>{'}'}</p>
                </div>

                <div className="grid grid-cols-2 gap-2.5 pt-2 font-sans">
                  {developerMetrics.slice(0, 2).map((metric) => (
                    <div
                      key={metric.label}
                      className="min-w-0 rounded-2xl border border-[#e4e2da] bg-[#f7f6f2] p-3 dark:border-white/[0.08] dark:bg-white/[0.04]"
                    >
                      <p className="truncate font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                        {metric.label}
                      </p>
                      <p className="mt-1 text-sm font-bold text-zinc-900 dark:text-white sm:text-base">{metric.value}</p>
                      <p className="text-[11px] leading-snug text-zinc-600 dark:text-zinc-400">{metric.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1 font-sans">
                  <button
                    type="button"
                    onClick={copyEmail}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold transition',
                      copied
                        ? 'border-emerald-500/50 bg-emerald-50 text-emerald-700 dark:border-lime-400/40 dark:bg-lime-400/15 dark:text-lime-300'
                        : 'border-[#e4e2da] bg-white text-zinc-700 hover:border-emerald-500/50 hover:text-zinc-900 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200 dark:hover:border-lime-400/40',
                    )}
                  >
                    {copied ? 'Email copied!' : 'Copy email'}
                  </button>
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-1 rounded-xl bg-emerald-600/10 px-3 py-1.5 text-xs font-semibold text-emerald-800 transition hover:bg-emerald-600/20 dark:bg-lime-400/15 dark:text-lime-300 dark:hover:bg-lime-400/25"
                  >
                    Explore work →
                  </a>
                </div>
              </motion.div>
            ) : null}

            {activeTab === 'deployments' ? (
              <motion.div
                key="deployments"
                initial={{ opacity: 0, y: reduce ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : -6 }}
                transition={{ duration: reduce ? 0.1 : 0.22 }}
                className="space-y-2.5"
              >
                <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  // live vercel deployments from github.com/poojakalukhe2003
                </p>
                {liveProjects.map((proj) => (
                  <a
                    key={proj.id}
                    href={proj.live}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-[#e4e2da] bg-[#f7f6f2] p-3.5 transition hover:border-emerald-500/50 dark:border-white/[0.08] dark:bg-white/[0.04] dark:hover:border-lime-400/40"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-zinc-900 group-hover:text-emerald-700 dark:text-white dark:group-hover:text-lime-300">
                        {proj.title}
                      </p>
                      <p className="truncate font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                        {proj.live.replace('https://', '')}
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-700 dark:bg-lime-400/15 dark:text-lime-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-lime-300" />
                      Live ↗
                    </span>
                  </a>
                ))}
              </motion.div>
            ) : null}

            {activeTab === 'experience' ? (
              <motion.div
                key="experience"
                initial={{ opacity: 0, y: reduce ? 0 : 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : -6 }}
                transition={{ duration: reduce ? 0.1 : 0.22 }}
                className="space-y-3"
              >
                {experience.map((item) => (
                  <div
                    key={item.company}
                    className="rounded-2xl border border-[#e4e2da] bg-[#f7f6f2] p-3.5 dark:border-white/[0.08] dark:bg-white/[0.04]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-bold text-zinc-900 dark:text-white">{item.company}</p>
                      <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-medium text-emerald-700 dark:bg-lime-400/10 dark:text-lime-300">
                        {item.duration}
                      </span>
                    </div>
                    <p className="mt-0.5 text-xs font-medium text-zinc-600 dark:text-zinc-300">{item.role}</p>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{item.points[0]}</p>
                  </div>
                ))}
                <a
                  href="#experience"
                  className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-emerald-700 hover:underline dark:text-lime-300"
                >
                  Inspect full timeline →
                </a>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        {/* Bottom Status Bar */}
        <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 border-t border-[#e4e2da] bg-[#f1efe8]/70 px-4 py-2.5 font-mono text-[11px] text-zinc-600 dark:border-white/[0.06] dark:bg-white/[0.02] dark:text-zinc-400">
          <div className="flex items-center gap-3">
            <span>16 public repos</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">Press ⌘K to jump</span>
          </div>
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-emerald-700 hover:underline dark:text-lime-300"
          >
            resume.pdf ↗
          </a>
        </div>
      </motion.div>
    </div>
  )
}
