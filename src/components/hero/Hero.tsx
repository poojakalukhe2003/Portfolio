import { motion, useReducedMotion } from 'framer-motion'
import { Hero3D } from './Hero3D'
import { profile } from '../../data/profile'
import { cn } from '../../lib/cn'
import { smoothEase, viewTransition } from '../../lib/motion'

export function Hero() {
  const reduce = useReducedMotion()

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: reduce ? 0 : 0.09,
        delayChildren: reduce ? 0 : 0.06,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 26 },
    show: {
      opacity: 1,
      y: 0,
      transition: viewTransition(reduce, 0.55),
    },
  }

  const ctaBase =
    'inline-flex min-h-[48px] items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition-colors duration-300 sm:min-h-[44px]'

  const titleParts = profile.title.split('|').map((s) => s.trim())
  const subtitleLine = titleParts.length > 1 ? titleParts[1] : profile.title
  const [firstName, ...restName] = profile.name.split(' ')
  const lastName = restName.join(' ')

  return (
    <section
      id="hero"
      className="relative scroll-mt-28 overflow-hidden px-4 pb-20 pt-14 sm:px-5 sm:pb-24 sm:pt-16 md:scroll-mt-24 md:px-8 md:pb-28 md:pt-20 lg:pt-24"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-zinc-400/40 to-transparent dark:via-white/30" />
      <div
        className="pointer-events-none absolute -left-1/4 top-1/4 h-[min(100vw,28rem)] w-[min(100vw,28rem)] rounded-full bg-violet-500/15 blur-[100px] dark:bg-violet-600/18 md:left-0 md:h-[32rem] md:w-[32rem]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-1/4 bottom-0 h-[min(90vw,24rem)] w-[min(90vw,24rem)] rounded-full bg-cyan-400/10 blur-[90px] dark:bg-cyan-500/12 md:right-0"
        aria-hidden
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 xl:gap-16">
        <motion.div variants={container} initial="hidden" animate="show" className="text-left">
          <motion.p
            variants={item}
            className={cn(
              'mb-5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium shadow-sm backdrop-blur-xl',
              'border-violet-200/80 bg-violet-50/80 text-violet-800',
              'dark:border-white/[0.1] dark:bg-white/[0.06] dark:text-violet-100/95 dark:shadow-[0_0_24px_rgb(139_92_246/0.12)]',
            )}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/50 opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_14px_rgb(52_211_153/0.95)] dark:bg-emerald-400" />
            </span>
            Open to frontend roles
          </motion.p>
          <motion.h1
            variants={item}
            className="text-pretty text-[2.15rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl xl:text-[3.65rem] xl:leading-[1.04]"
          >
            {firstName}{' '}
            <span className="bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-600 bg-clip-text text-transparent dark:from-violet-200 dark:via-fuchsia-200 dark:to-cyan-200">
              {lastName}
            </span>
          </motion.h1>
          <motion.p
            variants={item}
            className="mt-5 text-lg font-medium leading-snug tracking-tight text-zinc-700 dark:text-zinc-300 sm:text-xl md:text-[1.35rem]"
          >
            {titleParts[0]}
            {titleParts.length > 1 ? (
              <>
                {' '}
                <span className="text-zinc-400 dark:text-zinc-600" aria-hidden>
                  |
                </span>{' '}
                <span className="text-zinc-600 dark:text-zinc-400">{subtitleLine}</span>
              </>
            ) : null}
          </motion.p>
          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-pretty text-base leading-[1.7] text-zinc-600 dark:text-zinc-400 sm:text-[1.05rem] md:text-lg md:leading-relaxed"
          >
            I build React interfaces with attention to clarity and polish—recent work includes real-time updates
            with Socket.IO, financial dashboards, and Redux-driven CRUD flows.
          </motion.p>
          <motion.div variants={item} className="mt-10 flex flex-col gap-3 sm:mt-11 sm:flex-row sm:flex-wrap">
            <motion.a
              href="#projects"
              whileHover={reduce ? undefined : { y: -2 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 450, damping: 22 }}
              className={`${ctaBase} bg-zinc-900 text-white shadow-lg hover:bg-zinc-800 dark:bg-white dark:text-zinc-900 dark:shadow-[0_16px_48px_rgb(255_255_255/0.14)] dark:hover:bg-zinc-100`}
            >
              View Projects
            </motion.a>
            <motion.a
              href={profile.resume}
              download
              whileHover={reduce ? undefined : { y: -2 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 450, damping: 22 }}
              className={`${ctaBase} border border-zinc-200/90 bg-white/90 text-zinc-900 shadow-md backdrop-blur-xl hover:border-violet-300 dark:border-white/[0.14] dark:bg-white/[0.08] dark:text-white dark:shadow-[0_0_32px_rgb(139_92_246/0.08)] dark:hover:border-violet-400/40 dark:hover:bg-white/[0.12]`}
            >
              Download Resume
            </motion.a>
            <motion.a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              whileHover={reduce ? undefined : { y: -2 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 450, damping: 22 }}
              className={`${ctaBase} border border-zinc-200/80 bg-zinc-50 text-zinc-800 hover:border-zinc-300 dark:border-white/[0.08] dark:bg-zinc-900/50 dark:text-zinc-100 dark:hover:border-white/20 dark:hover:bg-zinc-800/70`}
            >
              GitHub Profile
            </motion.a>
          </motion.div>
          <motion.div
            variants={item}
            className="mt-12 flex flex-col gap-6 border-t border-zinc-200/80 pt-10 text-sm dark:border-white/[0.06] sm:mt-14 sm:flex-row sm:flex-wrap sm:items-start sm:gap-10 sm:pt-11"
          >
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-600">
                Focus
              </p>
              <p className="mt-2 font-medium leading-snug text-zinc-800 dark:text-zinc-300">
                Dashboards & real-time UI
              </p>
            </div>
            <div
              className="hidden h-12 w-px shrink-0 bg-gradient-to-b from-transparent via-zinc-300 to-transparent dark:via-white/15 sm:block"
              aria-hidden
            />
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-600">
                Stack
              </p>
              <p className="mt-2 font-medium leading-snug text-zinc-800 dark:text-zinc-300">
                React · TypeScript · Tailwind
              </p>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: reduce ? 1 : 0.92, y: reduce ? 0 : 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: reduce ? 0.01 : 0.75, delay: reduce ? 0 : 0.1, ease: smoothEase }}
          className="relative w-full max-w-lg justify-self-center lg:max-w-none lg:justify-self-end"
        >
          <div className="absolute -inset-6 rounded-[2.25rem] bg-gradient-to-br from-violet-500/20 via-fuchsia-500/10 to-cyan-400/15 blur-2xl dark:from-violet-600/25 dark:via-fuchsia-600/10 dark:to-cyan-500/20 md:-inset-8" />
          <div
            className="absolute -inset-1 rounded-[1.75rem] bg-gradient-to-br from-violet-400/15 to-transparent opacity-70 blur-md dark:from-violet-500/20 dark:opacity-60"
            aria-hidden
          />
          <Hero3D />
        </motion.div>
      </div>
    </section>
  )
}
