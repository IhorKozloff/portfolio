type ProjectImage = { src: string; alt: string }

export type Project = {
  id: string
  slug: string
  title: string
  category: string
  description: string
  featured: boolean
  highlights?: readonly string[]
  technologies: readonly string[]
  image?: ProjectImage
  gallery?: readonly ProjectImage[]
  liveUrl?: string | null
  githubUrl?: string
  frontendUrl?: string
  backendUrl?: string
}
