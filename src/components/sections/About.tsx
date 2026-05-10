import { motion, useReducedMotion } from 'framer-motion'
import { profile } from '../../data/profile'
import { viewTransition } from '../../lib/motion'
import { cn } from '../../lib/cn'
import { Section, SectionHeading } from '../layout/Section'
import { GlassCard } from '../ui/GlassCard'

export function About() {
  const reduce = useReducedMotion()

  return (
    <Section id="about" aria-label="About">
      <SectionHeading
        eyebrow="About"
        title="Building clear, usable frontends"
        subtitle={`${profile.name} — ${profile.title.split('|')[0]?.trim() ?? 'Frontend Developer'}.`}
      />
      <GlassCard className="p-7 sm:p-9 md:p-10 lg:p-12">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-start md:gap-12">
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8% 0px', amount: 0.12 }}
            transition={viewTransition(reduce, 0.55)}
            className="space-y-6 text-left text-base leading-[1.75] text-zinc-700 dark:text-zinc-300 sm:text-[1.05rem] md:text-lg md:leading-[1.7]"
          >
            <p className="text-pretty">
              I focus on React, TypeScript, and Tailwind CSS—shipping interfaces that stay readable under real
              data and real users.
            </p>
            <p className="text-pretty">
              My public projects include a <strong className="font-semibold text-zinc-900 dark:text-white">collaborative task manager</strong> with{' '}
              <strong className="font-semibold text-zinc-900 dark:text-white">Socket.IO</strong> for live updates, a{' '}
              <strong className="font-semibold text-zinc-900 dark:text-white">finance dashboard</strong> for tracking
              and visualization, and a <strong className="font-semibold text-zinc-900 dark:text-white">Redux CRUD dashboard</strong> for structured state
              management.
            </p>
            <p className="text-pretty text-zinc-600 dark:text-zinc-400">
              Reach me at{' '}
              <a
                href={`mailto:${profile.email}`}
                className="font-medium text-violet-700 underline-offset-2 hover:underline dark:text-violet-300"
              >
                {profile.email}
              </a>{' '}
              or via the contact form below.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-8% 0px', amount: 0.12 }}
            transition={{ ...viewTransition(reduce, 0.52), delay: reduce ? 0 : 0.08 }}
            whileHover={
              reduce
                ? undefined
                : { y: -4, transition: { type: 'spring', stiffness: 400, damping: 28 } }
            }
            className={cn(
              'flex flex-col gap-4 rounded-2xl border p-6 shadow-inner sm:p-7',
              'border-zinc-200/90 bg-zinc-50/80 dark:border-white/10 dark:bg-zinc-950/50 dark:shadow-[0_0_40px_rgb(139_92_246/0.08)]',
            )}
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-violet-700 dark:text-violet-300/95">
              Highlights
            </p>
            <ul className="space-y-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-[0.95rem]">
              <li className="flex gap-3">
                <span className="mt-0.5 text-violet-600 dark:text-violet-400" aria-hidden>
                  ✦
                </span>
                <span>Real-time CRUD with Socket.IO (task manager)</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 text-violet-600 dark:text-violet-400" aria-hidden>
                  ✦
                </span>
                <span>React + TypeScript dashboards (finance)</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 text-violet-600 dark:text-violet-400" aria-hidden>
                  ✦
                </span>
                <span>Redux-powered CRUD (dashboard)</span>
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 text-violet-600 dark:text-violet-400" aria-hidden>
                  ✦
                </span>
                <span>Tailwind CSS for layout and UI polish</span>
              </li>
            </ul>
          </motion.div>
        </div>
      </GlassCard>
    </Section>
  )
}
