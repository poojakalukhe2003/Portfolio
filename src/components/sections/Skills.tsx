import { motion, useReducedMotion } from 'framer-motion'
import { skillGroups } from '../../data/skills'
import { Section, SectionHeading } from '../layout/Section'
import { GlassCard } from '../ui/GlassCard'
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiMysql,
  SiMongodb,
  SiGit,
  SiGithub,
} from 'react-icons/si'

// 🎨 Icon map with colors
const iconMap: Record<string, any> = {
  React: (p: any) => <SiReact {...p} className="text-sky-500" />,
  'Next.js': (p: any) => <SiNextdotjs {...p} className="text-black dark:text-white" />,
  TypeScript: (p: any) => <SiTypescript {...p} className="text-blue-500" />,
  'Tailwind CSS': (p: any) => <SiTailwindcss {...p} className="text-cyan-400" />,
  JavaScript: (p: any) => <SiTypescript {...p} className="text-yellow-400" />,
  Node: (p: any) => <SiNodedotjs {...p} className="text-green-500" />,
  'Node.js': (p: any) => <SiNodedotjs {...p} className="text-green-500" />,
  MySQL: (p: any) => <SiMysql {...p} className="text-blue-600" />,
  MongoDB: (p: any) => <SiMongodb {...p} className="text-green-600" />,
  Git: (p: any) => <SiGit {...p} className="text-orange-500" />,
  GitHub: (p: any) => <SiGithub {...p} className="text-black dark:text-white" />,
}

export function Skills() {
  const reduce = useReducedMotion()

  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Skills"
        title="Tools I ship with"
        subtitle="Technologies I use to build real-world scalable applications."
      />

      {/* 🔥 GRID */}
      <div className="grid gap-6 md:grid-cols-3">
        {skillGroups.map((group) => (
          <GlassCard key={group.title} className="p-6">
            <h3 className="text-xl font-semibold mb-6">{group.title}</h3>

            <div className="grid grid-cols-2 gap-4">
              {group.items.map((skill) => {
                const Icon = iconMap[skill]

                return (
                  <motion.div
                    key={skill}
                    whileHover={
                      reduce
                        ? {}
                        : {
                            rotateX: 6,
                            rotateY: -6,
                            scale: 1.08,
                          }
                    }
                    transition={{ type: 'spring', stiffness: 200 }}
                    className="group relative flex flex-col items-center justify-center rounded-2xl p-5 bg-gradient-to-br from-white/80 to-white/40 dark:from-white/10 dark:to-white/5 border border-white/20 shadow-lg cursor-pointer overflow-hidden"
                  >
                    {/* Glow effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-gradient-to-r from-purple-500/20 via-blue-500/20 to-cyan-500/20 blur-xl" />

                    {/* Icon */}
                    {Icon && (
                      <div className="text-3xl mb-2 group-hover:scale-125 transition">
                        <Icon />
                      </div>
                    )}

                    {/* Text */}
                    <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
                      {skill}
                    </span>
                  </motion.div>
                )
              })}
            </div>
          </GlassCard>
        ))}
      </div>

      {/* 🔥 MARQUEE (extra wow effect) */}
      <div className="mt-16 overflow-hidden">
        <motion.div
          animate={{ x: ['0%', '-100%'] }}
          transition={{ repeat: Infinity, duration: 20, ease: 'linear' }}
          className="flex gap-10 whitespace-nowrap text-sm opacity-60"
        >
          {[...Object.values(skillGroups).flatMap((g) => g.items)].map(
            (skill, i) => (
              <span key={i} className="px-4 py-2">
                {skill}
              </span>
            )
          )}
        </motion.div>
      </div>
    </Section>
  )
}