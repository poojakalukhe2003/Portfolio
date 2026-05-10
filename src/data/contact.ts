import { profile } from './profile'

export const contactInfo = {
  email: profile.email,
  phone: profile.phone,
  github: profile.github,
  linkedin: profile.linkedin.trimEnd(),
} as const
