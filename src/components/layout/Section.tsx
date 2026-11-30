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
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cn(
        'relative scroll-mt-20 px-4 py-14 sm:px-5 sm:py-20 md:scroll-mt-20 md:px-8 md:py-24',
        className,
      )}
    >
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  )
}

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  subtitle?: string
  className?: string
}

export function SectionHeading({ eyebrow, title, subtitle, className }: SectionHeadingProps) {
  const reduce = useReducedMotion()

  return (
    <div className={cn('mb-10 max-w-3xl text-pretty sm:mb-12 md:mb-14', className)}>
      {eyebrow ? (
        <motion.p
          initial={{ opacity: 0, y: reduce ? 0 : 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={viewTransition(reduce, 0.32)}
          className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700 dark:text-lime-300"
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-lime-300" aria-hidden />
          {eyebrow}
        </motion.p>
      ) : null}
      <motion.h2
        initial={{ opacity: 0, y: reduce ? 0 : 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ ...viewTransition(reduce, 0.36), delay: reduce ? 0 : 0.04 }}
        className="text-[1.75rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-zinc-900 dark:text-[#f4f4ef] sm:text-3xl md:text-4xl lg:text-[2.75rem]"
      >
        {title}
      </motion.h2>
      {subtitle ? (
        <motion.p
          initial={{ opacity: 0, y: reduce ? 0 : 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ ...viewTransition(reduce, 0.34), delay: reduce ? 0 : 0.08 }}
          className="mt-4 max-w-2xl text-base leading-[1.65] text-zinc-600 dark:text-zinc-400 sm:text-[1.05rem]"
        >
          {subtitle}
        </motion.p>
      ) : null}
    </div>
  )
}
