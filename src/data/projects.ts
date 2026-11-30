import { profile } from './profile'

export type ProjectCategory = 'frontend' | 'fullstack'

export type Project = {
  id: string
  title: string
  category: ProjectCategory
  description: string
  highlights: string[]
  image?: string
  stack: string[]
  github: string
  githubLabel?: string
  live: string
  highlight?: boolean
}

export const projects: Project[] = [
  {
    id: 'task-manager',
    title: 'Collaborative Task Manager',
    category: 'fullstack',
    description: 'Real-time task manager with CRUD operations and live multi-user updates using Socket.IO.',
    highlights: [
      'Built a real-time collaborative task management application using React and TypeScript.',
      'Implemented task CRUD operations, filtering, sorting, and live status updates.',
      'Integrated Socket.IO to enable live updates across connected users with responsive UI.',
    ],
    image: '/projects/collaborative-task-manager.jpeg',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Socket.IO'],
    github: 'https://github.com/poojakalukhe2003/collaborative-task-manager',
    live: '',
    highlight: true,
  },
  {
    id: 'looply',
    title: 'Looply — Customer Feedback SaaS',
    category: 'frontend',
    description:
      'Responsive customer feedback SaaS landing page crafted with React, TypeScript, and Tailwind CSS.',
    highlights: [
      'Built a clean, high-converting SaaS landing page layout with responsive breakpoints.',
      'Implemented modular React + TypeScript sections with crisp Tailwind CSS styling.',
      'Deployed live on Vercel for instant desktop and mobile access.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    github: 'https://github.com/poojakalukhe2003/looply',
    live: 'https://looply-kappa.vercel.app',
  },
  {
    id: 'finance-dashboard',
    title: 'Finance Dashboard',
    category: 'frontend',
    description: 'Interactive financial tracking dashboard focused on clear data hierarchy and responsive views.',
    highlights: [
      'Designed clear visual summaries for transactions, categories, and financial tracking.',
      'Built modular TypeScript + React UI components for predictable state and responsive layout.',
      'Deployed live on Vercel with fast client-side rendering.',
    ],
    image: '/projects/finance-dashboard.jpeg',
    stack: ['React', 'TypeScript'],
    github: 'https://github.com/poojakalukhe2003/Finance-Dashboard',
    live: 'https://finance-dashboard-gold-kappa.vercel.app',
  },
  {
    id: 'redux-crud',
    title: 'Redux CRUD Dashboard',
    category: 'frontend',
    description: 'Predictable state-driven CRUD dashboard powered by Redux slices and clean table workflows.',
    highlights: [
      'Centralized create, read, update, and delete state transitions with Redux.',
      'Kept UI responsive and predictable across modal and form interactions.',
    ],
    image: '/projects/redux-dashboard.jpeg',
    stack: ['React', 'Redux', 'JavaScript'],
    github: 'https://github.com/poojakalukhe2003/redux-crud-dashboard',
    live: '',
  },
  {
    id: 'auto-botwa',
    title: 'Auto-BotWA Frontend',
    category: 'frontend',
    description: 'Responsive automation web interface and landing experience deployed on Vercel.',
    highlights: [
      'Built clean multi-section frontend workflows using modern JavaScript and responsive layout patterns.',
      'Deployed both application frontend and product landing pages on Vercel.',
    ],
    stack: ['React', 'JavaScript', 'Tailwind CSS'],
    github: 'https://github.com/poojakalukhe2003/auto-botwa-frontend',
    live: 'https://auto-botwa-frontend.vercel.app',
  },
  {
    id: 'ecommerce-platform',
    title: 'E-Commerce Website Development',
    category: 'fullstack',
    description:
      'Responsive e-commerce web application with authentication, product catalog, and persistent cart flows.',
    highlights: [
      'Built responsive storefront views, user authentication, product listings, and interactive cart flows.',
      'Implemented persistent cart state and client-side form validation using browser storage.',
      'Connected React + Bootstrap UI to Node.js and MongoDB backend endpoints.',
    ],
    stack: ['React', 'JavaScript', 'Bootstrap', 'Node.js', 'MongoDB'],
    github: `${profile.github}?tab=repositories`,
    githubLabel: 'View GitHub ↗',
    live: '',
  },
  {
    id: 'housing-society',
    title: 'Housing Society Management System',
    category: 'fullstack',
    description:
      'Full-stack society operations portal with login, maintenance tracking, and member management.',
    highlights: [
      'Built frontend interfaces and integrated a MySQL database for core society modules.',
      'Designed structured UI workflows for login, maintenance billing tracking, and member management.',
      'Implemented server-side request handling using Java, JSP, and Servlets.',
    ],
    stack: ['Java', 'JSP', 'Servlets', 'MySQL'],
    github: `${profile.github}?tab=repositories`,
    githubLabel: 'View GitHub ↗',
    live: '',
  },
]

export function hasLiveUrl(live: string): boolean {
  return Boolean(live?.trim())
}
