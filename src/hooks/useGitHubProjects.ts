import { useCallback, useEffect, useState } from 'react'
import { projects as curatedProjects, type Project, type ProjectCategory } from '../data/projects'

const GITHUB_USER = 'poojakalukhe2003'
const CACHE_KEY = 'portfolio-github-repos-v3'
const CACHE_TTL_MS = 10 * 60 * 1000

/** Legacy/utility repos excluded unless explicitly promoted via a `portfolio` GitHub topic. */
const LEGACY_EXCLUDED_REPOS = new Set([
  'portfolio',
  'poojakalukhe2003',
  'take-home-assignment-the-untested-api',
  'grey-scientific-frontend-assignment',
  'student-registration-form',
  'auto-botwa-landing',
  'shopco-mobile-theme',
  'music-player',
  'gym-management-system',
  'kilangi-frontend',
])

const PACKAGE_MAP: [string, string][] = [
  ['next', 'Next.js'],
  ['react', 'React'],
  ['typescript', 'TypeScript'],
  ['tailwindcss', 'Tailwind CSS'],
  ['@tailwindcss/vite', 'Tailwind CSS'],
  ['@tailwindcss/turbopack', 'Tailwind CSS'],
  ['framer-motion', 'Framer Motion'],
  ['motion', 'Framer Motion'],
  ['@reduxjs/toolkit', 'Redux Toolkit'],
  ['redux', 'Redux'],
  ['zustand', 'Zustand'],
  ['recharts', 'Recharts'],
  ['primereact', 'PrimeReact'],
  ['socket.io', 'Socket.IO'],
  ['socket.io-client', 'Socket.IO'],
  ['express', 'Express'],
  ['prisma', 'Prisma'],
  ['@prisma/client', 'Prisma'],
  ['mongoose', 'MongoDB'],
  ['mongodb', 'MongoDB'],
  ['mysql2', 'MySQL'],
  ['pg', 'PostgreSQL'],
  ['axios', 'Axios'],
  ['zod', 'Zod'],
  ['vitest', 'Vitest'],
  ['jspdf', 'jsPDF'],
  ['bootstrap', 'Bootstrap'],
  ['vite', 'Vite'],
]

const FULLSTACK_REGEX =
  /\b(fullstack|full-stack|backend|back-end|express|django|python|java|jsp|servlets|mysql|postgresql|mongodb|prisma|socket\.io|jwt|rest api)\b/i

type GitHubRepo = {
  name: string
  default_branch?: string
  description: string | null
  html_url: string
  homepage: string | null
  language: string | null
  topics?: string[]
  fork: boolean
  archived?: boolean
  updated_at: string
}

type RepoEnrichment = {
  stack: string[]
  readmeDescription: string
  readmeHighlights: string[]
  readmeLiveUrl: string
}

function formatRepoTitle(name: string): string {
  return name
    .split(/[-_]+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

function inferCategory(haystack: string): ProjectCategory {
  return FULLSTACK_REGEX.test(haystack) ? 'fullstack' : 'frontend'
}

function stripMarkdown(text: string): string {
  return text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/[*_~]+/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function parseReadme(md: string): { description: string; highlights: string[]; liveUrl: string } {
  const liveMatch = md.match(/https:\/\/[a-z0-9-]+\.vercel\.app[^\s)"'>]*/i)
  const liveUrl = liveMatch ? liveMatch[0].replace(/\/$/, '') : ''

  const lines = md.split(/\r?\n/)
  let inCode = false
  const paragraphs: string[] = []
  const bullets: string[] = []

  for (const raw of lines) {
    const line = raw.trim()
    if (line.startsWith('```')) {
      inCode = !inCode
      continue
    }
    if (inCode || !line) continue
    if (line.startsWith('#') || line.startsWith('---') || line.startsWith('![') || line.startsWith('<')) continue

    const clean = stripMarkdown(line)
    if (!clean) continue
    // Skip generic boilerplate & setup lines
    if (
      /bootstrapped with create-next-app|getting started|open http:\/\/localhost|npm run dev|live demo:|repository:/i.test(
        clean,
      )
    ) {
      continue
    }

    if (/^([-*•✅✔]|\d+\.)\s+/.test(line)) {
      const bullet = clean.replace(/^([-*•✅✔]|\d+\.)\s+/, '').trim()
      if (bullet.length >= 18 && bullets.length < 3) bullets.push(bullet)
      continue
    }

    if (clean.length >= 30 && paragraphs.length < 2) {
      paragraphs.push(clean)
    }
  }

  let description = paragraphs[0] ?? ''
  if (description.length > 165) {
    description = `${description.slice(0, 162).trimEnd()}…`
  }

  return { description, highlights: bullets, liveUrl }
}

function extractStackFromDeps(deps: Set<string>, fallbackLang: string | null): string[] {
  const stack = new Set<string>()
  for (const [pkg, label] of PACKAGE_MAP) {
    if (deps.has(pkg)) stack.add(label)
  }
  if (fallbackLang && !stack.has(fallbackLang)) {
    if (fallbackLang !== 'TypeScript' || !stack.has('TypeScript')) {
      stack.add(fallbackLang)
    }
  }
  return Array.from(stack).slice(0, 6)
}

async function fetchTextSafe(url: string): Promise<string | null> {
  try {
    const res = await fetch(url)
    if (!res.ok) return null
    return await res.text()
  } catch {
    return null
  }
}

async function enrichRepo(repo: GitHubRepo): Promise<RepoEnrichment> {
  const branch = repo.default_branch || 'main'
  const baseRaw = `https://raw.githubusercontent.com/${GITHUB_USER}/${repo.name}/${branch}`

  const [readmeRaw, rootPkgRaw, fePkgRaw, bePkgRaw] = await Promise.all([
    fetchTextSafe(`${baseRaw}/README.md`),
    fetchTextSafe(`${baseRaw}/package.json`),
    fetchTextSafe(`${baseRaw}/frontend/package.json`),
    fetchTextSafe(`${baseRaw}/backend/package.json`),
  ])

  const deps = new Set<string>()
  for (const pkgRaw of [rootPkgRaw, fePkgRaw, bePkgRaw]) {
    if (!pkgRaw) continue
    try {
      const pkg = JSON.parse(pkgRaw) as {
        dependencies?: Record<string, string>
        devDependencies?: Record<string, string>
      }
      for (const k of Object.keys(pkg.dependencies ?? {})) deps.add(k)
      for (const k of Object.keys(pkg.devDependencies ?? {})) deps.add(k)
    } catch {
      /* ignore malformed package.json */
    }
  }

  const stack = extractStackFromDeps(deps, repo.language)
  for (const topic of repo.topics ?? []) {
    if (topic.toLowerCase() === 'portfolio') continue
    const formatted = topic.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())
    if (!stack.includes(formatted) && stack.length < 6) stack.push(formatted)
  }

  const parsedReadme = readmeRaw ? parseReadme(readmeRaw) : { description: '', highlights: [], liveUrl: '' }

  return {
    stack: stack.length > 0 ? stack : ['Web'],
    readmeDescription: parsedReadme.description,
    readmeHighlights: parsedReadme.highlights,
    readmeLiveUrl: parsedReadme.liveUrl,
  }
}

function mergeGitHubRepos(repos: GitHubRepo[], enrichments: Record<string, RepoEnrichment>): Project[] {
  const bySlug = new Map<string, GitHubRepo>()
  for (const repo of repos) {
    if (repo.fork || repo.archived) continue
    bySlug.set(repo.html_url.toLowerCase(), repo)
  }

  const mergedCurated = curatedProjects.map((project) => {
    const remote = bySlug.get(project.github.toLowerCase())
    if (!remote) return project
    const remoteLive = remote.homepage?.trim() ?? ''
    return {
      ...project,
      live: project.live || remoteLive,
    }
  })

  const curatedUrls = new Set(curatedProjects.map((p) => p.github.toLowerCase()))

  const autoDiscovered: Project[] = repos
    .filter((repo) => {
      if (repo.fork || repo.archived) return false
      if (curatedUrls.has(repo.html_url.toLowerCase())) return false
      const lower = repo.name.toLowerCase()
      const hasPortfolioTopic = (repo.topics ?? []).some((t) => t.toLowerCase() === 'portfolio')
      if (LEGACY_EXCLUDED_REPOS.has(lower) && !hasPortfolioTopic) return false
      return true
    })
    .map((repo) => {
      const extra = enrichments[repo.name]
      const stack = extra?.stack ?? (repo.language ? [repo.language] : ['Web'])
      const liveUrl = repo.homepage?.trim() || extra?.readmeLiveUrl || ''
      const desc =
        repo.description?.trim() ||
        extra?.readmeDescription ||
        `Built with ${stack.slice(0, 4).join(', ')} and published on GitHub.`

      const highlights =
        extra && extra.readmeHighlights.length > 0
          ? extra.readmeHighlights
          : [
              desc,
              `Implemented using ${stack.join(', ')}.`,
              liveUrl
                ? `Deployed live at ${liveUrl}.`
                : 'Source code and documentation hosted on GitHub.',
            ]

      const categoryHaystack = [repo.name, desc, ...stack, ...(repo.topics ?? [])].join(' ')

      return {
        id: `gh-${repo.name.toLowerCase()}`,
        title: formatRepoTitle(repo.name),
        category: inferCategory(categoryHaystack),
        description: desc,
        highlights,
        stack,
        github: repo.html_url,
        live: liveUrl,
        autoSynced: true,
      }
    })

  return [...mergedCurated, ...autoDiscovered]
}

export function useGitHubProjects() {
  const [projects, setProjects] = useState<Project[]>(curatedProjects)
  const [syncing, setSyncing] = useState(false)
  const [syncedCount, setSyncedCount] = useState(0)

  const syncFromGitHub = useCallback(async (force = false) => {
    if (!force) {
      try {
        const cached = sessionStorage.getItem(CACHE_KEY)
        if (cached) {
          const parsed = JSON.parse(cached) as {
            ts: number
            repos: GitHubRepo[]
            enrichments: Record<string, RepoEnrichment>
          }
          if (Date.now() - parsed.ts < CACHE_TTL_MS && Array.isArray(parsed.repos)) {
            const merged = mergeGitHubRepos(parsed.repos, parsed.enrichments ?? {})
            setProjects(merged)
            setSyncedCount(Math.max(0, merged.length - curatedProjects.length))
            return
          }
        }
      } catch {
        /* ignore cache errors */
      }
    }

    setSyncing(true)
    try {
      const res = await fetch(
        `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=30`,
        { headers: { Accept: 'application/vnd.github+json' } },
      )
      if (!res.ok) return
      const repos = (await res.json()) as GitHubRepo[]
      if (!Array.isArray(repos)) return

      const curatedUrls = new Set(curatedProjects.map((p) => p.github.toLowerCase()))
      const toEnrich = repos.filter((repo) => {
        if (repo.fork || repo.archived) return false
        if (curatedUrls.has(repo.html_url.toLowerCase())) return false
        const lower = repo.name.toLowerCase()
        const hasPortfolioTopic = (repo.topics ?? []).some((t) => t.toLowerCase() === 'portfolio')
        return !(LEGACY_EXCLUDED_REPOS.has(lower) && !hasPortfolioTopic)
      })

      const enrichEntries = await Promise.all(
        toEnrich.map(async (repo) => [repo.name, await enrichRepo(repo)] as const),
      )
      const enrichments = Object.fromEntries(enrichEntries)

      try {
        sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), repos, enrichments }))
      } catch {
        /* ignore storage quota errors */
      }

      const merged = mergeGitHubRepos(repos, enrichments)
      setProjects(merged)
      setSyncedCount(Math.max(0, merged.length - curatedProjects.length))
    } catch {
      /* keep curatedProjects fallback silently */
    } finally {
      setSyncing(false)
    }
  }, [])

  useEffect(() => {
    void syncFromGitHub(false)
  }, [syncFromGitHub])

  return { projects, syncing, syncedCount, refresh: () => void syncFromGitHub(true) }
}
