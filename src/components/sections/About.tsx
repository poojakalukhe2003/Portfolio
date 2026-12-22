import { motion, useReducedMotion } from 'framer-motion'
import { certifications, education, profile } from '../../data/profile'

const CORE_STRENGTHS = [
  {
    title: 'UI Systems & Figma-to-Code',
    detail: 'Modular React & Next.js component libraries built for reuse and consistency.',
  },
  {
    title: 'State & Real-Time Apps',
    detail: 'Predictable Redux workflows and live multi-user sync via Socket.IO.',
  },
  {
    title: 'Backend & SQL Integration',
    detail: 'RESTful CRUD flows backed by Node.js, Java, MySQL, and MongoDB.',
  },
  {
    title: 'Responsive & Accessible UX',
    detail: 'Mobile-first Tailwind CSS layouts with reduced-motion and keyboard support.',
  },
] as const
import { staggerDelay, viewTransition } from '../../lib/motion'
import { Section, SectionHeading } from '../layout/Section'
import { GlassCard } from '../ui/GlassCard'

export function About() {
  const reduce = useReducedMotion()

  return (
    <Section id="about" aria-label="About">
      <SectionHeading
        eyebrow="01 / About & Background"
        title="Engineering interfaces with product clarity"
        subtitle="Combining frontend craftsmanship with full-stack fundamentals, Figma-to-code systems, and AI & Data Science engineering training."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8% 0px', amount: 0.1 }}
          transition={viewTransition(reduce, 0.55)}
          className="min-w-0 lg:col-span-7"
        >
          <GlassCard className="flex h-full flex-col justify-between p-5 sm:p-8 md:p-9">
            <div className="space-y-5 text-left text-base leading-[1.75] text-zinc-700 dark:text-zinc-300">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-semibold text-emerald-700 dark:border-lime-400/30 dark:bg-lime-400/10 dark:text-lime-300">
                Profile Summary
              </div>
              <p className="text-pretty">{profile.summary}</p>
              <p className="text-pretty text-zinc-600 dark:text-zinc-400">
                Following a Software Engineering Apprenticeship at{' '}
                <strong className="font-semibold text-zinc-900 dark:text-white">thinkbridge</strong> and frontend
                internships at <strong className="font-semibold text-zinc-900 dark:text-white">Ghackk Technologies</strong>{' '}
                and <strong className="font-semibold text-zinc-900 dark:text-white">AjSpire Private Limited</strong>, I
                turn Figma designs into reusable React &amp; Next.js components integrated with SQL, MongoDB, and
                real-time Socket.IO workflows.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#e4e2da] pt-6 dark:border-white/[0.08]">
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Direct:{' '}
                <a
                  href={`mailto:${profile.email}`}
                  className="font-medium text-emerald-700 underline-offset-2 hover:underline dark:text-lime-300"
                >
                  {profile.email}
                </a>
              </p>
              <div className="flex items-center gap-4">
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs font-semibold text-zinc-700 hover:text-emerald-700 dark:text-zinc-300 dark:hover:text-lime-300"
                >
                  GitHub ↗
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-xs font-semibold text-zinc-700 hover:text-emerald-700 dark:text-zinc-300 dark:hover:text-lime-300"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8% 0px', amount: 0.1 }}
          transition={{ ...viewTransition(reduce, 0.55), delay: reduce ? 0 : staggerDelay(1, 0.08) }}
          className="min-w-0 lg:col-span-5"
        >
          <GlassCard className="h-full p-5 sm:p-8">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-700 dark:text-lime-300">
              Core Strengths
            </p>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
              {CORE_STRENGTHS.map((item) => (
                <div
                  key={item.title}
                  className="min-w-0 rounded-2xl border border-[#e4e2da] bg-[#f7f6f2] p-3.5 dark:border-white/10 dark:bg-[#0e1015] sm:p-4"
                >
                  <p className="text-sm font-bold tracking-tight text-zinc-900 dark:text-[#f4f4ef]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-600 dark:text-zinc-400">{item.detail}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8% 0px', amount: 0.1 }}
          transition={{ ...viewTransition(reduce, 0.55), delay: reduce ? 0 : staggerDelay(2, 0.08) }}
          className="min-w-0 lg:col-span-7"
        >
          <GlassCard className="h-full p-5 sm:p-8">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-700 dark:text-lime-300">
              Education
            </p>
            <div className="mt-5 space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.degree}
                  className="flex flex-col justify-between gap-2 rounded-2xl border border-[#e4e2da] bg-[#f7f6f2] p-4 dark:border-white/10 dark:bg-[#0e1015] sm:flex-row sm:items-center"
                >
                  <div>
                    <h3 className="text-sm font-bold text-zinc-900 dark:text-white sm:text-base">{edu.degree}</h3>
                    <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400 sm:text-sm">{edu.institution}</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end sm:gap-1">
                    <span className="rounded-lg bg-emerald-500/12 px-2.5 py-0.5 font-mono text-xs font-semibold text-emerald-700 dark:bg-lime-400/15 dark:text-lime-300">
                      {edu.score}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400">{edu.period}</span>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-8% 0px', amount: 0.1 }}
          transition={{ ...viewTransition(reduce, 0.55), delay: reduce ? 0 : staggerDelay(3, 0.08) }}
          className="min-w-0 lg:col-span-5"
        >
          <GlassCard className="h-full p-5 sm:p-8">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-emerald-700 dark:text-lime-300">
              Certifications
            </p>
            <ul className="mt-5 space-y-3.5">
              {certifications.map((cert) => (
                <li
                  key={cert.title}
                  className="flex items-start gap-3 rounded-2xl border border-[#e4e2da] bg-[#f7f6f2] p-4 dark:border-white/10 dark:bg-[#0e1015]"
                >
                  <span className="mt-0.5 text-emerald-600 dark:text-lime-300" aria-hidden>
                    ✦
                  </span>
                  <div>
                    <p className="text-sm font-semibold leading-snug text-zinc-900 dark:text-white">{cert.title}</p>
                    <p className="mt-1 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">{cert.issuer}</p>
                  </div>
                </li>
              ))}
            </ul>
          </GlassCard>
        </motion.div>
      </div>
    </Section>
  )
}
