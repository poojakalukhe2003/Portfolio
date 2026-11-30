export type ExperienceItem = {
  company: string
  role: string
  type: 'Apprenticeship' | 'Internship' | 'Experience'
  duration: string
  location?: string
  stack: string[]
  points: string[]
}

export const experience: ExperienceItem[] = [
  {
    company: 'thinkbridge',
    role: 'Apprentice Software Engineer',
    type: 'Apprenticeship',
    duration: 'Jan 2026 – Mar 2026 · 3 mos',
    location: 'Pune, India · On-site',
    stack: ['Software Engineering', 'TypeScript', 'React', 'SQL'],
    points: [
      'Completed an on-site Software Engineering Apprenticeship in Pune contributing to engineering workflows and product quality.',
      'Applied frontend and full-stack software development practices in a structured agile engineering team.',
    ],
  },
  {
    company: 'Ghackk Technologies',
    role: 'Frontend Developer',
    type: 'Internship',
    duration: 'Oct 2025 – Mar 2026 · 6 mos',
    stack: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Figma'],
    points: [
      'Built responsive frontend applications for 5+ pages using React.js, Next.js, TypeScript, and Tailwind CSS.',
      'Converted 12+ Figma screens into reusable UI components, reducing redesign effort.',
      'Applied modern frontend standards to ensure clean, scalable, and maintainable UI code.',
    ],
  },
  {
    company: 'AjSpire Private Limited',
    role: 'Frontend Developer',
    type: 'Internship',
    duration: 'Dec 2024 – Sep 2025 · 10 mos',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'React', 'SQL'],
    points: [
      'Developed responsive web pages using HTML, CSS, JavaScript, and React for client projects.',
      'Integrated frontend modules with SQL databases to support CRUD-based workflows across multiple application features.',
      'Optimized component structure to improve UI performance and code readability.',
    ],
  },
  {
    company: 'Unified Mentor Private Limited',
    role: 'Web Developer',
    type: 'Internship',
    duration: 'Jul 2024 – Aug 2024 · 2 mos',
    location: 'Pune, India',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    points: [
      'Built responsive web interfaces and interactive frontend features during a 2-month web development internship.',
    ],
  },
]

export type EarlierInternship = {
  company: string
  role: string
  duration: string
  mode?: string
}

export const earlierInternships: EarlierInternship[] = [
  {
    company: 'Internship Studio',
    role: 'Website Design & Development Intern',
    duration: 'Apr 2024 – May 2024 · 2 mos',
    mode: 'Remote',
  },
  {
    company: 'Intrainz',
    role: 'Web Developer Intern',
    duration: 'Sep 2023 – Nov 2023 · 3 mos',
  },
  {
    company: 'Intern Crowd LLP',
    role: 'Web Developer Intern',
    duration: 'Apr 2023 – May 2023 · 2 mos',
    mode: 'Pune, India',
  },
]
