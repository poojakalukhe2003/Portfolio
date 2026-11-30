import { useEffect } from 'react'
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

export function BackgroundGlow() {
  const reduce = useReducedMotion()
  const rawX = useMotionValue(-400)
  const rawY = useMotionValue(-400)
  const x = useSpring(rawX, { stiffness: 120, damping: 24 })
  const y = useSpring(rawY, { stiffness: 120, damping: 24 })

  const cursorGlow = useMotionTemplate`radial-gradient(520px circle at ${x}px ${y}px, rgb(16 185 129 / 0.11), transparent 70%)`

  useEffect(() => {
    if (reduce) return
    const onMove = (e: PointerEvent) => {
      rawX.set(e.clientX)
      rawY.set(e.clientY)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [rawX, rawY, reduce])

  return (
    <>
      {/* Light mode: Warm Editorial Paper Studio */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#f7f6f2] dark:hidden">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage: 'radial-gradient(rgb(20 20 19 / 0.09) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
          aria-hidden
        />
        <div className="animate-glow-drift absolute -left-36 top-[8%] h-[min(85vw,460px)] w-[min(85vw,460px)] rounded-full bg-emerald-400/18 blur-[110px]" />
        <div className="animate-glow-drift-slow absolute -right-28 top-[38%] h-[420px] w-[420px] rounded-full bg-amber-300/20 blur-[110px]" />
        {!reduce ? <motion.div className="absolute inset-0" style={{ background: cursorGlow }} /> : null}
      </div>

      {/* Dark mode: Obsidian Architectural Studio */}
      <div className="pointer-events-none fixed inset-0 -z-10 hidden overflow-hidden bg-[#0b0c10] dark:block">
        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage: 'radial-gradient(rgb(244 244 239 / 0.12) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_45%_at_50%_-10%,rgb(16_185_129/0.16),transparent_60%)]" />
        <div className="animate-glow-drift absolute -left-40 top-[14%] h-[min(85vw,520px)] w-[min(85vw,520px)] rounded-full bg-emerald-500/14 blur-[120px]" />
        <div className="animate-glow-drift-slow absolute -right-32 top-[42%] h-[460px] w-[460px] rounded-full bg-lime-400/10 blur-[120px]" />
        {!reduce ? <motion.div className="absolute inset-0" style={{ background: cursorGlow }} /> : null}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgb(11_12_16/0.78)_100%)]" />
      </div>
    </>
  )
}
