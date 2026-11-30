/** Single source of truth — portfolio identity, education, certifications, and links. */
export const profile = {
  name: 'Pooja Kalukhe',
  fullName: 'Pooja Anandrao Kalukhe',
  title: 'Frontend Developer | React.js • Next.js • TypeScript • Tailwind CSS',
  roleBadge: 'Open to Frontend & Software Developer Roles · Pune, IN',
  summary:
    'Frontend Developer with hands-on experience building responsive, performance-optimized web applications using React, Next.js, TypeScript, and Tailwind CSS—specializing in clean reusable components and REST API / SQL integrations.',
  location: 'Pune, India',
  email: 'kalukhepooja85@gmail.com',
  phone: '+91 7887500404',
  github: 'https://github.com/poojakalukhe2003',
  linkedin: 'https://www.linkedin.com/in/poojakalukhe--08m19ba/',
  resume: '/resume.pdf',
} as const

export const developerMetrics = [
  { label: 'B.E. CGPA', value: '8.73 / 10', detail: 'AI & Data Science' },
  { label: 'Figma → Code', value: '12+ Screens', detail: 'Reusable UI systems' },
  { label: 'GitHub Repos', value: '16 Public', detail: 'TypeScript, React & APIs' },
  { label: 'Experience', value: 'thinkbridge', detail: '+ Ghackk & AjSpire' },
] as const

export const education = [
  {
    degree: 'B.E. in Artificial Intelligence and Data Science',
    institution: 'D. Y. Patil College of Engineering, Akurdi, Pune',
    period: '2020 – 2024',
    score: 'CGPA: 8.73 / 10',
  },
  {
    degree: 'HSC Science',
    institution: 'Abhinav International College, Baramati',
    period: '2019 – 2020',
    score: '67.23%',
  },
] as const

export const certifications = [
  {
    title: 'The Complete 2024 Web Development Bootcamp',
    issuer: 'Udemy',
  },
  {
    title: 'The Complete SQL Bootcamp: Go from Zero to Hero',
    issuer: 'Udemy',
  },
  {
    title: 'Google Data Analytics',
    issuer: 'Coursera',
  },
] as const
