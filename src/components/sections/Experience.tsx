import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { earlierInternships, experience } from '../../data/experience'
import { staggerDelay, viewTransition } from '../../lib/motion'
import { cn } from '../../lib/cn'
import { Section, SectionHeading } from '../layout/Section'

function companyInitials(company: string): string {
  const words = company.split(/\s+/).filter(Boolean)
  if (words.length >= 2) {
    const a = words[0][0]
    const b = words[words.length - 1][0]
    return `${a}${b}`.toUpperCase()
  }
  return company.slice(0, 2).toUpperCase()
}

export function Experience() {
  const reduce = useReducedMotion()
  const [showEarlier, setShowEarlier] = useState(false)
  const timelineRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 65%'],
  })
  const scaleY = useSpring(scrollYProgress, { stiffness: 160, damping: 28 })

  return (
    <Section id="experience" aria-label="Experience">
      <SectionHeading
        eyebrow="04 / Experience"
        title="Apprenticeship & Internships"
        subtitle="Software engineering apprenticeship at thinkbridge and frontend roles at Ghackk Technologies, AjSpire, and Unified Mentor."
      />
      <div ref={timelineRef} className="relative mx-auto max-w-3xl">
        {/* Scroll-linked timeline track */}
        <div
          className="pointer-events-none absolute left-7 top-10 z-0 hidden bottom-14 w-[3px] overflow-hidden rounded-full bg-zinc-300/60 dark:bg-white/10 sm:block"
          aria-hidden
        >
          <motion.div
            style={reduce ? undefined : { scaleY, originY: 0 }}
            className="h-full w-full rounded-full bg-gradient-to-b from-emerald-500 via-lime-400 to-teal-500"
          />
        </div>

        <ul className="relative z-[1] space-y-10 sm:space-y-12 md:space-y-14">
          {experience.map((item, i) => {
            const initials = companyInitials(item.company)
            const isLast = i === experience.length - 1

            return (
              <motion.li
                key={`${item.company}-${item.duration}`}
                initial={{ opacity: 0, y: reduce ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-8% 0px', amount: 0.1 }}
                transition={{
                  ...viewTransition(reduce, 0.55),
                  delay: reduce ? 0 : staggerDelay(i, 0.08),
                }}
                className="group/item relative"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:gap-6 md:gap-8">
                  <div className="relative flex shrink-0 sm:w-[3.5rem] md:w-16 sm:flex-col sm:items-center">
                    <div
                      className={cn(
                        'relative z-[2] flex h-14 w-14 items-center justify-center rounded-2xl border font-mono text-sm font-bold tracking-tight shadow-sm transition-[transform,box-shadow] duration-500 sm:h-[3.75rem] sm:w-[3.75rem] sm:text-base',
                        'border-[#e4e2da] bg-white text-emerald-800',
                        'dark:border-white/15 dark:bg-[#13151b] dark:text-lime-300',
                        'group-hover/item:border-emerald-500/60 dark:group-hover/item:border-lime-400/50',
                      )}
                    >
                      <span className="relative z-10" aria-hidden>
                        {initials}
                      </span>
                    </div>
                    <div
                      className={cn(
                        'mt-3 ml-6 h-px w-[calc(100%-1.5rem)] bg-gradient-to-r from-emerald-500/50 to-transparent sm:hidden',
                        isLast && 'hidden',
                      )}
                      aria-hidden
                    />
                  </div>

                  <motion.article
                    whileHover={
                      reduce
                        ? undefined
                        : {
                            y: -3,
                            transition: { type: 'spring', stiffness: 420, damping: 32 },
                          }
                    }
                    className={cn(
                      'min-w-0 flex-1 rounded-3xl border p-6 shadow-sm backdrop-blur-xl transition-[box-shadow,border-color,transform] duration-400 sm:p-7 md:p-8',
                      'border-[#e4e2da] bg-white/85 dark:border-white/10 dark:bg-[#13151b]/85',
                      'hover:border-emerald-500/50 hover:shadow-xl dark:hover:border-lime-400/35',
                    )}
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-xl font-bold leading-tight tracking-[-0.02em] text-zinc-900 dark:text-[#f4f4ef] sm:text-2xl">
                            {item.company}
                          </h3>
                          <span
                            className={cn(
                              'inline-flex items-center rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider',
                              item.type === 'Apprenticeship'
                                ? 'border-amber-500/35 bg-amber-500/10 text-amber-800 dark:border-amber-400/35 dark:text-amber-300'
                                : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:border-lime-400/30 dark:bg-lime-400/10 dark:text-lime-300',
                            )}
                          >
                            {item.type}
                          </span>
                        </div>
                        <p className="text-[0.9375rem] font-semibold leading-snug text-emerald-700 dark:text-lime-300 sm:text-base">
                          {item.role}
                        </p>
                        {item.location ? (
                          <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">{item.location}</p>
                        ) : null}
                      </div>
                      <p className="inline-flex w-fit shrink-0 items-center rounded-lg border border-[#e4e2da] bg-[#f7f6f2] px-3 py-1.5 font-mono text-[12px] font-medium text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
                        {item.duration}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {item.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[#e4e2da] bg-[#f7f6f2] px-2 py-0.5 font-mono text-[11px] font-medium text-zinc-700 dark:border-white/10 dark:bg-white/[0.05] dark:text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <ul className="mt-6 space-y-3 border-t border-[#e4e2da] pt-6 dark:border-white/[0.08]">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex gap-3.5 text-[0.9375rem] leading-[1.65] text-zinc-700 dark:text-zinc-400 sm:text-base sm:leading-[1.7]"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 ring-2 ring-emerald-500/20 dark:bg-lime-300 dark:ring-lime-400/25"
                            aria-hidden
                          />
                          <span className="text-pretty">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.article>
                </div>
              </motion.li>
            )
          })}
        </ul>

        {/* Earlier 2023-2024 foundation internships toggle */}
        <div className="mt-10 sm:pl-20 md:pl-24">
          <button
            type="button"
            onClick={() => setShowEarlier((v) => !v)}
            aria-expanded={showEarlier}
            className="inline-flex items-center gap-2 rounded-2xl border border-[#e4e2da] bg-white/85 px-4 py-2.5 font-mono text-xs font-semibold text-zinc-700 transition hover:border-emerald-500/50 hover:text-zinc-900 dark:border-white/10 dark:bg-[#13151b]/85 dark:text-zinc-300 dark:hover:border-lime-400/40 dark:hover:text-white"
          >
            <span>{showEarlier ? 'Hide' : 'View'} earlier web internships (2023 – 2024)</span>
            <span className="rounded-md bg-emerald-500/12 px-1.5 py-0.5 text-[10px] text-emerald-700 dark:bg-lime-400/15 dark:text-lime-300">
              {earlierInternships.length}
            </span>
          </button>

          <AnimatePresence>
            {showEarlier ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: reduce ? 0.1 : 0.25 }}
                className="overflow-hidden"
              >
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {earlierInternships.map((item) => (
                    <div
                      key={item.company}
                      className="rounded-2xl border border-[#e4e2da] bg-white/80 p-4 dark:border-white/10 dark:bg-[#13151b]/80"
                    >
                      <p className="text-sm font-bold text-zinc-900 dark:text-white">{item.company}</p>
                      <p className="mt-0.5 text-xs font-medium text-emerald-700 dark:text-lime-300">{item.role}</p>
                      <p className="mt-2 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">{item.duration}</p>
                      {item.mode ? (
                        <p className="mt-0.5 font-mono text-[10px] text-zinc-500 dark:text-zinc-500">{item.mode}</p>
                      ) : null}
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </Section>
  )
}
