export interface ProjectScreenshot {
  src?: string
  alt: string
  caption?: string
}

export interface ProjectItem {
  id: string
  slug: string
  title: string
  category: string
  projectType: string
  role: string
  period?: string
  featured?: boolean
  shortSummary: string
  overview: string
  highlights?: string[]
  techStack: string[]
  thumbnail?: {
    src?: string
    alt: string
  }
  screenshots: ProjectScreenshot[]
  demoUrl?: string
  repoUrl?: string
}
