/** Cubic bezier for premium UI motion (typed for Framer Motion). */
export const smoothEase = [0.22, 1, 0.36, 1] as const

export function viewTransition(reducedMotion: boolean | null, duration = 0.62) {
  return {
    duration: reducedMotion ? 0.01 : duration,
    ease: smoothEase,
  }
}

export function staggerDelay(index: number, base = 0.07) {
  return index * base
}
