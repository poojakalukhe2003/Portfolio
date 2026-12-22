import { useEffect, useState, type MouseEvent } from 'react'
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { hasLiveUrl, type Project, type ProjectCategory } from '../../data/projects'
import { useGitHubProjects } from '../../hooks/useGitHubProjects'
import { useSpotlight } from '../../hooks/useSpotlight'
import { staggerDelay, viewTransition } from '../../lib/motion'
import { cn } from '../../lib/cn'
import { Section, SectionHeading } from '../layout/Section'

type FilterOption = 'all' | ProjectCategory

const FILTERS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'fullstack', label: 'Full-Stack & Real-Time' },
  { id: 'frontend', label: 'Frontend & UI' },
]

function getAutoScreenshotUrl(liveUrl: string): string {
  return `https://api.microlink.io/?url=${encodeURIComponent(liveUrl)}&screenshot=true&meta=false&embed=screenshot.url&viewport.width=1280&viewport.height=800`
}

function ProjectVisual({
  project,
  index,
  featuredSpan,
}: {
  project: Project
  index: number
  featuredSpan: boolean
}) {
  const [imgError, setImgError] = useState(false)
  const num = String(index + 1).padStart(2, '0')
  const imageSrc = project.image || (hasLiveUrl(project.live) ? getAutoScreenshotUrl(project.live) : '')

  if (imageSrc && !imgError) {
    return (
      <div
        className={cn(
          'relative overflow-hidden bg-gradient-to-br from-emerald-500/10 via-[#f7f6f2] to-amber-400/10 dark:from-emerald-500/12 dark:via-[#0e1015] dark:to-lime-400/8',
          featuredSpan ? 'min-h-[220px] md:min-h-[300px]' : 'aspect-[16/10] sm:aspect-[16/9]',
        )}
      >
        <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-white/90 via-white/10 to-transparent opacity-90 transition-opacity duration-500 group-hover/card:opacity-65 dark:from-[#13151b] dark:via-[#13151b]/20" />
        <span className="absolute left-3.5 top-3.5 z-20 rounded-lg border border-black/10 bg-white/90 px-2 py-0.5 font-mono text-[11px] font-bold text-zinc-900 backdrop-blur-md dark:border-white/15 dark:bg-[#0b0c10]/85 dark:text-lime-300">
          {num}
        </span>
        <img
          src={imageSrc}
          alt={project.title}
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover transition-[transform,filter] duration-700 ease-out will-change-transform group-hover/card:scale-[1.06] motion-reduce:transition-none"
        />
      </div>
    )
  }

  return (
    <div
      className={cn(
        'relative flex flex-col justify-between overflow-hidden border-b border-[#e4e2da] bg-gradient-to-br from-emerald-500/10 via-[#f7f6f2] to-amber-400/10 p-6 dark:border-white/[0.08] dark:from-emerald-500/12 dark:via-[#0e1015] dark:to-lime-400/8',
        featuredSpan ? 'min-h-[220px] md:min-h-[300px] md:border-b-0 md:border-r' : 'aspect-[16/10] sm:aspect-[16/9]',
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(rgb(16 185 129 / 0.2) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
        aria-hidden
      />
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="rounded-lg border border-emerald-500/35 bg-white/85 px-2.5 py-1 font-mono text-[11px] font-bold text-emerald-800 dark:border-lime-400/30 dark:bg-[#13151b]/90 dark:text-lime-300">
          {num} / {project.category === 'fullstack' ? 'FULL-STACK' : 'FRONTEND'}
        </span>
      </div>
      <div className="relative z-10 space-y-1.5 rounded-2xl border border-[#e4e2da] bg-white/85 p-3.5 font-mono text-xs text-zinc-700 backdrop-blur-md dark:border-white/10 dark:bg-[#13151b]/85 dark:text-zinc-300">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] text-emerald-700 dark:text-lime-300">// architecture summary</p>
          <span className="text-[10px] text-zinc-500 dark:text-zinc-400">{project.stack.length} stack tags</span>
        </div>
        <p className="truncate font-semibold text-zinc-900 dark:text-white">{project.highlights[0]}</p>
      </div>
    </div>
  )
}

function ProjectCard({
  project,
  index,
  featuredSpan,
  onSelect,
}: {
  project: Project
  index: number
  featuredSpan: boolean
  onSelect: (project: Project) => void
}) {
  const reduce = useReducedMotion()
  const { active, background, handleMouseMove } = useSpotlight(true)
  const rawRotateX = useMotionValue(0)
  const rawRotateY = useMotionValue(0)
  const rotateX = useSpring(rawRotateX, { stiffness: 200, damping: 24 })
  const rotateY = useSpring(rawRotateY, { stiffness: 200, damping: 24 })

  function onCardMove(e: MouseEvent<HTMLElement>) {
    handleMouseMove(e)
    if (reduce) return
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    rawRotateX.set(-py * 3.5)
    rawRotateY.set(px * 3.5)
  }

  function onCardLeave() {
    rawRotateX.set(0)
    rawRotateY.set(0)
  }

  return (
    <motion.article
      layout
      onMouseMove={onCardMove}
      onMouseLeave={onCardLeave}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
      initial={{ opacity: 0, y: reduce ? 0 : 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px', amount: 0.08 }}
      transition={{
        ...viewTransition(reduce, 0.52),
        delay: reduce ? 0 : staggerDelay(index, 0.06),
      }}
      className={cn(
        'group/card relative min-w-0 overflow-hidden rounded-3xl border shadow-sm backdrop-blur-xl transition-[box-shadow,border-color] duration-400',
        'border-[#e4e2da] bg-white/85 hover:border-emerald-500/50 hover:shadow-2xl dark:border-white/[0.09] dark:bg-[#13151b]/85',
        'dark:hover:border-lime-400/35 dark:hover:shadow-[0_24px_72px_rgb(0_0_0/0.55),0_0_48px_rgb(16_185_129/0.12)]',
        featuredSpan &&
          'ring-1 ring-emerald-500/35 dark:ring-lime-400/30 md:col-span-2 md:grid md:grid-cols-2 md:gap-0',
      )}
    >
      {active ? (
        <motion.div
          className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
          style={{ background }}
          aria-hidden
        />
      ) : null}

      <div className="absolute right-3.5 top-3.5 z-20 flex items-center gap-2">
        {hasLiveUrl(project.live) ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-50/95 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-800 backdrop-blur-md dark:border-lime-400/35 dark:bg-[#0b0c10]/90 dark:text-lime-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-lime-300" />
            Live
          </span>
        ) : null}
        {project.autoSynced ? (
          <span className="rounded-full border border-emerald-500/35 bg-white/95 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700 backdrop-blur-md dark:border-lime-400/30 dark:bg-[#0b0c10]/90 dark:text-lime-300">
            GitHub Synced
          </span>
        ) : null}
        {project.highlight ? (
          <span className="rounded-full border border-amber-500/40 bg-amber-50/95 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-800 backdrop-blur-md dark:border-amber-400/40 dark:bg-amber-500/20 dark:text-amber-200">
            Featured
          </span>
        ) : null}
      </div>

      <ProjectVisual project={project} index={index} featuredSpan={featuredSpan} />

      <div
        className={cn(
          'relative z-10 flex flex-col justify-between p-6 sm:p-8',
          featuredSpan && 'md:p-10 lg:p-11',
        )}
      >
        <div>
          <h3 className="text-xl font-bold leading-tight tracking-tight text-zinc-900 dark:text-[#f4f4ef] sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base sm:leading-relaxed">
            {project.description}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[#e4e2da] bg-[#f7f6f2] px-2.5 py-1 font-mono text-xs font-medium text-zinc-800 transition-colors duration-300 group-hover/card:border-emerald-500/40 dark:border-white/[0.08] dark:bg-white/[0.05] dark:text-zinc-200 dark:group-hover/card:border-lime-400/30"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <motion.button
            type="button"
            onClick={() => onSelect(project)}
            whileHover={reduce ? undefined : { y: -1 }}
            whileTap={reduce ? undefined : { scale: 0.98 }}
            className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 dark:bg-lime-300 dark:text-zinc-950 dark:hover:bg-lime-200"
          >
            Key Highlights
          </motion.button>
          <motion.a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            whileHover={reduce ? undefined : { y: -1 }}
            whileTap={reduce ? undefined : { scale: 0.98 }}
            className={cn(
              'inline-flex min-h-[44px] items-center justify-center rounded-xl border px-4 py-2.5 text-sm font-semibold transition duration-300',
              'border-[#e4e2da] bg-white text-zinc-900 hover:border-emerald-500/50 dark:border-white/[0.12] dark:bg-[#0e1015] dark:text-white dark:hover:border-lime-400/45',
            )}
          >
            GitHub ↗
          </motion.a>
          {hasLiveUrl(project.live) ? (
            <motion.a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              whileHover={reduce ? undefined : { y: -1 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
              className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-500/20 dark:border-lime-400/35 dark:bg-lime-400/10 dark:text-lime-200 dark:hover:bg-lime-400/20"
            >
              Live Demo ↗
            </motion.a>
          ) : null}
        </div>
      </div>
    </motion.article>
  )
}

export function Projects() {
  const reduce = useReducedMotion()
  const { projects, syncing, syncedCount, refresh } = useGitHubProjects()
  const [filter, setFilter] = useState<FilterOption>('all')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const filtered = filter === 'all' ? projects : projects.filter((p) => p.category === filter)

  useEffect(() => {
    if (!selectedProject) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    document.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [selectedProject])

  return (
    <Section id="projects" aria-label="Projects">
      <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-12 md:mb-14 md:flex-row md:items-end">
        <SectionHeading
          className="mb-0 sm:mb-0 md:mb-0"
          eyebrow="03 / Selected Work"
          title="Shipped projects & demos"
          subtitle="Live Vercel deployments, real-time Socket.IO collaboration, Redux state management, and full-stack portals."
        />
        <div className="flex flex-col items-start gap-2.5 md:items-end">
          <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-600 dark:text-zinc-400">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#e4e2da] bg-white/80 px-2.5 py-1 dark:border-white/10 dark:bg-[#13151b]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-lime-300" aria-hidden />
              {syncing
                ? 'Syncing GitHub…'
                : syncedCount > 0
                  ? `Auto-synced +${syncedCount} from GitHub`
                  : 'Auto-syncs new GitHub repos'}
            </span>
            <button
              type="button"
              onClick={refresh}
              disabled={syncing}
              className="rounded-full border border-[#e4e2da] bg-white/80 px-2.5 py-1 font-semibold text-zinc-700 transition hover:border-emerald-500/50 hover:text-emerald-700 disabled:opacity-50 dark:border-white/10 dark:bg-[#13151b] dark:text-zinc-300 dark:hover:border-lime-400/40 dark:hover:text-lime-300"
              aria-label="Sync projects from GitHub"
            >
              {syncing ? '…' : 'Sync ↻'}
            </button>
          </div>
          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex w-full max-w-full flex-wrap gap-1.5 rounded-2xl border border-[#e4e2da] bg-white/80 p-1.5 backdrop-blur-xl dark:border-white/10 dark:bg-[#13151b]/80 md:w-fit md:shrink-0"
          >
          {FILTERS.map((item) => {
            const active = filter === item.id
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setFilter(item.id)}
                className={cn(
                  'relative rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors sm:text-sm',
                  active
                    ? 'text-zinc-900 dark:text-[#f4f4ef]'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white',
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="project-filter"
                    transition={reduce ? { duration: 0.15 } : { type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-xl border border-emerald-500/40 bg-emerald-500/12 dark:border-lime-400/35 dark:bg-lime-400/12"
                  />
                ) : null}
                <span className="relative z-10">{item.label}</span>
              </button>
            )
          })}
          </div>
        </div>
      </div>

      <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
        {filtered.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            featuredSpan={index === 0 && filtered.length % 2 === 1}
            onSelect={setSelectedProject}
          />
        ))}
      </div>

      <AnimatePresence>
        {selectedProject ? (
          <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
            <motion.button
              type="button"
              aria-label="Close project details"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-zinc-950/55 backdrop-blur-sm dark:bg-black/75"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, scale: reduce ? 1 : 0.95, y: reduce ? 0 : 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: reduce ? 1 : 0.95, y: reduce ? 0 : 12 }}
              transition={{ duration: reduce ? 0.1 : 0.22 }}
              className="relative z-10 max-h-[88svh] w-full max-w-xl overflow-y-auto rounded-3xl border border-[#e4e2da] bg-[#f7f6f2] p-6 shadow-2xl dark:border-white/15 dark:bg-[#13151b] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-lime-300">
                    {selectedProject.category === 'fullstack' ? 'Full-Stack Project' : 'Frontend Project'}
                  </span>
                  <h3
                    id="project-modal-title"
                    className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 dark:text-white"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close dialog"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#e4e2da] bg-white text-zinc-700 hover:bg-zinc-100 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-white/10"
                >
                  ✕
                </button>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Implementation Highlights
                </p>
                <ul className="mt-3 space-y-2.5">
                  {selectedProject.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300"
                    >
                      <span className="mt-1 text-emerald-600 dark:text-lime-300" aria-hidden>
                        ✦
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-[#e4e2da] bg-white px-2.5 py-1 font-mono text-xs font-medium text-zinc-800 dark:border-white/10 dark:bg-white/5 dark:text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#e4e2da] pt-5 dark:border-white/10">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 dark:bg-lime-300 dark:text-zinc-950 dark:hover:bg-lime-200"
                >
                  Open on GitHub ↗
                </a>
                {hasLiveUrl(selectedProject.live) ? (
                  <a
                    href={selectedProject.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-800 hover:bg-emerald-500/20 dark:border-lime-400/35 dark:bg-lime-400/10 dark:text-lime-200"
                  >
                    Live Demo ↗
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-[#e4e2da] bg-white px-4 py-2 text-sm font-semibold text-zinc-700 hover:bg-zinc-50 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 dark:hover:bg-white/10"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </Section>
  )
}
