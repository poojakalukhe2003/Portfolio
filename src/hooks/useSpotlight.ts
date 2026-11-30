import type { MouseEvent } from 'react'
import { useMotionTemplate, useMotionValue, useReducedMotion } from 'framer-motion'

/**
 * Tracks pointer coordinates within an element without triggering React re-renders,
 * returning a Studio emerald/lime radial-gradient motion background for interactive card spotlights.
 */
export function useSpotlight(enabled = true) {
  const reduce = useReducedMotion()
  const active = enabled && !reduce
  const mouseX = useMotionValue(-320)
  const mouseY = useMotionValue(-320)

  const background = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, rgb(16 185 129 / 0.14), rgb(190 242 100 / 0.06) 45%, transparent 75%)`

  function handleMouseMove(e: MouseEvent<HTMLElement>) {
    if (!active) return
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  return { active, background, handleMouseMove }
}
