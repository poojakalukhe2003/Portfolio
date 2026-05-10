import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { viewTransition } from '../../lib/motion'

type SectionProps = {
  id: string
  children: ReactNode
  className?: string
  'aria-label'?: string
}

export function Section({ id, children, className, 'aria-label': ariaLabel }: SectionProps) {
  const reduce = useReducedMotion()

  return (
    <motion.section
      id={id}
      aria-label={ariaLabel}
      initial={{ opacity: 0, y: reduce ? 0 : 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-12% 0px -8% 0px', amount: 0.12 }}
      transition={viewTransition(reduce, 0.68)}
      className={cn(
        'relative scroll-mt-28 px-4 py-24 sm:px-5 sm:py-28 md:scroll-mt-24 md:px-8 md:py-32 lg:py-36',
        className,
      )}
    >
      <div className="mx-auto max-w-6xl">{children}</div>
    </motion.section>
  )
}

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  subtitle?: string
}

export function SectionHeading({ eyebrow, title, subtitle }: SectionHeadingProps) {
  const reduce = useReducedMotion()

  return (
    <div className="mb-14 max-w-3xl text-pretty sm:mb-16 md:mb-20 lg:mb-24">
      {eyebrow ? (
        <motion.p
          initial={{ opacity: 0, y: reduce ? 0 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ ...viewTransition(reduce, 0.5), delay: reduce ? 0 : 0.02 }}
          className="mb-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-violet-700 dark:text-violet-300/95 sm:text-xs"
        >
          <span className="mr-2 inline-block h-px w-8 bg-gradient-to-r from-violet-500/80 to-transparent align-middle dark:from-violet-400/80 sm:w-10" />
          {eyebrow}
        </motion.p>
      ) : null}
      <motion.h2
        initial={{ opacity: 0, y: reduce ? 0 : 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ ...viewTransition(reduce, 0.58), delay: reduce ? 0 : 0.06 }}
        className="text-[1.65rem] font-bold leading-[1.12] tracking-[-0.02em] text-zinc-900 dark:text-white sm:text-3xl md:text-4xl lg:text-5xl lg:leading-[1.08]"
      >
        {title}
      </motion.h2>
      {subtitle ? (
        <motion.p
          initial={{ opacity: 0, y: reduce ? 0 : 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ ...viewTransition(reduce, 0.52), delay: reduce ? 0 : 0.12 }}
          className="mt-5 max-w-2xl text-base leading-[1.65] text-zinc-600 dark:text-zinc-400 sm:text-[1.05rem] md:text-lg md:leading-relaxed"
        >
          {subtitle}
        </motion.p>
      ) : null}
    </div>
  )
}
