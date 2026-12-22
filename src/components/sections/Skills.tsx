import type { ComponentType } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { FaJava } from 'react-icons/fa'
import {
  SiBootstrap,
  SiCss,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiRedux,
  SiSocketdotio,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si'
import { skillGroups } from '../../data/skills'
import { cn } from '../../lib/cn'
import { staggerDelay, viewTransition } from '../../lib/motion'
import { Section, SectionHeading } from '../layout/Section'
import { GlassCard } from '../ui/GlassCard'

type SkillIconComponent = ComponentType<{ className?: string }>

const iconMap: Record<string, SkillIconComponent> = {
  React: ({ className }) => <SiReact className={cn('text-sky-500', className)} aria-hidden />,
  'Next.js': ({ className }) => (
    <SiNextdotjs className={cn('text-zinc-900 dark:text-white', className)} aria-hidden />
  ),
  TypeScript: ({ className }) => <SiTypescript className={cn('text-blue-500', className)} aria-hidden />,
  'Tailwind CSS': ({ className }) => <SiTailwindcss className={cn('text-teal-500 dark:text-cyan-400', className)} aria-hidden />,
  JavaScript: ({ className }) => (
    <SiJavascript className={cn('text-amber-500 dark:text-yellow-400', className)} aria-hidden />
  ),
  HTML5: ({ className }) => <SiHtml5 className={cn('text-orange-500', className)} aria-hidden />,
  CSS3: ({ className }) => <SiCss className={cn('text-sky-600 dark:text-sky-400', className)} aria-hidden />,
  Bootstrap: ({ className }) => <SiBootstrap className={cn('text-indigo-600 dark:text-indigo-400', className)} aria-hidden />,
  Redux: ({ className }) => <SiRedux className={cn('text-emerald-600 dark:text-lime-300', className)} aria-hidden />,
  'Socket.IO': ({ className }) => (
    <SiSocketdotio className={cn('text-zinc-900 dark:text-white', className)} aria-hidden />
  ),
  'Node.js': ({ className }) => <SiNodedotjs className={cn('text-green-600 dark:text-green-500', className)} aria-hidden />,
  Java: ({ className }) => <FaJava className={cn('text-rose-600 dark:text-orange-400', className)} aria-hidden />,
  MySQL: ({ className }) => <SiMysql className={cn('text-blue-600 dark:text-sky-400', className)} aria-hidden />,
  MongoDB: ({ className }) => <SiMongodb className={cn('text-green-600', className)} aria-hidden />,
  Git: ({ className }) => <SiGit className={cn('text-orange-500', className)} aria-hidden />,
  GitHub: ({ className }) => (
    <SiGithub className={cn('text-zinc-900 dark:text-white', className)} aria-hidden />
  ),
}

export function Skills() {
  const reduce = useReducedMotion()
  const allSkills = skillGroups.flatMap((group) => group.items)

  return (
    <Section id="skills" aria-label="Skills">
      <SectionHeading
        eyebrow="02 / Technical Stack"
        title="Tools I ship with"
        subtitle="Frontend frameworks, state management, backend runtimes, and databases used across internships and shipped projects."
      />

      <div className="grid gap-6 lg:grid-cols-2">
        {skillGroups.map((group, groupIndex) => {
          const isTools = group.items.length <= 3
          return (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: reduce ? 0 : 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-8% 0px', amount: 0.1 }}
              transition={{
                ...viewTransition(reduce, 0.55),
                delay: reduce ? 0 : staggerDelay(groupIndex, 0.08),
              }}
              className={cn('min-w-0', isTools && 'lg:col-span-2')}
            >
              <GlassCard className="h-full p-6 sm:p-7">
                <div className="mb-6 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-[#f4f4ef] sm:text-xl">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{group.subtitle}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-[#e4e2da] bg-[#f7f6f2] px-2.5 py-0.5 font-mono text-xs font-medium text-zinc-600 dark:border-white/10 dark:bg-white/5 dark:text-zinc-400">
                    {group.items.length}
                  </span>
                </div>

                <div
                  className={cn(
                    'grid gap-3.5',
                    isTools
                      ? 'grid-cols-2 sm:grid-cols-2 lg:grid-cols-4'
                      : group.items.length > 6
                        ? 'grid-cols-2 sm:grid-cols-4 lg:grid-cols-3 xl:grid-cols-4'
                        : 'grid-cols-2 sm:grid-cols-3',
                  )}
                >
                  {group.items.map((skill) => {
                    const Icon = iconMap[skill]

                    return (
                      <motion.div
                        key={skill}
                        whileHover={
                          reduce
                            ? undefined
                            : {
                                y: -4,
                                scale: 1.03,
                              }
                        }
                        whileTap={reduce ? undefined : { scale: 0.97 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                        className={cn(
                          'group relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border p-4 text-center shadow-2xs transition-colors duration-300',
                          'border-[#e4e2da] bg-[#f7f6f2] hover:border-emerald-500/60 hover:bg-white',
                          'dark:border-white/10 dark:bg-[#0e1015] dark:hover:border-lime-400/45 dark:hover:bg-white/[0.06]',
                        )}
                      >
                        {Icon ? (
                          <div className="relative z-10 mb-2.5 text-3xl transition-transform duration-300 group-hover:scale-110">
                            <Icon />
                          </div>
                        ) : null}
                        <span className="relative z-10 text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                          {skill}
                        </span>
                      </motion.div>
                    )
                  })}
                </div>
              </GlassCard>
            </motion.div>
          )
        })}
      </div>

      {/* Seamless kinetic marquee */}
      <div
        className={cn(
          'relative mt-14 overflow-hidden py-2 sm:mt-16',
          !reduce &&
            '[mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]',
        )}
      >
        {reduce ? (
          <div className="flex flex-wrap items-center justify-center gap-3">
            {allSkills.map((skill) => {
              const Icon = iconMap[skill]
              return (
                <span
                  key={skill}
                  className="inline-flex items-center gap-2 rounded-full border border-[#e4e2da] bg-white px-4 py-2 font-mono text-xs font-medium text-zinc-700 dark:border-white/10 dark:bg-[#13151b] dark:text-zinc-300"
                >
                  {Icon ? <Icon className="text-sm" /> : null}
                  {skill}
                </span>
              )
            })}
          </div>
        ) : (
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
            className="flex w-max gap-4 whitespace-nowrap will-change-transform"
          >
            {[...allSkills, ...allSkills].map((skill, index) => {
              const Icon = iconMap[skill]
              return (
                <span
                  key={`${skill}-${index}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#e4e2da] bg-white/90 px-4 py-2 font-mono text-xs font-medium text-zinc-800 shadow-2xs dark:border-white/10 dark:bg-[#13151b] dark:text-zinc-300"
                >
                  {Icon ? <Icon className="text-sm" /> : null}
                  {skill}
                </span>
              )
            })}
          </motion.div>
        )}
      </div>
    </Section>
  )
}
