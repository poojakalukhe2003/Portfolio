import { profile } from '../../data/profile'

const FOOTER_LINKS = [
  { id: 'hero', label: 'Overview' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Stack' },
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Internships' },
  { id: 'contact', label: 'Contact' },
] as const

type FooterProps = {
  onOpenCommand: () => void
}

export function Footer({ onOpenCommand }: FooterProps) {
  function scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'auto', block: 'start' })
  }

  return (
    <footer className="border-t border-[#e4e2da] bg-[#f1efe8]/80 px-4 py-12 dark:border-white/[0.08] dark:bg-[#0e1015]/90 sm:px-5 md:px-8 md:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#e4e2da] bg-white font-mono text-xs font-bold text-emerald-700 dark:border-white/12 dark:bg-[#13151b] dark:text-lime-300">
                PK
              </span>
              <div>
                <p className="text-sm font-bold text-zinc-900 dark:text-[#f4f4ef]">{profile.name}</p>
                <p className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  Frontend &amp; Software Developer
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              {profile.summary}
            </p>
            <p className="mt-3 font-mono text-xs text-emerald-700 dark:text-lime-300">
              {profile.location} · Open to opportunities
            </p>
          </div>

          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
              Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => scrollTo(link.id)}
                    className="text-zinc-700 transition hover:text-emerald-700 dark:text-zinc-300 dark:hover:text-lime-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
              Connect &amp; Links
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="break-all text-zinc-700 transition hover:text-emerald-700 dark:text-zinc-300 dark:hover:text-lime-300"
                >
                  {profile.email}
                </a>
              </li>
              <li className="flex flex-wrap gap-4 pt-1 font-mono text-xs font-semibold">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-zinc-700 hover:text-emerald-700 dark:text-zinc-300 dark:hover:text-lime-300"
                >
                  GitHub ↗
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="text-zinc-700 hover:text-emerald-700 dark:text-zinc-300 dark:hover:text-lime-300"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="text-zinc-700 hover:text-emerald-700 dark:text-zinc-300 dark:hover:text-lime-300"
                >
                  Resume ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#e4e2da] pt-6 font-mono text-xs text-zinc-500 dark:border-white/[0.08] dark:text-zinc-400 sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name} · React, TypeScript &amp; Framer Motion</p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenCommand}
              className="underline decoration-emerald-500/50 underline-offset-4 hover:text-emerald-700 dark:decoration-lime-400/50 dark:hover:text-lime-300"
            >
              Quick Menu (⌘K)
            </button>
            <button
              type="button"
              onClick={() => scrollTo('hero')}
              className="hover:text-emerald-700 dark:hover:text-lime-300"
            >
              Top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
