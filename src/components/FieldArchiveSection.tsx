import { ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { TourPhoto } from '../data/tourData'
import { useSectionProgress } from '../hooks/useSectionProgress'
import { ScrollReveal } from './ScrollReveal'

interface FieldArchiveSectionProps {
  extraPhotos: TourPhoto[]
  onOpenLightbox: (photos: TourPhoto[], index: number) => void
}

export function FieldArchiveSection({
  extraPhotos,
  onOpenLightbox,
}: FieldArchiveSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const viewportRef = useRef<HTMLDivElement | null>(null)
  const railRef = useRef<HTMLDivElement | null>(null)
  const { stickyProgress, reducedMotion } = useSectionProgress(sectionRef)
  const [maxScrollX, setMaxScrollX] = useState(0)
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true,
  )

  const totalCards = extraPhotos.length

  // Measure horizontal overflow width so vertical scroll scrubs through every card
  useEffect(() => {
    const measure = () => {
      const desktop = window.innerWidth >= 1024
      setIsDesktop(desktop)
      const viewport = viewportRef.current
      const rail = railRef.current
      if (!viewport || !rail) return
      setMaxScrollX(Math.max(0, rail.scrollWidth - viewport.clientWidth))
    }

    measure()
    const observer = new ResizeObserver(measure)
    if (viewportRef.current) observer.observe(viewportRef.current)
    if (railRef.current) observer.observe(railRef.current)
    window.addEventListener('resize', measure, { passive: true })

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [totalCards])

  // Map vertical scroll inside sticky window (0.10 -> 0.84) directly to horizontal slide
  const slideProgress = Math.min(
    1,
    Math.max(0, (stickyProgress - 0.1) / 0.74),
  )
  const exitProgress = Math.max(0, (stickyProgress - 0.86) / 0.14)
  const stickyOpacity = reducedMotion || !isDesktop ? 1 : 1 - exitProgress * 0.5
  const stickyScale = reducedMotion || !isDesktop ? 1 : 1 - exitProgress * 0.03
  const railTranslateX =
    reducedMotion || !isDesktop ? 0 : -slideProgress * maxScrollX

  const scrollRail = (direction: 'prev' | 'next') => {
    if (isDesktop && !reducedMotion && sectionRef.current) {
      const el = sectionRef.current
      const maxTravel = Math.max(1, el.offsetHeight - window.innerHeight)
      const step = 0.24
      const nextProgress =
        direction === 'next'
          ? Math.min(0.84, Math.max(0.1, stickyProgress) + step)
          : Math.max(0.1, stickyProgress - step)
      const targetY = el.offsetTop + nextProgress * maxTravel
      window.scrollTo({ top: targetY, behavior: 'smooth' })
      return
    }

    const viewport = viewportRef.current
    if (!viewport) return
    const offset = Math.round(viewport.clientWidth * 0.72)
    viewport.scrollBy({
      left: direction === 'next' ? offset : -offset,
      behavior: 'smooth',
    })
  }

  return (
    <section
      id="archive"
      ref={sectionRef}
      className={`relative z-40 border-t border-white/10 ${
        reducedMotion
          ? ''
          : 'lg:-mt-[8vh] lg:h-[235vh] lg:rounded-t-[2.25rem] lg:shadow-[0_-40px_110px_rgba(4,6,13,0.92)]'
      }`}
    >
      <div
        className={`relative overflow-x-clip bg-[#0A1324]/48 py-20 backdrop-blur-[1px] sm:py-28 ${
          reducedMotion
            ? ''
            : 'lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:items-center lg:rounded-t-[2.25rem] lg:py-20'
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(10, 19, 36, 0.52) 0%, rgba(10, 19, 36, 0.36) 50%, rgba(5, 7, 14, 0.68) 100%)',
          }}
        />
        <div
          className="relative mx-auto w-full max-w-[1440px] px-5 transition-transform duration-150 ease-out will-change-transform sm:px-10"
          style={{
            opacity: stickyOpacity,
            transform: `scale(${stickyScale})`,
          }}
        >
          <ScrollReveal>
            <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <span className="font-mono text-[11px] tracking-[0.22em] text-[#2EE6D6] uppercase">
                  GALLERY ARCHIVE // SCROLL TO EXPLORE
                </span>
                <h2 className="font-display mt-2 text-3xl font-medium tracking-[-0.03em] text-white sm:text-5xl">
                  Field Archive &amp; Extra Moments
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/65 sm:text-base">
                  Additional tour moments, group shots, and highlights captured
                  during our Davao City educational tour.
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  aria-label="Scroll gallery left"
                  onClick={() => scrollRail('prev')}
                  className="hidden h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:bg-white hover:text-[#07080D] sm:inline-flex"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Scroll gallery right"
                  onClick={() => scrollRail('next')}
                  className="hidden h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:bg-white hover:text-[#07080D] sm:inline-flex"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </ScrollReveal>

          {/* Horizontal showcase rail: scrubbed by vertical scroll on lg+, swipeable on mobile */}
          <ScrollReveal delayMs={100}>
            <div
              ref={viewportRef}
              className="no-scrollbar overflow-x-auto pb-2 lg:overflow-hidden"
            >
              <div
                ref={railRef}
                style={{
                  transform: `translate3d(${railTranslateX}px, 0, 0)`,
                }}
                className="flex snap-x snap-mandatory gap-5 will-change-transform lg:snap-none"
              >
                {extraPhotos.map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => onOpenLightbox(extraPhotos, idx)}
                    className="group relative aspect-[4/3] w-[84%] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/15 bg-[#070B14] text-left sm:w-[48%] lg:w-[42%]"
                  >
                    <img
                      src={photo.src}
                      alt={`Field archive capture ${idx + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/80" />
                    <div className="absolute top-4 right-4 left-4 flex items-center justify-between">
                      <span className="font-display text-lg font-medium text-white">
                        Archive #{String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="font-mono rounded-full border border-white/20 bg-black/50 px-2.5 py-0.5 text-[10px] text-white/80 backdrop-blur-md">
                        {photo.folder.toUpperCase()}
                      </span>
                    </div>
                    <div className="absolute right-4 bottom-4 left-4 flex items-center justify-end">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#07080D]">
                        <Expand className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Scrubbed horizontal scroll progress rail (desktop) */}
            {!reducedMotion && totalCards > 0 && (
              <div className="mt-6 hidden items-center gap-4 lg:flex">
                <span className="font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase">
                  01
                </span>
                <div className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full bg-[#2EE6D6] transition-[width] duration-75"
                    style={{ width: `${Math.max(8, slideProgress * 100)}%` }}
                  />
                </div>
                <span className="font-mono text-[10px] tracking-[0.2em] text-white/45 uppercase">
                  {String(totalCards).padStart(2, '0')}
                </span>
              </div>
            )}
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
