export type Project = {
  id: string
  title: string
  description: string
  image: string
  stack: string[]
  github: string
  live: string
  highlight?: boolean
}

export const projects: Project[] = [
  {
    id: 'task-manager',
    title: 'Collaborative Task Manager',
    description: 'Real-time task manager with CRUD operations and live updates using Socket.IO',
    image: '/projects/collaborative-task-manager.jpeg',
    stack: ['React', 'TypeScript', 'Tailwind', 'Socket.IO'],
    github: 'https://github.com/poojakalukhe2003/collaborative-task-manager',
    live: '',
    highlight: true,
  },
  {
    id: 'finance-dashboard',
    title: 'Finance Dashboard',
    description: 'Interactive dashboard for financial tracking with clean UI',
    image: '/projects/finance-dashboard.jpeg',
    stack: ['React', 'TypeScript'],
    github: 'https://github.com/poojakalukhe2003/Finance-Dashboard',
    live: '',
  },
  {
    id: 'redux-crud',
    title: 'Redux CRUD Dashboard',
    description: 'CRUD dashboard using Redux for state management',
    image: '/projects/redux-dashboard.jpeg',
    stack: ['React', 'Redux', 'JavaScript'],
    github: 'https://github.com/poojakalukhe2003/redux-crud-dashboard',
    live: '',
  },
]

export function hasLiveUrl(live: string): boolean {
  return Boolean(live?.trim())
}
