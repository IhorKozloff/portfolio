import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../../types/project'
import { Badge } from '../ui/Badge'
import { Button } from '../ui/Button'

export function ProjectTechnologies({ technologies }: Pick<Project, 'technologies'>) {
  return (
    <ul aria-label="Technology stack" className="flex flex-wrap gap-1.5">
      {technologies.map((technology) => (
        <li key={technology} className="min-w-0 max-w-full">
          <Badge className="px-2! py-0.5! text-xs!">{technology}</Badge>
        </li>
      ))}
    </ul>
  )
}

function isProjectUrl(href: string | null | undefined): href is string {
  if (!href) return false

  try {
    const { protocol } = new URL(href)
    return protocol === 'https:' || protocol === 'http:'
  } catch {
    return false
  }
}

export function ProjectLinks({ title, liveUrl, githubUrl }: Pick<Project, 'title' | 'liveUrl' | 'githubUrl'>) {
  const links = [
    { label: 'Live Demo', href: liveUrl },
    { label: 'GitHub', href: githubUrl },
  ].filter((link): link is { label: string; href: string } => isProjectUrl(link.href))

  if (!links.length) return null

  return (
    <div className="mt-auto flex flex-wrap gap-2 pt-4">
      {links.map(({ label, href }) => (
        <Button key={label} href={href} variant="secondary" aria-label={`${label} for ${title}`}>
          {label}
        </Button>
      ))}
    </div>
  )
}

const actionLinkClass = 'active:brightness-90 focus-visible:outline-solid motion-safe:duration-200'
const featuredLinkClass = `gap-1.5! px-2.5! whitespace-nowrap ${actionLinkClass}`

type ProjectActionLinksProps = Pick<Project, 'title' | 'liveUrl' | 'githubUrl' | 'frontendUrl' | 'backendUrl'> & {
  compact?: boolean
}

export function ProjectActionLinks({ title, liveUrl, githubUrl, frontendUrl, backendUrl, compact = false }: ProjectActionLinksProps) {
  const iconSize = 16
  const showDisabledDemo = !compact && liveUrl === null
  const links = ([
    { label: compact ? 'Demo' : 'Live Demo', href: liveUrl, variant: 'primary' },
    { label: 'Source Code', href: githubUrl, variant: 'secondary' },
    { label: 'Frontend', href: frontendUrl, variant: 'secondary' },
    { label: 'Backend', href: backendUrl, variant: 'secondary' },
  ] as const).flatMap(({ href, ...link }) => isProjectUrl(href) ? [{ ...link, href }] : [])

  if (!links.length && !showDisabledDemo) return null

  return (
    <div className={compact ? 'mt-auto flex items-center gap-1 pt-5 @min-[288px]:gap-1.5 @min-[336px]:gap-2' : 'flex min-w-0 flex-wrap items-center gap-2'}>
      {showDisabledDemo && (
        <span title="Coming soon" className="cursor-not-allowed">
          <Button
            disabled
            aria-label={`Live Demo for ${title}`}
            aria-description="Coming soon"
            className={`${featuredLinkClass} pointer-events-none`}
          >
            <ArrowUpRight size={16} aria-hidden="true" />
            Live Demo
          </Button>
        </span>
      )}
      {links.map(({ label, href, variant }) => (
        <Button
          key={label}
          href={href}
          variant={variant}
          size={compact ? 'compact' : 'default'}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} for ${title}`}
          className={compact ? actionLinkClass : featuredLinkClass}
        >
          {variant === 'primary' ? <ArrowUpRight size={iconSize} aria-hidden="true" /> : (
            <svg width={iconSize} height={iconSize} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38l-.01-1.49c-2.23.49-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.22.82 1.22.82.71 1.22 1.87.87 2.32.66.07-.52.28-.87.51-1.07-1.78-.2-3.65-.89-3.65-3.95 0-.87.31-1.58.82-2.14-.08-.2-.36-1.02.08-2.11 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.03 2.2-.82 2.2-.82.44 1.09.16 1.91.08 2.11.51.56.82 1.27.82 2.14 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48l-.01 2.23c0 .21.15.46.55.38A8 8 0 0 0 8 0Z" />
            </svg>
          )}
          {label}
        </Button>
      ))}
    </div>
  )
}
