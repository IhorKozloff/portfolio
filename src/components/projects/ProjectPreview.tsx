import { ChevronLeft, ChevronRight, CloudSun, Film, GraduationCap, Monitor, Wallet } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useRef, useState } from 'react'
import type { Project } from '../../types/project'

const projectIcons: Readonly<Partial<Record<string, LucideIcon>>> = {
  'pc-architect': Monitor,
  cursology: GraduationCap,
  wallet: Wallet,
  'movie-library': Film,
  'w-clear': CloudSun,
}

type ProjectPreviewProps = Pick<Project, 'id' | 'title' | 'image' | 'gallery'> & {
  imageFit?: 'contain' | 'cover'
  alignControls?: boolean
  stretchViewport?: boolean
  className?: string
}

const arrowClass = 'grid size-11 cursor-pointer place-items-center rounded-md text-accent-light hover:brightness-125 focus-visible:-outline-offset-2 motion-safe:transition-[filter] motion-safe:duration-200'
const arrowIconProps = { size: 32, strokeWidth: 2, absoluteStrokeWidth: true, 'aria-hidden': true } as const

function slideTransform(position: number) {
  return `translateX(${-position * 100}%)`
}

export function ProjectPreview({
  id, title, image, gallery, imageFit = 'contain', alignControls = false, stretchViewport = false, className = '',
}: ProjectPreviewProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const trackRef = useRef<HTMLDivElement>(null)
  const currentIndex = useRef(0)
  const pendingMoves = useRef<(-1 | 1)[]>([])
  const Icon = projectIcons[id] ?? Monitor
  const slideCount = gallery?.length ?? 0
  const activeImage = gallery?.[activeIndex] ?? image
  const imageFitClass = imageFit === 'cover' ? 'object-cover' : 'object-contain'
  const viewportClass = stretchViewport ? 'bg-surface lg:aspect-auto lg:self-stretch' : 'bg-background'
  const slides = gallery && slideCount > 1
    ? [gallery[slideCount - 1], ...gallery, gallery[0]]
    : []

  async function moveSlide(direction: -1 | 1) {
    const track = trackRef.current
    if (!track) return

    const queue = pendingMoves.current
    queue.push(direction)
    if (queue.length > 1) return

    try {
      while (queue.length && trackRef.current === track) {
        const position = currentIndex.current + 1
        const destination = position + queue[0]
        const nextIndex = (destination - 1 + slideCount) % slideCount
        const images = track.querySelectorAll('img')

        const visiblePositions = new Set([position, destination, nextIndex + 1])
        await Promise.all(
          Array.from(visiblePositions, (index) => images[index].decode().catch(() => {})),
        )
        if (trackRef.current !== track) return

        const animation = window.matchMedia('(prefers-reduced-motion: reduce)').matches
          ? undefined
          : track.animate(
            [{ transform: slideTransform(0) }, { transform: slideTransform(destination - position) }],
            { duration: 450, easing: 'ease-in-out', fill: 'forwards' },
          )
        if (animation) await animation.finished

        // Anchor the settled image to the viewport in layout before dropping the transform.
        track.style.setProperty('--gallery-offset', `${(nextIndex + 1) * 100}%`)
        animation?.cancel()

        if (trackRef.current !== track) return
        currentIndex.current = nextIndex
        setActiveIndex(nextIndex)
        queue.shift()
      }
    } finally {
      queue.length = 0
    }
  }

  return (
    <div className={`w-full ${className}`}>
      <div className={`aspect-[16/10] w-full self-center overflow-hidden rounded-lg border border-border ${viewportClass}`}>
        {slides.length > 0 ? (
          <div ref={trackRef} className="relative size-full">
            {slides.map((slide, position) => (
              <img
                key={`${position}-${slide.src}`}
                src={slide.src}
                alt={position === activeIndex + 1 ? slide.alt : ''}
                aria-hidden={position !== activeIndex + 1}
                fetchPriority={position === 1 ? 'auto' : 'low'}
                decoding="async"
                className={`absolute top-0 size-full ${imageFitClass}`}
                style={{ left: `calc(${position * 100}% - var(--gallery-offset, 100%))` }}
              />
            ))}
          </div>
        ) : activeImage ? (
          <img src={activeImage.src} alt={activeImage.alt} loading="lazy" className={`size-full ${imageFitClass}`} />
        ) : (
          <div aria-hidden="true" className="grid size-full place-content-center justify-items-center gap-3 px-4 text-center">
            <Icon size={32} className="text-accent-light" />
            <span className="text-sm font-medium text-text-secondary">{title}</span>
          </div>
        )}
      </div>
      {slideCount > 1 && (
        <div className={`mt-2 flex items-center justify-center gap-3.5 ${alignControls ? 'md:mt-0 md:self-center' : ''}`} role="group" aria-label={`${title} gallery controls`}>
          <button type="button" aria-label={`Previous ${title} screenshot`} className={arrowClass} onClick={() => moveSlide(-1)}>
            <ChevronLeft {...arrowIconProps} />
          </button>
          <div aria-hidden="true" className="h-[3px] w-[104px] overflow-hidden rounded-full bg-border">
            <div
              className="h-full rounded-full bg-accent-light motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-in-out"
              style={{ width: `${100 / slideCount}%`, transform: `translateX(${activeIndex * 100}%)` }}
            />
          </div>
          <button type="button" aria-label={`Next ${title} screenshot`} className={arrowClass} onClick={() => moveSlide(1)}>
            <ChevronRight {...arrowIconProps} />
          </button>
          <span role="status" className="sr-only">{title} screenshot {activeIndex + 1} of {slideCount}. {activeImage?.alt}</span>
        </div>
      )}
    </div>
  )
}
