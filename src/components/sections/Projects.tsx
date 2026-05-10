import { motion, useReducedMotion } from 'framer-motion'
import { hasLiveUrl, projects } from '../../data/projects'
import { staggerDelay, viewTransition } from '../../lib/motion'
import { cn } from '../../lib/cn'
import { Section, SectionHeading } from '../layout/Section'

export function Projects() {
  const reduce = useReducedMotion()

  return (
    <Section id="projects" aria-label="Projects">
      <SectionHeading
        eyebrow="Projects"
        title="Selected work"
        subtitle="Repositories and UIs I have shipped—task collaboration, finance views, and Redux-powered CRUD."
      />
      <div className="grid gap-6 sm:gap-8 md:grid-cols-2">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, y: reduce ? 0 : 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8% 0px', amount: 0.08 }}
            transition={{
              ...viewTransition(reduce, 0.58),
              delay: reduce ? 0 : staggerDelay(index, 0.07),
            }}
            whileHover={
              reduce
                ? undefined
                : {
                    y: -6,
                    transition: { type: 'spring', stiffness: 420, damping: 28 },
                  }
            }
            whileTap={reduce ? undefined : { scale: 0.995 }}
            className={cn(
              'group/card relative overflow-hidden rounded-2xl border shadow-xl backdrop-blur-xl transition-[box-shadow,border-color] duration-500',
              'border-zinc-200/90 bg-white/75 hover:border-violet-300/60 hover:shadow-2xl dark:border-white/[0.08] dark:bg-white/[0.05] dark:shadow-[0_16px_56px_rgb(0_0_0/0.48)]',
              'dark:hover:border-violet-400/30 dark:hover:shadow-[0_24px_72px_rgb(0_0_0/0.55),0_0_60px_rgb(139_92_246/0.14)]',
              project.highlight &&
                'ring-2 ring-violet-400/50 dark:ring-violet-400/45 md:col-span-2 md:grid md:grid-cols-2 md:gap-0',
            )}
          >
            {project.highlight ? (
              <span className="absolute right-3 top-3 z-20 rounded-full border border-violet-400/50 bg-violet-100/95 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-violet-900 shadow-sm backdrop-blur-md dark:border-violet-400/45 dark:bg-violet-500/20 dark:text-violet-50 dark:shadow-[0_0_24px_rgb(139_92_246/0.35)] sm:right-4 sm:top-4 sm:text-xs">
                Featured
              </span>
            ) : null}

            <div
              className={cn(
                'relative overflow-hidden bg-zinc-100 dark:bg-zinc-900/40',
                project.highlight ? 'min-h-[220px] md:min-h-[300px]' : 'aspect-[16/10] sm:aspect-[16/9]',
              )}
            >
              <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-white via-white/20 to-transparent opacity-95 transition-opacity duration-700 group-hover/card:opacity-75 dark:from-zinc-950 dark:via-zinc-950/30" />
              <div
                className="pointer-events-none absolute inset-0 z-[5] opacity-0 mix-blend-multiply transition-opacity duration-700 group-hover/card:opacity-100 dark:mix-blend-soft-light"
                style={{
                  background:
                    'radial-gradient(circle at 30% 20%, rgb(139 92 246 / 0.2), transparent 50%), radial-gradient(circle at 80% 80%, rgb(34 211 238 / 0.12), transparent 45%)',
                }}
                aria-hidden
              />
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                className="h-full w-full object-cover transition-[transform,filter] duration-700 ease-out will-change-transform group-hover/card:scale-[1.06] group-hover/card:brightness-[1.03] dark:group-hover/card:brightness-[1.05] motion-reduce:transition-none"
              />
            </div>

            <div
              className={cn(
                'relative flex flex-col justify-center p-6 sm:p-8',
                project.highlight && 'md:p-10 lg:p-12',
              )}
            >
              <h3 className="text-xl font-bold leading-tight tracking-tight text-zinc-900 dark:text-white sm:text-2xl">
                {project.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base sm:leading-relaxed">
                {project.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-zinc-200/90 bg-zinc-50 px-2.5 py-1 text-xs font-medium text-zinc-800 transition-colors duration-300 group-hover/card:border-violet-300/60 dark:border-white/[0.08] dark:bg-white/[0.05] dark:text-zinc-200 dark:group-hover/card:border-violet-400/25"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <motion.a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={reduce ? undefined : { y: -1 }}
                  whileTap={reduce ? undefined : { scale: 0.98 }}
                  className={cn(
                    'inline-flex min-h-[44px] items-center justify-center rounded-xl border px-4 py-2.5 text-sm font-semibold shadow-sm transition duration-300',
                    'border-zinc-200 bg-white text-zinc-900 hover:border-violet-400/50 hover:shadow-md dark:border-white/[0.12] dark:bg-zinc-950/60 dark:text-white dark:hover:border-violet-400/45 dark:hover:bg-zinc-900/90 dark:hover:shadow-[0_0_28px_rgb(139_92_246/0.2)]',
                  )}
                >
                  GitHub
                </motion.a>
                {hasLiveUrl(project.live) ? (
                  <motion.a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={reduce ? undefined : { y: -1 }}
                    whileTap={reduce ? undefined : { scale: 0.98 }}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-gradient-to-r from-violet-600 via-violet-500 to-fuchsia-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg transition duration-300 hover:brightness-[1.06] dark:shadow-[0_12px_40px_rgb(139_92_246/0.4)]"
                  >
                    Live demo
                  </motion.a>
                ) : (
                  <span
                    className="inline-flex min-h-[44px] cursor-not-allowed items-center justify-center rounded-xl border border-dashed border-zinc-300/90 px-4 py-2.5 text-sm font-semibold text-zinc-400 dark:border-white/15 dark:text-zinc-500"
                    title="No live deployment URL configured for this project"
                  >
                    Live
                  </span>
                )}
              </div>
            </div>

            <div
              className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
              style={{
                boxShadow:
                  'inset 0 0 0 1px rgb(167 139 250 / 0.35), 0 0 56px rgb(139 92 246 / 0.12)',
              }}
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-violet-500/15 via-transparent to-cyan-400/10 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100 dark:from-violet-500/25 dark:to-cyan-400/15"
              aria-hidden
            />
          </motion.article>
        ))}
      </div>
    </Section>
  )
}
