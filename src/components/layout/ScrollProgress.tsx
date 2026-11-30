import { useState } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion'

export function ScrollProgress() {
  const reduce = useReducedMotion()
  const { scrollY, scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  })
  const [showTop, setShowTop] = useState(false)

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setShowTop(latest > 420)
  })

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
  }

  return (
    <>
      <motion.div
        className="pointer-events-none fixed inset-x-0 top-0 z-[80] h-[3px] origin-left bg-gradient-to-r from-emerald-500 via-lime-400 to-teal-400"
        style={{ scaleX: reduce ? scrollYProgress : scaleX }}
        aria-hidden
      />

      <AnimatePresence>
        {showTop ? (
          <motion.button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            whileHover={reduce ? undefined : { y: -2, scale: 1.06 }}
            whileTap={reduce ? undefined : { scale: 0.95 }}
            transition={{ duration: reduce ? 0.05 : 0.22 }}
            className="fixed bottom-5 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-2xl border border-[#e4e2da] bg-white/90 text-zinc-900 shadow-lg backdrop-blur-xl transition-colors hover:border-emerald-500/60 hover:text-emerald-700 dark:border-white/15 dark:bg-[#13151b]/90 dark:text-zinc-100 dark:shadow-[0_8px_32px_rgb(0_0_0/0.45)] dark:hover:border-lime-400/50 dark:hover:text-lime-300 sm:bottom-7 sm:right-7"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
            >
              <path d="m18 15-6-6-6 6" />
            </svg>
          </motion.button>
        ) : null}
      </AnimatePresence>
    </>
  )
}
