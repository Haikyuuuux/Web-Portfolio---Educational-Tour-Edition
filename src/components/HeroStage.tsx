import { ArrowDown } from 'lucide-react'
import { useRef } from 'react'
import {
  HERO_PLANET_PHOTO,
  JOURNAL_OVERVIEW,
  UNIVERSE_BG_PHOTO,
} from '../data/tourData'
import { useSectionProgress } from '../hooks/useSectionProgress'
import { PixelGreeting } from './PixelGreeting'

export function HeroStage() {
  const planetPhoto = HERO_PLANET_PHOTO
  const universePhoto = UNIVERSE_BG_PHOTO
  const sectionRef = useRef<HTMLElement | null>(null)
  const { stickyProgress: departureProgress, reducedMotion } =
    useSectionProgress(sectionRef)

  // Brief initial hold before Earth begins sinking below the rising About curtain
  const easedDeparture = Math.max(0, (departureProgress - 0.06) / 0.94)

  // Keep Earth full-bleed (>= 1.06) so no edges ever show while sinking below horizon
  const earthScale = 1.06 + easedDeparture * 0.06
  const earthShiftVh = easedDeparture * 24
  const earthOpacity = Math.max(0, 0.98 - easedDeparture * 1.05)

  // Headline lifts, scales slightly, and scroll-fades cleanly
  const headlineShiftY = -easedDeparture * 115
  const headlineOpacity = Math.max(0, 1 - easedDeparture * 2.1)
  const headlineBlur = easedDeparture * 9

  // Mid-flight ascent telemetry appears during departure before About curtain rises
  const orbitHudOpacity =
    easedDeparture > 0.2 && easedDeparture < 0.95
      ? Math.sin(((easedDeparture - 0.2) / 0.75) * Math.PI) * 0.9
      : 0

  const altitudeKm = Math.round(408 + easedDeparture * easedDeparture * 384000)
  const scrollCueOpacity = Math.max(0, 1 - departureProgress * 5)

  return (
    <section
      id="overview"
      ref={sectionRef}
      className={`relative z-10 bg-[#04060D] ${
        reducedMotion ? 'min-h-screen' : 'h-[155vh]'
      }`}
    >
      {/* Sticky viewport stage: stays pinned while AboutSection glides over like a curtain */}
      <div
        className={`${
          reducedMotion ? 'min-h-screen' : 'sticky top-0 h-screen'
        } flex flex-col items-center justify-center overflow-hidden px-5 pt-20 pb-16 text-center sm:px-8`}
      >
        {universePhoto && (
          <img
            src={universePhoto.src}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center will-change-transform"
            style={{
              opacity: easedDeparture * 0.6,
              transform: `scale(${1 + easedDeparture * 0.08})`,
            }}
          />
        )}
        <div
          aria-hidden="true"
          className="cosmic-stars pointer-events-none absolute inset-0 will-change-transform"
          style={{
            opacity: 0.35 + easedDeparture * 0.65,
            transform: `scale(${1 + easedDeparture * 0.2})`,
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: easedDeparture * 0.85,
            background:
              'radial-gradient(circle at 50% 38%, rgba(139, 92, 246, 0.26) 0%, rgba(30, 58, 138, 0.22) 38%, rgba(5, 8, 18, 0.85) 78%)',
          }}
        />

        {/* Full-bleed Earth horizon descending smoothly on scroll */}
        {planetPhoto && (
          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center will-change-transform"
            style={{
              opacity: earthOpacity,
              transform: `translate3d(0, ${earthShiftVh}vh, 0) scale(${earthScale})`,
              WebkitMaskImage:
                'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 24%, rgba(0,0,0,1) 100%)',
              maskImage:
                'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,1) 24%, rgba(0,0,0,1) 100%)',
            }}
          >
            <img
              src={planetPhoto.src}
              alt="Earth horizon from space"
              className="h-full w-full object-cover object-center"
            />
          </div>
        )}

        {/* Atmospheric vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(4, 6, 13, 0.68) 0%, rgba(4, 6, 13, 0.18) 45%, rgba(10, 20, 36, 0.92) 100%)',
          }}
        />

        {/* Centered Display Headline */}
        <div
          className="animate-reveal-up relative z-10 -mt-8 max-w-4xl will-change-transform sm:-mt-12"
          style={{
            transform: `translate3d(0, ${headlineShiftY}px, 0) scale(${1 - easedDeparture * 0.08})`,
            opacity: headlineOpacity,
            filter: headlineBlur > 0.2 ? `blur(${headlineBlur}px)` : undefined,
          }}
        >
          <p className="font-mono mb-4 text-[11px] tracking-[0.26em] text-white/70 uppercase">
            {JOURNAL_OVERVIEW.program}
          </p>
          <h1 className="font-sci text-4xl font-bold tracking-[-0.02em] text-white drop-shadow-[0_8px_32px_rgba(0,0,0,0.9)] sm:text-6xl md:text-[4.5rem] md:leading-[1.03]">
            <PixelGreeting text={JOURNAL_OVERVIEW.heroLine1} />
            {JOURNAL_OVERVIEW.heroLine2 && (
              <>
                <br />
                <span className="text-white/90">
                  <PixelGreeting text={JOURNAL_OVERVIEW.heroLine2} />
                </span>
              </>
            )}
          </h1>
        </div>

        {/* Mid-departure ascent telemetry */}
        {!reducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 z-10 flex flex-col items-center justify-center px-5 text-center"
            style={{ opacity: orbitHudOpacity }}
          >
            <span className="font-mono text-[10px] tracking-[0.3em] text-[#2EE6D6] uppercase">
              LEAVING EARTH ORBIT // ENTERING UNIVERSE
            </span>
            <p className="font-sci mt-2 text-2xl font-bold tracking-tight text-white/90 sm:text-4xl">
              {altitudeKm.toLocaleString()} km
            </p>
          </div>
        )}

        {/* Bottom scroll cue */}
        <a
          href="#about"
          style={{ opacity: scrollCueOpacity }}
          className="font-mono absolute bottom-8 z-10 inline-flex flex-col items-center gap-2 text-[10px] tracking-[0.24em] text-white/65 uppercase transition-colors hover:text-white"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
        </a>
      </div>
    </section>
  )
}
