import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { useSpotlight } from '../../hooks/useSpotlight'
import { cn } from '../../lib/cn'

type GlassCardProps = {
  children: ReactNode
  className?: string
  hover?: boolean
}

export function GlassCard({ children, className, hover = true }: GlassCardProps) {
  const reduce = useReducedMotion()
  const { active, background, handleMouseMove } = useSpotlight(hover)

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      whileHover={
        hover && !reduce
          ? {
              y: -5,
              transition: { type: 'spring', stiffness: 420, damping: 28 },
            }
          : undefined
      }
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className={cn(
        'group/card relative overflow-hidden rounded-3xl border shadow-sm backdrop-blur-xl transition-[box-shadow,border-color] duration-400',
        'border-[#e4e2da] bg-white/85 hover:border-emerald-500/45 hover:shadow-xl',
        'dark:border-white/[0.09] dark:bg-[#13151b]/80 dark:shadow-[0_14px_48px_rgb(0_0_0/0.42)]',
        'dark:hover:border-emerald-400/35 dark:hover:shadow-[0_20px_60px_rgb(0_0_0/0.55),0_0_40px_rgb(16_185_129/0.1)]',
        className,
      )}
    >
      {active ? (
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
          style={{ background }}
          aria-hidden
        />
      ) : null}
      <div className="relative z-[1] h-full">{children}</div>
    </motion.div>
  )
}
