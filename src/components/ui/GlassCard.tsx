import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { cn } from '../../lib/cn'

type GlassCardProps = {
  children: ReactNode
  className?: string
  hover?: boolean
}

export function GlassCard({ children, className, hover = true }: GlassCardProps) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      whileHover={
        hover && !reduce
          ? {
              y: -6,
              scale: 1.008,
              transition: { type: 'spring', stiffness: 420, damping: 26 },
            }
          : undefined
      }
      whileTap={hover && !reduce ? { scale: 0.995 } : undefined}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className={cn(
        'group/card relative overflow-hidden rounded-2xl border shadow-lg backdrop-blur-xl transition-[box-shadow,border-color] duration-500',
        'border-zinc-200/90 bg-white/70 shadow-zinc-900/5 hover:border-violet-300/50 hover:shadow-xl dark:border-white/[0.08] dark:bg-white/[0.07] dark:shadow-[0_12px_48px_rgb(0_0_0/0.5)]',
        'dark:[box-shadow:0_12px_48px_rgb(0_0_0/0.5),inset_0_1px_0_0_rgb(255_255_255/0.06)]',
        'dark:hover:border-violet-400/25 dark:hover:shadow-[0_20px_64px_rgb(0_0_0/0.55),0_0_48px_rgb(139_92_246/0.12)]',
        className,
      )}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/card:opacity-100"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% -20%, rgb(139 92 246 / 0.12), transparent 55%)',
        }}
        aria-hidden
      />
      <div className="relative z-[1]">{children}</div>
    </motion.div>
  )
}
