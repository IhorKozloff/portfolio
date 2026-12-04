import { CloudSun, Film, GraduationCap, Monitor, Wallet } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Project } from '../../types/project'

const projectIcons: Readonly<Partial<Record<string, LucideIcon>>> = {
  'pc-architect': Monitor,
  cursology: GraduationCap,
  wallet: Wallet,
  'movie-library': Film,
  'w-clear': CloudSun,
}

type ProjectPreviewProps = Pick<Project, 'id' | 'title' | 'image'> & {
  imageFit?: 'contain' | 'cover'
}

export function ProjectPreview({ id, title, image, imageFit = 'contain' }: ProjectPreviewProps) {
  const Icon = projectIcons[id] ?? Monitor
  const imageFitClass = imageFit === 'cover' ? 'object-cover' : 'object-contain'

  return (
    <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-border bg-background">
      {image ? (
        <img src={image.src} alt={image.alt} loading="lazy" className={`size-full ${imageFitClass}`} />
      ) : (
        <div aria-hidden="true" className="grid size-full place-content-center justify-items-center gap-3 px-4 text-center">
          <Icon size={32} className="text-accent-light" />
          <span className="text-sm font-medium text-text-secondary">{title}</span>
        </div>
      )}
    </div>
  )
}
