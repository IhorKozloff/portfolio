import type { Project } from '../../types/project'
import { FeaturedProjectLinks, ProjectLinks, ProjectTechnologies } from './ProjectMetadata'
import { ProjectPreview } from './ProjectPreview'

type FeaturedProjectCardProps = {
  project: Project
  previewOnRight: boolean
}

export function FeaturedProjectCard({ project, previewOnRight }: FeaturedProjectCardProps) {
  const { id, slug, title, category, description, highlights, technologies } = project
  const headingId = `project-${slug}`
  const hasRepositoryLinks = Boolean(project.githubUrl || project.frontendUrl || project.backendUrl)
  const stretchPreview = id === 'cursology'
  const detailsColumn = previewOnRight ? 'md:col-start-1' : 'md:col-start-2'

  return (
    <article
      aria-labelledby={headingId}
      className={`grid min-w-0 items-center gap-5 rounded-card border border-border bg-surface/75 p-4 shadow-card sm:gap-6 sm:p-6 md:grid-cols-2 md:grid-rows-[auto_auto] lg:gap-x-8 lg:p-8 ${hasRepositoryLinks ? 'md:gap-y-4.5' : 'md:gap-y-0'}`}
    >
      <ProjectPreview
        {...project}
        imageFit={stretchPreview ? 'contain' : 'cover'}
        alignControls={hasRepositoryLinks}
        stretchViewport={stretchPreview}
        className={`min-w-0 md:row-span-2 md:row-start-1 md:grid md:grid-rows-subgrid md:self-stretch ${previewOnRight ? 'md:col-start-2' : 'md:col-start-1'}`}
      />
      <div className={`grid min-w-0 gap-3 md:row-start-1 ${detailsColumn} ${hasRepositoryLinks ? 'md:self-end' : ''} ${stretchPreview ? 'lg:self-stretch lg:pb-2.5' : ''}`}>
        <div>
          <p className="mb-2 text-xs font-semibold tracking-widest text-accent-light">FEATURED PROJECT</p>
          <h3 id={headingId} className="text-2xl font-semibold tracking-tight lg:text-3xl">{title}</h3>
          <p className="mt-1 text-sm font-medium text-accent-light">{category}</p>
        </div>
        <p className="leading-relaxed text-text-secondary">{description}</p>
        {highlights?.length ? (
          <ul className="list-disc space-y-0.5 pl-5 text-sm leading-normal text-text-secondary marker:text-accent-light">
            {highlights.map((item) => <li key={item}>{item}</li>)}
          </ul>
        ) : null}
        <ProjectTechnologies technologies={technologies} />
        {!hasRepositoryLinks && <ProjectLinks {...project} />}
      </div>
      {hasRepositoryLinks && (
        <div className={`mt-2.5 sm:mt-3 md:row-start-2 md:mt-0 md:self-center ${detailsColumn}`}>
          <FeaturedProjectLinks {...project} />
        </div>
      )}
    </article>
  )
}
