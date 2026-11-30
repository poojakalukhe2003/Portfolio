/** Skill groups derived from resume and shipped project stacks. */
export type SkillGroup = {
  title: string
  subtitle: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend & UI',
    subtitle: 'Component architecture, styling & type safety',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    title: 'State, Backend & DB',
    subtitle: 'APIs, real-time sync & relational / NoSQL storage',
    items: ['Redux', 'Node.js', 'Java', 'Socket.IO', 'MySQL', 'MongoDB'],
  },
  {
    title: 'Tools & Workflow',
    subtitle: 'Version control & collaboration',
    items: ['Git', 'GitHub'],
  },
]
