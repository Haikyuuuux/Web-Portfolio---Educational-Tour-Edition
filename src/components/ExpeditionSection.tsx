import { Expand, ExternalLink, ImagePlus, Plus } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { CompanyVisit, TourPhoto } from '../data/tourData'
import { UNIVERSE_BG_PHOTO } from '../data/tourData'
import { useSectionProgress } from '../hooks/useSectionProgress'
import { ScrollReveal } from './ScrollReveal'

interface ExpeditionSectionProps {
  visits: CompanyVisit[]
  activeVisitId: CompanyVisit['id']
  onActiveVisitChange: (visitId: CompanyVisit['id']) => void
  localCompanyPhotos: Record<string, TourPhoto[]>
  onAddLocalCompanyPhotos: (companyId: CompanyVisit['id'], files: FileList) => void
  onOpenLightbox: (photos: TourPhoto[], index: number) => void
}

export function ExpeditionSection({
  visits,
  activeVisitId,
  onActiveVisitChange,
  localCompanyPhotos,
  onAddLocalCompanyPhotos,
  onOpenLightbox,
}: ExpeditionSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const chapterRefs = useRef<Record<string, HTMLElement | null>>({})
  const fileInputRefs = useRef<Record<string, HTMLInputElement | null>>({})
  const [selectedThumbByCompany, setSelectedThumbByCompany] = useState<
    Record<string, number>
  >({})
  const { stickyProgress, reducedMotion } = useSectionProgress(sectionRef)
  const expeditionExit = Math.max(0, (stickyProgress - 0.88) / 0.12)

  // Track which company chapter is centered in viewport while scrolling
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-visit-id') as
              | CompanyVisit['id']
              | null
            if (id) {
              onActiveVisitChange(id)
            }
          }
        }
      },
      {
        rootMargin: '-38% 0px -42% 0px',
        threshold: 0.05,
      },
    )

    for (const visit of visits) {
      const el = chapterRefs.current[visit.id]
      if (el) observer.observe(el)
    }

    return () => observer.disconnect()
  }, [visits, onActiveVisitChange])

  const activeVisit =
    visits.find((v) => v.id === activeVisitId) ?? visits[0]

  const activeCompanyPhotos = [
    ...activeVisit.photos,
    ...(localCompanyPhotos[activeVisit.id] ?? []),
  ]
  const activePhotoIndex = Math.min(
    selectedThumbByCompany[activeVisit.id] ?? 0,
    Math.max(0, activeCompanyPhotos.length - 1),
  )
  const featuredPhoto = activeCompanyPhotos[activePhotoIndex]

  const universePhoto = UNIVERSE_BG_PHOTO
  const sphereRotation = reducedMotion ? 0 : stickyProgress * 220
  const sphereScale = reducedMotion
    ? 1
    : 0.92 + Math.sin(stickyProgress * Math.PI) * 0.16
  const spineHeightPct = Math.round(Math.min(100, Math.max(8, stickyProgress * 100)))

  return (
    <section
      id="expedition"
      ref={sectionRef}
      className={`relative z-30 overflow-x-clip border-t border-white/10 transition-colors duration-700 ${
        reducedMotion
          ? ''
          : 'lg:-mt-[10vh] lg:rounded-t-[2.25rem] lg:shadow-[0_-40px_110px_rgba(4,6,13,0.92)]'
      }`}
      style={{
        background: `linear-gradient(180deg, rgba(7, 6, 15, 0.88) 0%, rgba(17, 11, 34, 0.86) 50%, rgba(9, 12, 24, 0.9) 100%)`,
      }}
    >
      {/* Sticky full-viewport universe background & dynamic chapter glow */}
      <div
        className="pointer-events-none sticky top-0 h-0 w-full overflow-visible"
        aria-hidden="true"
      >
        <div className="relative h-screen w-full overflow-hidden lg:rounded-t-[2.25rem]">
          {universePhoto && (
            <img
              src={universePhoto.src}
              alt=""
              className="h-full w-full object-cover object-center opacity-50"
            />
          )}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(7, 6, 15, 0.65) 0%, rgba(14, 10, 28, 0.52) 50%, rgba(9, 12, 24, 0.72) 100%)',
            }}
          />
          <div
            className="absolute top-24 right-[8%] h-[420px] w-[420px] rounded-full blur-[150px] transition-colors duration-700"
            style={{ backgroundColor: activeVisit.glowRgba }}
          />
        </div>
      </div>

      <div
        className="relative mx-auto max-w-[1440px] px-5 py-20 transition-opacity duration-200 sm:px-10 sm:py-28"
        style={{
          opacity: reducedMotion ? 1 : 1 - expeditionExit * 0.45,
        }}
      >
        {/* Sticky delayed top intro & quick chapter jump pills */}
        <ScrollReveal className="lg:sticky lg:top-16 lg:z-20">
          <div className="mb-14 flex flex-col justify-between gap-6 rounded-2xl border-b border-white/10 bg-[#080713]/75 px-3 py-5 backdrop-blur-xl lg:flex-row lg:items-end lg:px-5">
            <div>
              <span className="font-mono text-[11px] tracking-[0.22em] text-white/50 uppercase">
                COMPANY VISITS // SCROLL STORY
              </span>
              <h2 className="font-display mt-2 text-3xl font-medium tracking-[-0.03em] text-white sm:text-5xl">
                Four Stops, One Industry Perspective
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {visits.map((visit) => {
                const isCurrent = visit.id === activeVisit.id
                return (
                  <a
                    key={visit.id}
                    href={`#${visit.id}`}
                    onClick={() => onActiveVisitChange(visit.id)}
                    className="font-mono rounded-full border px-3.5 py-1.5 text-[11px] transition-all"
                    style={
                      isCurrent
                        ? {
                            borderColor: visit.accentHex,
                            backgroundColor: `${visit.accentHex}22`,
                            color: '#FFFFFF',
                          }
                        : {
                            borderColor: 'rgba(255,255,255,0.12)',
                            backgroundColor: 'rgba(255,255,255,0.03)',
                            color: 'rgba(255,255,255,0.6)',
                          }
                    }
                  >
                    {visit.index} · {visit.name.split(' ')[0]}
                  </a>
                )
              })}
            </div>
          </div>
        </ScrollReveal>

        {/* Sticky Split Layout (Desktop) / Stacked Chapters (Mobile) */}
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Scrolling Journal Chapters with vertical Aikah progress spine */}
          <div className="relative space-y-20 lg:col-span-5 lg:space-y-36 lg:pl-7 lg:pb-32">
            {/* Vertical scrubbed scroll spine */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-4 bottom-32 left-0 hidden w-[2px] bg-white/10 lg:block"
            >
              <div
                className="w-full transition-[height,background-color] duration-150 ease-out"
                style={{
                  height: `${spineHeightPct}%`,
                  backgroundColor: activeVisit.accentHex,
                  boxShadow: `0 0 14px ${activeVisit.accentHex}`,
                }}
              />
            </div>
            {visits.map((visit) => {
              const isActive = visit.id === activeVisit.id
              const visitPhotos = [
                ...visit.photos,
                ...(localCompanyPhotos[visit.id] ?? []),
              ]

              return (
                <article
                  key={visit.id}
                  id={visit.id}
                  data-visit-id={visit.id}
                  ref={(el) => {
                    chapterRefs.current[visit.id] = el
                  }}
                  className={`scroll-mt-44 border-t border-white/10 pt-8 transition-all duration-500 lg:min-h-[68vh] lg:flex lg:flex-col lg:justify-center ${
                    isActive
                      ? 'translate-y-0 opacity-100'
                      : 'lg:translate-y-2 lg:opacity-35 lg:hover:opacity-80'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="font-mono text-[11px] tracking-[0.2em] uppercase"
                      style={{ color: visit.accentHex }}
                    >
                      {visit.index} // {visit.organizationTag}
                    </span>

                    <a
                      href={visit.url}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono inline-flex items-center gap-1 text-[11px] text-white/50 transition-colors hover:text-white"
                    >
                      <span>{visit.domain}</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>

                  <h3 className="font-display mt-3 text-2xl font-medium tracking-[-0.025em] text-white sm:text-3xl">
                    {visit.name}
                  </h3>

                  <p className="mt-4 text-sm leading-[1.8] text-white/76 sm:text-[15.5px]">
                    {visit.journalText}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {visit.systemsObserved.map((system) => (
                      <span
                        key={system}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-white/75"
                      >
                        {system}
                      </span>
                    ))}
                  </div>

                  {/* Mobile & Tablet Inline Photo Grid (shown below lg where sticky is off) */}
                  <div className="mt-6 lg:hidden">
                    <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                      {visitPhotos.map((photo, idx) => (
                        <button
                          key={photo.id}
                          type="button"
                          onClick={() => onOpenLightbox(visitPhotos, idx)}
                          className={`group relative overflow-hidden rounded-xl border border-white/12 bg-[#07080D] ${
                            idx === 0 ? 'col-span-2 aspect-[16/10]' : 'aspect-[4/3]'
                          }`}
                        >
                          <img
                            src={photo.src}
                            alt={`${visit.name} photo ${idx + 1}`}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                        </button>
                      ))}

                      <button
                        type="button"
                        onClick={() => fileInputRefs.current[visit.id]?.click()}
                        className="flex aspect-[4/3] flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-white/[0.02] p-3 text-center"
                      >
                        <ImagePlus
                          className="h-4 w-4"
                          style={{ color: visit.accentHex }}
                        />
                        <span className="font-mono mt-1.5 text-[10px] text-white/65">
                          + ADD PHOTO
                        </span>
                      </button>
                    </div>
                  </div>

                  <input
                    ref={(el) => {
                      fileInputRefs.current[visit.id] = el
                    }}
                    type="file"
                    accept="image/*"
                    multiple
                    className="hidden"
                    onChange={(event) => {
                      if (event.target.files && event.target.files.length > 0) {
                        onAddLocalCompanyPhotos(visit.id, event.target.files)
                        event.target.value = ''
                      }
                    }}
                  />
                </article>
              )
            })}
          </div>

          {/* Right: Sticky Orbital Photo Stage (Desktop) */}
          <div className="hidden lg:sticky lg:top-44 lg:col-span-7 lg:block">
            <div className="relative overflow-hidden rounded-3xl border border-white/12 bg-[#0B0D18]/85 p-6 backdrop-blur-2xl">
              {/* Aikah-style rotating & morphing reflective sphere accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-14 -right-14 h-44 w-44 rounded-full opacity-80 blur-[0.5px] transition-[box-shadow,background] duration-700 will-change-transform"
                style={{
                  transform: `rotate(${sphereRotation}deg) scale(${sphereScale})`,
                  background: `radial-gradient(circle at 32% 30%, #FFFFFF 0%, ${activeVisit.accentHex} 28%, #140E29 68%, #07080D 100%)`,
                  boxShadow: `0 0 90px -8px ${activeVisit.glowRgba}`,
                }}
              />

              {/* Header */}
              <div className="relative mb-4 flex items-center justify-between">
                <div>
                  <span
                    className="font-mono text-[10px] tracking-[0.22em] uppercase"
                    style={{ color: activeVisit.accentHex }}
                  >
                    {activeVisit.elementCode} · {activeVisit.sector}
                  </span>
                  <h4 className="font-display mt-1 text-xl font-medium text-white">
                    {activeVisit.name}
                  </h4>
                </div>
                <span className="font-mono rounded-full border border-white/15 bg-black/40 px-3 py-1 text-[11px] text-white/75 backdrop-blur-md">
                  {activeCompanyPhotos.length} CAPTURES
                </span>
              </div>

              {/* Main Stage Image */}
              {featuredPhoto && (
                <button
                  key={featuredPhoto.id}
                  type="button"
                  onClick={() =>
                    onOpenLightbox(activeCompanyPhotos, activePhotoIndex)
                  }
                  className="animate-reveal-up group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#06070C]"
                >
                  <img
                    src={featuredPhoto.src}
                    alt={`${activeVisit.name} featured capture`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
                  <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between">
                    <span className="font-mono rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[11px] text-white/90 backdrop-blur-md">
                      Capture {String(activePhotoIndex + 1).padStart(2, '0')} /{' '}
                      {String(activeCompanyPhotos.length).padStart(2, '0')}
                    </span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#07080D] transition-transform group-hover:scale-105">
                      <Expand className="h-4 w-4" />
                    </span>
                  </div>
                </button>
              )}

              {/* Thumbnail Strip + Reserved Open Slot */}
              <div className="mt-4 grid grid-cols-6 gap-2.5">
                {activeCompanyPhotos.map((photo, idx) => {
                  const isCurrentThumb = idx === activePhotoIndex
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() =>
                        setSelectedThumbByCompany((prev) => ({
                          ...prev,
                          [activeVisit.id]: idx,
                        }))
                      }
                      className="relative aspect-[4/3] overflow-hidden rounded-xl border transition-all"
                      style={{
                        borderColor: isCurrentThumb
                          ? activeVisit.accentHex
                          : 'rgba(255,255,255,0.12)',
                        opacity: isCurrentThumb ? 1 : 0.65,
                      }}
                    >
                      <img
                        src={photo.src}
                        alt={`${activeVisit.name} thumbnail ${idx + 1}`}
                        className="h-full w-full object-cover"
                      />
                    </button>
                  )
                })}

                <button
                  type="button"
                  onClick={() => fileInputRefs.current[activeVisit.id]?.click()}
                  title="Add photo"
                  className="flex aspect-[4/3] flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-white/[0.02] text-white/60 transition-colors hover:border-white/45 hover:bg-white/[0.06] hover:text-white"
                >
                  <Plus className="h-4 w-4" />
                  <span className="font-mono mt-0.5 text-[9px] uppercase">
                    Add
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
