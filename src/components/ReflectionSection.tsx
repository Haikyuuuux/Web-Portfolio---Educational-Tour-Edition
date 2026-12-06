import { ArrowUp, Expand } from 'lucide-react'
import type { TourPhoto } from '../data/tourData'
import {
  COMPANY_VISITS,
  JOURNAL_OVERVIEW,
  OVERALL_REFLECTION,
  PROFILE_PHOTO,
} from '../data/tourData'

interface ReflectionSectionProps {
  onOpenLightbox: (photos: TourPhoto[], index: number) => void
}

export function ReflectionSection({ onOpenLightbox }: ReflectionSectionProps) {
  const bannerPhoto =
    COMPANY_VISITS[3]?.photos[0] ?? COMPANY_VISITS[2]?.photos[0] ?? null

  return (
    <footer
      id="reflection"
      className="relative overflow-hidden border-t border-white/10 bg-[#0A1324] pt-20 pb-12 sm:pt-28"
    >
      <div
        className="pointer-events-none absolute top-0 left-1/2 h-[340px] w-[720px] -translate-x-1/2 rounded-full blur-[150px]"
        style={{ backgroundColor: 'rgba(139, 92, 246, 0.16)' }}
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-10">
        {/* Aikah-style wide feature split ("Intergalactic Prize" layout) */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="font-mono text-[11px] tracking-[0.22em] text-[#C4B5FD] uppercase">
              SYNTHESIS // FINAL TAKEAWAY
            </span>
            <h2 className="font-display mt-3 text-4xl font-medium tracking-[-0.03em] text-white sm:text-5xl">
              {OVERALL_REFLECTION.heading}
            </h2>
            <p className="mt-5 text-sm leading-[1.82] text-white/78 sm:text-base">
              {OVERALL_REFLECTION.text}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {OVERALL_REFLECTION.pillars.map((pillar) => (
                <span
                  key={pillar}
                  className="font-mono rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-[11px] text-white/80"
                >
                  {pillar}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            {bannerPhoto && (
              <button
                type="button"
                onClick={() => onOpenLightbox([bannerPhoto], 0)}
                className="group relative block aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/15 bg-[#070B14] text-left"
              >
                <img
                  src={bannerPhoto.src}
                  alt="BSIT educational tour group photo"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070E]/90 via-transparent to-transparent" />
                <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3">
                  <div>
                    <span className="font-mono block text-[10px] tracking-[0.18em] text-[#2EE6D6] uppercase">
                      GROWTH FOCUS
                    </span>
                    <span className="text-xs text-white/85 sm:text-sm">
                      {OVERALL_REFLECTION.focusAreas.join(' · ')}
                    </span>
                  </div>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#07080D]">
                    <Expand className="h-4 w-4" />
                  </span>
                </div>
              </button>
            )}
          </div>
        </div>

        {/* Minimal closing footer */}
        <div className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            {PROFILE_PHOTO && (
              <img
                src={PROFILE_PHOTO.src}
                alt="BSIT student avatar"
                className="h-9 w-9 rounded-full border border-white/20 object-cover"
              />
            )}
            <div>
              <p className="font-display text-sm font-medium text-white">
                {JOURNAL_OVERVIEW.title}
              </p>
              <p className="font-mono text-[11px] text-white/45">
                Jairosoft · Active Systems · Central 911 · PSSO Davao City
              </p>
            </div>
          </div>

          <a
            href="#overview"
            className="font-mono inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[11px] text-white/80 transition-colors hover:border-white/40 hover:bg-white hover:text-[#07080D]"
          >
            <span>BACK TO TOP</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  )
}
