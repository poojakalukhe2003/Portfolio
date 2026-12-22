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
  live: string
  highlight?: boolean
  autoSynced?: boolean
}

export const projects: Project[] = [
  {
    id: 'task-manager',
    title: 'Collaborative Task Manager',
    category: 'fullstack',
    description:
      'Full-stack collaborative task management app built with React, TypeScript, Node.js, Express, Prisma, PostgreSQL, and Socket.IO.',
    highlights: [
      'Built real-time multi-user task collaboration with live status synchronization via Socket.IO.',
      'Implemented RESTful backend APIs using Node.js, Express, TypeScript, Prisma, and PostgreSQL.',
      'Crafted a responsive React + Tailwind CSS + Framer Motion UI with Axios API integration.',
    ],
    image: '/projects/collaborative-task-manager.jpeg',
    stack: ['React', 'TypeScript', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Socket.IO'],
    github: 'https://github.com/poojakalukhe2003/collaborative-task-manager',
    live: '',
    highlight: true,
  },
  {
    id: 'shopease',
    title: 'ShopEase — Full-Stack E-Commerce Platform',
    category: 'fullstack',
    description:
      'Responsive full-stack MERN e-commerce platform built with React, Bootstrap, Node.js, Express, MongoDB, and JWT authentication.',
    highlights: [
      'Built product catalog with category quick-pills, search, sorting, wishlist toggling, and a Quick-View product modal.',
      'Implemented persistent localStorage cart & checkout drafts, server-verified order pricing, and JWT + bcrypt role-based auth.',
      'Created an Admin Dashboard with customer search, revenue metrics, and live order fulfillment status updates.',
    ],
    stack: ['React', 'Bootstrap', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    github: 'https://github.com/poojakalukhe2003/E-Commerce-web',
    live: 'https://frontend-main-sage.vercel.app',
  },
  {
    id: 'orbithire',
    title: 'OrbitHire — Job Application Command Center',
    category: 'frontend',
    description:
      'Modern, responsive job application tracker dashboard built with Next.js App Router, React 19, TypeScript, Tailwind CSS, and Framer Motion.',
    highlights: [
      'Designed an interactive job application command center replacing static spreadsheets.',
      'Built with Next.js App Router, React 19, strict TypeScript, and smooth Framer Motion transitions.',
      'Deployed live on Vercel for fast desktop and mobile access.',
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    github: 'https://github.com/poojakalukhe2003/OrbitHire',
    live: 'https://orbit-hire-ten.vercel.app',
  },
  {
    id: 'sushant-mobile',
    title: 'Sushant Mobile — Bilingual Storefront & Control Desk',
    category: 'frontend',
    description:
      'Responsive bilingual (Marathi / English) storefront and PIN-protected Owner Control Desk with light/dark themes and PDF invoice generation.',
    highlights: [
      'Built a bilingual Marathi & English customer storefront for Sushant Mobile with custom branding.',
      'Implemented a PIN-protected Owner Control Desk and PDF export workflows using jsPDF.',
      'Styled with Tailwind CSS, React, and TypeScript supporting both light and dark themes.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite', 'jsPDF'],
    github: 'https://github.com/poojakalukhe2003/sushant-mobile',
    live: 'https://sushant-mobile.vercel.app',
  },
  {
    id: 'looply',
    title: 'Looply — Customer Feedback SaaS',
    category: 'frontend',
    description:
      'Responsive customer feedback management SaaS platform concept helping teams collect feedback, explore insights, and visualize sentiment.',
    highlights: [
      'Built a responsive SaaS landing experience with Framer Motion animations and Recharts visuals.',
      'Structured modular React + TypeScript components styled with Tailwind CSS.',
      'Deployed live on Vercel for instant desktop and mobile preview.',
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Recharts'],
    github: 'https://github.com/poojakalukhe2003/looply',
    live: 'https://looply-kappa.vercel.app',
  },
  {
    id: 'finance-dashboard',
    title: 'Finance Dashboard',
    category: 'frontend',
    description:
      'Production-style personal finance dashboard built with React, TypeScript, Zustand, Recharts, Tailwind CSS, and role-based permissions.',
    highlights: [
      'Architected strict TypeScript models, role-based permission checks, and an async mock API layer.',
      'Visualized financial metrics with Recharts and smooth Framer Motion transitions.',
      'Included unit tests with Vitest and deployed live on Vercel.',
    ],
    image: '/projects/finance-dashboard.jpeg',
    stack: ['React', 'TypeScript', 'Zustand', 'Recharts', 'Tailwind CSS', 'Vitest'],
    github: 'https://github.com/poojakalukhe2003/Finance-Dashboard',
    live: 'https://finance-dashboard-gold-kappa.vercel.app',
  },
  {
    id: 'redux-crud',
    title: 'Redux CRUD Dashboard',
    category: 'frontend',
    description:
      'React dashboard fetching public REST API data and performing full Create, Read, Update, and Delete workflows via Redux Toolkit.',
    highlights: [
      'Centralized async API fetching and CRUD state transitions using Redux Toolkit and Axios.',
      'Built modal-based add/edit forms, record deletion, and 10-record dashboard pagination.',
    ],
    image: '/projects/redux-dashboard.jpeg',
    stack: ['React', 'Redux Toolkit', 'JavaScript', 'Axios'],
    github: 'https://github.com/poojakalukhe2003/redux-crud-dashboard',
    live: '',
  },
  {
    id: 'auto-botwa',
    title: 'Auto-BotWA Frontend',
    category: 'frontend',
    description:
      'Responsive Next.js and Tailwind CSS frontend interface for the Auto-BotWA web application deployed on Vercel.',
    highlights: [
      'Built clean multi-section UI workflows with Next.js, React, and Tailwind CSS.',
      'Deployed live on Vercel for responsive desktop and mobile access.',
    ],
    stack: ['Next.js', 'React', 'JavaScript', 'Tailwind CSS'],
    github: 'https://github.com/poojakalukhe2003/auto-botwa-frontend',
    live: 'https://auto-botwa-frontend.vercel.app',
  },
  {
    id: 'artwork-datatable',
    title: 'React Artwork Datatable',
    category: 'frontend',
    description:
      'Artwork explorer integrating the Art Institute of Chicago API with server-side pagination and persistent row selection using PrimeReact.',
    highlights: [
      'Fetched paginated artwork records on demand from the Art Institute of Chicago public API via Axios.',
      'Built server-side pagination and persistent row selection with PrimeReact DataTable, TypeScript, and Tailwind CSS.',
    ],
    stack: ['React', 'TypeScript', 'PrimeReact', 'Tailwind CSS', 'Axios'],
    github: 'https://github.com/poojakalukhe2003/react-artwork-datatable',
    live: '',
  },
  {
    id: 'django-rest-api',
    title: 'Django REST API Demo',
    category: 'fullstack',
    description:
      'Clean, scalable Django REST Framework backend demonstrating RESTful CRUD APIs, third-party API integration, and database-driven reporting.',
    highlights: [
      'Built RESTful CRUD endpoints following Django REST Framework best practices.',
      'Integrated third-party APIs and PostgreSQL-ready database-driven reporting.',
    ],
    stack: ['Python', 'Django REST', 'PostgreSQL', 'REST API'],
    github: 'https://github.com/poojakalukhe2003/django-rest-api-demo',
    live: '',
  },
]

export function hasLiveUrl(live: string): boolean {
  return Boolean(live?.trim())
}
