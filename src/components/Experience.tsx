import { motion, useReducedMotion } from 'framer-motion'
import { experience } from '../data/experience'
import { staggerDelay, viewTransition } from '../lib/motion'
import { cn } from '../lib/cn'
import { Section, SectionHeading } from './layout/Section'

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

  return (
    <Section id="experience" aria-label="Experience">
      <SectionHeading eyebrow="Experience" title="Internships" />
      <div className="relative mx-auto max-w-3xl">
        {/* Glowing timeline track */}
        <div
          className="pointer-events-none absolute left-7 top-10 z-0 hidden bottom-14 w-[3px] overflow-visible sm:block"
          aria-hidden
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-b from-violet-500/25 via-fuchsia-500/20 to-cyan-500/25 blur-md" />
          <div
            className="absolute -inset-x-1 top-0 bottom-0 rounded-full opacity-70 dark:opacity-100"
            style={{
              boxShadow:
                '0 0 20px rgb(139 92 246 / 0.45), 0 0 40px rgb(167 139 250 / 0.2), inset 0 0 12px rgb(255 255 255 / 0.15)',
            }}
          />
          <div className="absolute inset-0 rounded-full bg-gradient-to-b from-violet-500 via-fuchsia-500/80 to-cyan-500/90 opacity-90 dark:opacity-100" />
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
                  delay: reduce ? 0 : staggerDelay(i, 0.09),
                }}
                className="group/item relative"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:gap-6 md:gap-8">
                  {/* Timeline node: initials + glow */}
                  <div className="relative flex shrink-0 sm:w-[3.5rem] md:w-16 sm:flex-col sm:items-center">
                    <div
                      className={cn(
                        'relative z-[2] flex h-14 w-14 items-center justify-center rounded-2xl border text-sm font-bold tracking-tight shadow-lg transition-[transform,box-shadow] duration-500 sm:h-[3.75rem] sm:w-[3.75rem] sm:text-base',
                        'border-violet-200/90 bg-gradient-to-br from-white to-violet-50/90 text-violet-800',
                        'dark:border-white/15 dark:from-white/12 dark:to-violet-950/40 dark:text-violet-100',
                        'group-hover/item:shadow-[0_0_0_1px_rgb(167_139_250/0.4),0_8px_32px_rgb(139_92_246/0.25)]',
                        'dark:group-hover/item:shadow-[0_0_0_1px_rgb(167_139_250/0.35),0_0_28px_rgb(139_92_246/0.45),0_8px_32px_rgb(0_0_0/0.3)]',
                      )}
                    >
                      <span className="relative z-10" aria-hidden>
                        {initials}
                      </span>
                      <span
                        className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-400/20 to-cyan-400/10 opacity-0 transition-opacity duration-500 group-hover/item:opacity-100 dark:from-violet-400/25 dark:to-cyan-400/15"
                        aria-hidden
                      />
                      {/* Pulsing ring */}
                      {!reduce ? (
                        <span
                          className="pointer-events-none absolute inset-0 rounded-2xl ring-2 ring-violet-400/0 transition-all duration-500 group-hover/item:ring-violet-400/30 dark:group-hover/item:ring-violet-400/40"
                          aria-hidden
                        />
                      ) : null}
                    </div>
                    {/* Mobile-only mini timeline */}
                    <div
                      className={cn(
                        'mt-3 ml-6 h-px w-[calc(100%-1.5rem)] bg-gradient-to-r from-violet-400/50 to-transparent sm:hidden',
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
                    transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                    className={cn(
                      'min-w-0 flex-1 rounded-2xl border p-6 shadow-lg backdrop-blur-xl transition-[box-shadow,border-color,transform] duration-500 sm:p-7 md:p-8',
                      'border-zinc-200/80 bg-white/[0.12] dark:border-white/10 dark:bg-white/10',
                      'hover:border-violet-300/55 hover:shadow-[0_20px_50px_-12px_rgb(0_0_0/0.12),0_0_0_1px_rgb(167_139_250/0.12)]',
                      'dark:hover:border-violet-400/35 dark:hover:shadow-[0_24px_56px_-12px_rgb(0_0_0/0.5),0_0_48px_rgb(139_92_246/0.12)]',
                    )}
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                      <div className="min-w-0 space-y-1">
                        <h3 className="text-xl font-bold leading-tight tracking-[-0.02em] text-zinc-900 dark:text-white sm:text-2xl md:text-[1.35rem] md:leading-snug">
                          {item.company}
                        </h3>
                        <p className="text-[0.9375rem] font-semibold leading-snug text-violet-700 dark:text-violet-300/95 sm:text-base">
                          {item.role}
                        </p>
                      </div>
                      <p className="inline-flex w-fit shrink-0 items-center rounded-lg border border-zinc-200/80 bg-zinc-50/80 px-3 py-1.5 text-[12px] font-medium leading-snug text-zinc-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300 sm:text-right md:px-3.5">
                        {item.duration}
                      </p>
                    </div>

                    <ul className="mt-7 space-y-3.5 border-t border-zinc-200/70 pt-7 dark:border-white/[0.08] sm:mt-8 sm:space-y-4 sm:pt-8">
                      {item.points.map((point) => (
                        <li
                          key={point}
                          className="flex gap-3.5 text-[0.9375rem] leading-[1.65] text-zinc-700 dark:text-zinc-400 sm:text-base sm:leading-[1.7]"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-violet-500 to-cyan-500 shadow-sm ring-2 ring-violet-500/20 dark:shadow-[0_0_10px_rgb(167_139_250/0.7)] dark:ring-violet-400/30"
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
      </div>
    </Section>
  )
}
