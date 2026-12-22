import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { developerMetrics, profile } from '../../data/profile'
import { cn } from '../../lib/cn'
import { smoothEase, viewTransition } from '../../lib/motion'
import { HeroWorkbench } from './HeroWorkbench'

const SPECIALTIES = [
  'React & Next.js Frontend Engineer',
  'TypeScript & Tailwind UI Architect',
  'Real-Time Socket.IO & SQL Builder',
] as const

export function Hero() {
  const reduce = useReducedMotion()
  const [roleIndex, setRoleIndex] = useState(0)

  useEffect(() => {
    if (reduce) return
    const timer = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % SPECIALTIES.length)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [reduce])

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: reduce ? 0 : 0.08,
        delayChildren: reduce ? 0 : 0.05,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: reduce ? 0 : 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: viewTransition(reduce, 0.5),
    },
  }

  const ctaBase =
    'inline-flex min-h-[46px] items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold transition-colors duration-300'

  const [firstName, ...restName] = profile.name.split(' ')
  const lastName = restName.join(' ')

  return (
    <section
      id="hero"
      className="relative scroll-mt-28 overflow-hidden px-4 pb-16 pt-10 sm:px-5 sm:pb-24 sm:pt-14 md:scroll-mt-24 md:px-8 md:pb-28 md:pt-16 lg:pt-20"
    >
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12 xl:gap-14">
        <motion.div variants={container} initial="hidden" animate="show" className="min-w-0 text-left">
          <motion.p
            variants={item}
            className={cn(
              'mb-5 inline-flex max-w-full flex-wrap items-center gap-2 rounded-2xl border px-3 py-1.5 font-mono text-[11px] font-medium leading-snug shadow-2xs backdrop-blur-xl sm:rounded-full sm:px-3.5 sm:text-xs',
              'border-[#e4e2da] bg-white/85 text-zinc-800',
              'dark:border-white/[0.1] dark:bg-[#13151b]/90 dark:text-zinc-200',
            )}
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60 opacity-70 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500 dark:bg-lime-300" />
            </span>
            <span className="min-w-0 break-words">{profile.roleBadge}</span>
          </motion.p>

          <motion.h1
            variants={item}
            className="text-pretty text-[2.15rem] font-extrabold leading-[1.06] tracking-[-0.04em] text-zinc-900 dark:text-[#f4f4ef] sm:text-5xl lg:text-[3.5rem] xl:text-[3.85rem]"
          >
            {firstName}{' '}
            <span className="bg-gradient-to-r from-emerald-700 via-emerald-500 to-teal-600 bg-clip-text text-transparent dark:from-lime-200 dark:via-lime-300 dark:to-emerald-300">
              {lastName}
            </span>
          </motion.h1>

          <motion.div variants={item} className="mt-4 min-h-7 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={SPECIALTIES[roleIndex]}
                initial={{ opacity: 0, y: reduce ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : -12 }}
                transition={{ duration: reduce ? 0.05 : 0.28 }}
                className="font-mono text-[13px] font-semibold leading-snug tracking-tight text-emerald-700 dark:text-lime-300 sm:text-base"
              >
                &gt; {SPECIALTIES[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </motion.div>

          <motion.p
            variants={item}
            className="mt-4 max-w-xl text-pretty text-base leading-[1.7] text-zinc-600 dark:text-zinc-400 sm:text-[1.05rem]"
          >
            {profile.summary}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap">
            <motion.a
              href="#projects"
              whileHover={reduce ? undefined : { y: -2, scale: 1.01 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 450, damping: 22 }}
              className={`${ctaBase} bg-zinc-900 text-white shadow-lg hover:bg-emerald-700 dark:bg-lime-300 dark:text-zinc-950 dark:hover:bg-lime-200`}
            >
              Explore Work
            </motion.a>
            <motion.a
              href={profile.resume}
              download
              whileHover={reduce ? undefined : { y: -2 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 450, damping: 22 }}
              className={`${ctaBase} border border-[#e4e2da] bg-white/90 text-zinc-900 shadow-xs hover:border-emerald-500/50 dark:border-white/[0.12] dark:bg-[#13151b] dark:text-[#f4f4ef] dark:hover:border-lime-400/45`}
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
              className={`${ctaBase} border border-[#e4e2da] bg-transparent text-zinc-800 hover:bg-white/80 dark:border-white/[0.1] dark:text-zinc-200 dark:hover:bg-white/[0.06]`}
            >
              GitHub ↗
            </motion.a>
            <motion.a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              whileHover={reduce ? undefined : { y: -2 }}
              whileTap={reduce ? undefined : { scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 450, damping: 22 }}
              className={`${ctaBase} border border-[#e4e2da] bg-transparent text-zinc-800 hover:bg-white/80 dark:border-white/[0.1] dark:text-zinc-200 dark:hover:bg-white/[0.06]`}
            >
              LinkedIn ↗
            </motion.a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-10 grid grid-cols-2 gap-4 border-t border-[#e4e2da] pt-8 dark:border-white/[0.08] sm:grid-cols-4 sm:gap-6"
          >
            {developerMetrics.map((metric) => (
              <div key={metric.label} className="min-w-0">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-500 dark:text-zinc-500">
                  {metric.label}
                </p>
                <p className="mt-1 text-base font-extrabold text-zinc-900 dark:text-[#f4f4ef] sm:text-lg">
                  {metric.value}
                </p>
                <p className="text-xs leading-snug text-zinc-600 dark:text-zinc-400">{metric.detail}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: reduce ? 1 : 0.95, y: reduce ? 0 : 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: reduce ? 0.01 : 0.65, delay: reduce ? 0 : 0.1, ease: smoothEase }}
          className="relative min-w-0 w-full max-w-xl justify-self-center lg:max-w-none lg:justify-self-end"
        >
          <div className="pointer-events-none absolute -inset-4 rounded-[2.25rem] bg-gradient-to-br from-emerald-500/18 via-transparent to-lime-400/14 blur-2xl dark:from-emerald-500/20 dark:to-lime-400/15" />
          <HeroWorkbench />
        </motion.div>
      </div>
    </section>
  )
}
