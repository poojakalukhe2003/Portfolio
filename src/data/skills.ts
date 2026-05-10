/** Skill groups derived from listed project tech and tooling used in those repos. */
export type SkillGroup = {
  title: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Frontend',
    items: ['React', 'TypeScript', 'Tailwind CSS', 'JavaScript'],
  },
  {
    title: 'State & real-time',
    items: ['Redux', 'Socket.IO'],
  },
  {
    title: 'Tools',
    items: ['Git', 'GitHub'],
  },
]
