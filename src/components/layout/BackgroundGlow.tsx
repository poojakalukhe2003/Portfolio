export function BackgroundGlow() {
  return (
    <>
      {/* Light theme */}
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-zinc-50 dark:hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-violet-50/80 via-white to-zinc-100/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_55%_at_50%_-10%,rgb(139_92_246/0.18),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_90%_15%,rgb(34_211_238/0.12),transparent_50%)]" />
        <div
          className="animate-glow-drift absolute -left-32 top-[15%] h-[min(85vw,480px)] w-[min(85vw,480px)] rounded-full bg-violet-400/25 blur-[90px] md:blur-[120px]"
          aria-hidden
        />
        <div
          className="animate-glow-drift-slow absolute -right-24 top-[35%] h-[400px] w-[400px] rounded-full bg-fuchsia-300/20 blur-[100px]"
          aria-hidden
        />
        <div
          className="absolute inset-0 opacity-[0.4]"
          style={{
            backgroundImage:
              'linear-gradient(rgb(24 24 27 / 0.04) 1px, transparent 1px), linear-gradient(90deg, rgb(24 24 27 / 0.04) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgb(244_244_245/0.85)_100%)]"
          aria-hidden
        />
      </div>

      {/* Dark theme */}
      <div className="pointer-events-none fixed inset-0 -z-10 hidden overflow-hidden bg-zinc-950 dark:block">
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-950 to-black" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_60%_at_50%_-15%,rgb(109_40_217/0.45),transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_80%_10%,rgb(34_211_238/0.12),transparent_50%)]" />
        <div
          className="animate-glow-drift absolute -left-40 top-[12%] h-[min(90vw,560px)] w-[min(90vw,560px)] rounded-full bg-violet-600/25 blur-[100px] md:blur-[130px]"
          aria-hidden
        />
        <div
          className="animate-glow-drift-slow absolute -right-32 top-[38%] h-[480px] w-[480px] rounded-full bg-fuchsia-600/20 blur-[110px]"
          aria-hidden
        />
        <div
          className="absolute bottom-[-10%] left-[15%] h-[420px] w-[420px] rounded-full bg-cyan-500/18 blur-[100px] animate-glow-drift"
          style={{ animationDelay: '-6s' }}
          aria-hidden
        />
        <div
          className="absolute bottom-[20%] right-[5%] h-[320px] w-[320px] rounded-full bg-violet-500/15 blur-[90px]"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgb(9_9_11/0.88)_100%)]"
          aria-hidden
        />
        <div
          className="absolute inset-0 opacity-[0.22] sm:opacity-[0.28]"
          style={{
            backgroundImage:
              'linear-gradient(rgb(255 255 255 / 0.04) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.04) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
          aria-hidden
        />
        <div
          className="animate-shimmer-line absolute bottom-0 left-0 right-0 h-px opacity-70"
          style={{
            backgroundImage:
              'linear-gradient(90deg, transparent, rgb(167 139 250 / 0.5), rgb(34 211 238 / 0.35), transparent)',
          }}
          aria-hidden
        />
      </div>
    </>
  )
}
