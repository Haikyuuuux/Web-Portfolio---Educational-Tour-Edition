import { ArrowRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { TourPhoto } from '../data/tourData'
import { ABOUT_ME, PROFILE_PHOTO, TECH_STACK } from '../data/tourData'
import { useSectionProgress } from '../hooks/useSectionProgress'
import { ScrollReveal } from './ScrollReveal'
import { TechIcon } from './TechIcon'

interface AboutSectionProps {
  onOpenLightbox: (photos: TourPhoto[], index: number) => void
}

interface PlanetStyleSpec {
  sizeClass: string
  ringTilt: string
  hasRing: boolean
  driftDuration: string
  offsetClass: string
  surfaceGradient: string
}

const PLANET_SPECS: Record<string, PlanetStyleSpec> = {
  js: {
    sizeClass: 'h-14 w-14 sm:h-15 sm:w-15',
    ringTilt: 'rotate-12',
    hasRing: false,
    driftDuration: '8.9s',
    offsetClass: 'sm:translate-y-2',
    surfaceGradient:
      'radial-gradient(circle at 28% 24%, rgba(255,255,255,0.92) 0%, #FACC15 26%, #CA8A04 60%, #0D0902 94%)',
  },
  ts: {
    sizeClass: 'h-16 w-16 sm:h-[4.25rem] sm:w-[4.25rem]',
    ringTilt: '-rotate-15',
    hasRing: true,
    driftDuration: '8.5s',
    offsetClass: 'sm:-translate-y-2',
    surfaceGradient:
      'radial-gradient(circle at 28% 24%, rgba(255,255,255,0.9) 0%, #38BDF8 24%, #1D4ED8 58%, #040817 94%)',
  },
  tailwind: {
    sizeClass: 'h-14 w-14 sm:h-15 sm:w-15',
    ringTilt: 'rotate-12',
    hasRing: false,
    driftDuration: '9.6s',
    offsetClass: 'sm:translate-y-3',
    surfaceGradient:
      'radial-gradient(circle at 32% 26%, rgba(255,255,255,0.88) 0%, #2EE6D6 26%, #0F766E 60%, #030912 94%)',
  },
  react: {
    sizeClass: 'h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem]',
    ringTilt: '-rotate-20',
    hasRing: true,
    driftDuration: '10.2s',
    offsetClass: 'sm:-translate-y-1',
    surfaceGradient:
      'radial-gradient(circle at 28% 28%, rgba(255,255,255,0.92) 0%, #60A5FA 22%, #3B82F6 46%, #1E1B4B 72%, #040610 95%)',
  },
  nextjs: {
    sizeClass: 'h-14 w-14 sm:h-15 sm:w-15',
    ringTilt: 'rotate-18',
    hasRing: true,
    driftDuration: '7.8s',
    offsetClass: 'sm:translate-y-2',
    surfaceGradient:
      'radial-gradient(circle at 30% 25%, #FFFFFF 0%, #CBD5E1 26%, #475569 58%, #04060D 92%)',
  },
  java: {
    sizeClass: 'h-15 w-15 sm:h-16 sm:w-16',
    ringTilt: '-rotate-14',
    hasRing: true,
    driftDuration: '9.9s',
    offsetClass: 'sm:-translate-y-1',
    surfaceGradient:
      'radial-gradient(circle at 28% 26%, rgba(255,255,255,0.9) 0%, #F97316 26%, #9A3412 60%, #100503 94%)',
  },
  php: {
    sizeClass: 'h-14 w-14 sm:h-15 sm:w-15',
    ringTilt: '-rotate-12',
    hasRing: false,
    driftDuration: '9.1s',
    offsetClass: 'sm:translate-y-1',
    surfaceGradient:
      'radial-gradient(circle at 30% 24%, rgba(255,255,255,0.85) 0%, #A78BFA 26%, #5B21B6 62%, #070414 95%)',
  },
  python: {
    sizeClass: 'h-16 w-16 sm:h-[4.25rem] sm:w-[4.25rem]',
    ringTilt: 'rotate-14',
    hasRing: true,
    driftDuration: '10.8s',
    offsetClass: 'sm:-translate-y-2',
    surfaceGradient:
      'radial-gradient(circle at 28% 26%, rgba(255,255,255,0.9) 0%, #FBBF24 25%, #B45309 58%, #0C0704 95%)',
  },
  mysql: {
    sizeClass: 'h-14 w-14 sm:h-15 sm:w-15',
    ringTilt: '-rotate-12',
    hasRing: false,
    driftDuration: '8.2s',
    offsetClass: 'sm:translate-y-3',
    surfaceGradient:
      'radial-gradient(circle at 30% 26%, rgba(255,255,255,0.88) 0%, #FB923C 26%, #9A3412 60%, #0C0504 94%)',
  },
  firebase: {
    sizeClass: 'h-15 w-15 sm:h-16 sm:w-16',
    ringTilt: '-rotate-18',
    hasRing: true,
    driftDuration: '9.4s',
    offsetClass: 'sm:-translate-y-1',
    surfaceGradient:
      'radial-gradient(circle at 28% 26%, rgba(255,255,255,0.9) 0%, #FB7185 25%, #9F1239 60%, #0D0409 94%)',
  },
}

export function AboutSection({ onOpenLightbox }: AboutSectionProps) {
  const profilePhoto = PROFILE_PHOTO
  const sectionRef = useRef<HTMLElement | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isUserInteracting, setIsUserInteracting] = useState(false)
  const { stickyProgress, enterProgress, reducedMotion } =
    useSectionProgress(sectionRef)

  // Gently cycle active planet when idle so the constellation feels alive
  useEffect(() => {
    if (isUserInteracting) return
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TECH_STACK.length)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [isUserInteracting])

  const activeTech = TECH_STACK[activeIndex] ?? TECH_STACK[0]

  // Sticky dwell curve + scroll-driven orbital ring rotation & depth spread
  const exitProgress = Math.max(0, (stickyProgress - 0.78) / 0.22)
  const parallaxOffset = reducedMotion
    ? 0
    : (0.5 - stickyProgress) * 32 + (1 - enterProgress) * 24
  const orbitScrollRotation = reducedMotion
    ? 0
    : stickyProgress * 110 + enterProgress * 35
  const quoteParallaxY = reducedMotion ? 0 : (0.5 - stickyProgress) * 20
  const stickyOpacity = reducedMotion ? 1 : 1 - exitProgress * 0.55
  const stickyScale = reducedMotion ? 1 : 1 - exitProgress * 0.035
  const stickyLift = reducedMotion ? 0 : -exitProgress * 24

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`relative z-20 ${
        reducedMotion
          ? ''
          : '-mt-[20vh] shadow-[0_-40px_110px_rgba(4,6,13,0.92)] lg:h-[175vh]'
      }`}
    >
      <div
        className={`relative flex min-h-screen items-center overflow-x-clip rounded-t-3xl border-t border-white/10 bg-[#0A1424]/48 py-24 backdrop-blur-[1px] sm:py-28 lg:rounded-t-[2.25rem] ${
          reducedMotion ? '' : 'lg:sticky lg:top-0 lg:min-h-screen lg:py-20'
        }`}
      >
        {/* Subtle atmospheric tint letting the continuous deep-space parallax glide behind */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 80% 45%, rgba(139, 92, 246, 0.16) 0%, rgba(16, 28, 54, 0.38) 45%, rgba(8, 15, 28, 0.65) 85%)',
          }}
        />

        <div
          className="relative mx-auto w-full max-w-[1440px] px-5 transition-transform duration-150 ease-out will-change-transform sm:px-10"
          style={{
            opacity: stickyOpacity,
            transform: `translate3d(0, ${stickyLift}px, 0) scale(${stickyScale})`,
          }}
        >
          <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Large Portrait + Lavender Title at Top; Bold Sci-Fi Quote + Button at Bottom */}
            <ScrollReveal className="lg:col-span-6">
              <div className="flex flex-col justify-between gap-9 lg:gap-10">
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:gap-7">
              {profilePhoto && (
                <button
                  type="button"
                  onClick={() => onOpenLightbox([profilePhoto], 0)}
                  className="group relative h-72 w-56 shrink-0 overflow-hidden rounded-2xl border border-white/15 bg-[#0D1A30] shadow-[0_20px_60px_-15px_rgba(142,132,255,0.32)] sm:h-84 sm:w-64 lg:h-[22rem] lg:w-72 xl:h-[24rem] xl:w-[19rem]"
                >
                  <img
                    src={profilePhoto.src}
                    alt="Haiko Jay Cagas Abuloc portrait"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                </button>
              )}

              <div className="pt-1">
                <h2 className="font-display text-2xl font-medium tracking-tight text-[#8E84FF] sm:text-3xl xl:text-4xl">
                  {ABOUT_ME.role}
                </h2>
                <p className="font-mono mt-1.5 text-xs tracking-wide text-[#8E84FF]/70 sm:text-sm">
                  {ABOUT_ME.focus}
                </p>
              </div>
            </div>

            <div
              style={{
                transform: `translate3d(0, ${quoteParallaxY}px, 0)`,
              }}
              className="will-change-transform"
            >
              <blockquote className="font-sci text-3xl leading-[1.12] font-bold tracking-[-0.02em] text-[#8E84FF] sm:text-4xl lg:text-[2.65rem]">
                {ABOUT_ME.quote}
              </blockquote>

              <div className="mt-8">
                <a
                  href="#expedition"
                  className="font-mono inline-flex items-center gap-6 rounded-md border border-white/25 bg-transparent px-5 py-2.5 text-[11px] font-medium tracking-[0.16em] text-white uppercase transition-all hover:border-white hover:bg-white hover:text-[#07080D]"
                >
                  <span>Explore Visits</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Editorial Bio + Parallax Animated Orbital Tech Stack Constellation */}
          <ScrollReveal
            delayMs={120}
            className="flex flex-col justify-between gap-8 lg:col-span-6 lg:col-start-7"
          >
            <div className="space-y-4 text-[15px] leading-[1.75] text-[#97A5CE] sm:text-[16px]">
  <p>
    Hi, I&apos;m <span className="font-semibold text-white">Haiko</span>, an{' '}
    <span className="font-semibold text-white">aspiring IT student</span>{' '}
    studying{' '}
    <span className="text-white/90">web development</span> and working toward
    becoming a{' '}
    <span className="font-semibold text-white">network engineer</span>,
    dedicated to crafting innovative, user-friendly digital experiences and
    reliable systems. With a growing foundation in both modern web technologies
    and computer networking, I thrive on transforming ideas into functional and
    visually appealing web applications backed by dependable infrastructure. My
    goal is to create seamless, engaging user experiences that leave a lasting
    impact.
  </p>
  <p>
    During our educational company visit across Davao City, I explored how
    software engineering teams at{' '}
    <span className="text-white/90">Jairosoft</span>, enterprise builders at{' '}
    <span className="text-white/90">Active Systems</span>, emergency dispatchers
    at <span className="text-white/90">Central 911</span>, and security
    operations at <span className="text-white/90">PSSO</span> connect code,
    resilient networks, and data to power reliable real-world systems.
  </p>
</div>

            {/* Interactive Cosmic Tech Constellation with subtle scroll parallax */}
            <div
              id="stack"
              onMouseEnter={() => setIsUserInteracting(true)}
              onMouseLeave={() => setIsUserInteracting(false)}
              style={{
                transform: `translate3d(0, ${parallaxOffset}px, 0)`,
              }}
              className="cosmic-stars relative scroll-mt-24 overflow-hidden rounded-3xl border border-white/12 bg-[#060C1A]/85 p-5 backdrop-blur-xl will-change-transform sm:p-7"
            >
              {/* Dynamic nebula glow tinted by currently active planet */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px] transition-colors duration-700"
                style={{ backgroundColor: `${activeTech.accentHex}2A` }}
              />

              {/* Scroll-driven rotating background orbit rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-[340px] w-[340px] rounded-full border border-dashed border-white/[0.11] will-change-transform"
                style={{
                  transform: `translate(-50%, -50%) rotate(${orbitScrollRotation}deg)`,
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 left-1/2 h-[220px] w-[220px] rounded-full border border-white/[0.08] will-change-transform"
                style={{
                  transform: `translate(-50%, -50%) rotate(${-orbitScrollRotation * 1.4}deg)`,
                }}
              />

              {/* Top Telemetry Bar */}
              <div className="relative z-10 mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <span className="font-mono text-[10px] tracking-[0.22em] text-[#8E84FF] uppercase">
                  TECH STACK // {String(TECH_STACK.length).padStart(2, '0')} ORBITING PLANETS
                </span>
                <span
                  className="font-mono rounded-full border px-2.5 py-0.5 text-[10px] uppercase transition-colors duration-300"
                  style={{
                    color: activeTech.accentHex,
                    borderColor: `${activeTech.accentHex}55`,
                    backgroundColor: `${activeTech.accentHex}14`,
                  }}
                >
                  {activeTech.category}
                </span>
              </div>

              {/* Hovering Planet Grid with Staggered Depth & 2D Elliptical Drift */}
              <div className="relative z-10 grid grid-cols-3 gap-x-3 gap-y-7 py-2 sm:grid-cols-5 sm:gap-x-4 sm:gap-y-8">
                {TECH_STACK.map((tech, idx) => {
                  const isActive = activeIndex === idx
                  const spec = PLANET_SPECS[tech.id] ?? PLANET_SPECS.ts

                  return (
                    <div
                      key={tech.id}
                      className={`group flex flex-col items-center ${spec.offsetClass}`}
                    >
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(idx)}
                        onFocus={() => {
                          setIsUserInteracting(true)
                          setActiveIndex(idx)
                        }}
                        onBlur={() => setIsUserInteracting(false)}
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`${tech.name}: ${tech.role}`}
                        className={`animate-planet-drift relative flex items-center justify-center rounded-full transition-all duration-500 focus:outline-none ${spec.sizeClass} ${
                          isActive
                            ? 'scale-115'
                            : 'opacity-85 hover:scale-110 hover:opacity-100'
                        }`}
                        style={{
                          animationDuration: spec.driftDuration,
                          animationDelay: `${idx * -1.1}s`,
                          background: spec.surfaceGradient,
                          boxShadow: isActive
                            ? `inset -10px -12px 20px rgba(2, 4, 12, 0.92), 0 0 38px 2px ${tech.accentHex}99`
                            : `inset -10px -12px 20px rgba(2, 4, 12, 0.92), 0 0 18px -4px ${tech.accentHex}55`,
                        }}
                      >
                        {/* Atmospheric outer glow halo when active */}
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -inset-2 rounded-full border opacity-60 transition-opacity"
                            style={{ borderColor: `${tech.accentHex}70` }}
                          />
                        )}

                        {/* Tilted planetary ring for select planets */}
                        {spec.hasRing && (
                          <span
                            aria-hidden="true"
                            className={`pointer-events-none absolute inset-[-7px] scale-y-[0.34] rounded-full border transition-colors duration-300 ${spec.ringTilt} ${
                              isActive
                                ? 'border-white/75'
                                : 'border-white/25 group-hover:border-white/55'
                            }`}
                          />
                        )}

                        {/* Subtle surface atmospheric specular sheen */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 rounded-full border border-white/20"
                        />

                        <TechIcon
                          id={tech.id}
                          className="relative z-10 h-7 w-7 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] sm:h-8 sm:w-8"
                        />
                      </button>

                      <span
                        className={`font-mono mt-3 text-center text-[10px] tracking-wide transition-colors duration-300 sm:text-[11px] ${
                          isActive
                            ? 'font-semibold text-white'
                            : 'text-white/60 group-hover:text-white/90'
                        }`}
                      >
                        {tech.name}
                      </span>
                    </div>
                  )
                })}
              </div>

              {/* Active Planet Telemetry Readout */}
              <div className="relative z-10 mt-6 flex flex-col justify-between gap-2 rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-2">
                  <TechIcon id={activeTech.id} className="h-4 w-4 shrink-0" />
                  <span
                    className="font-display text-sm font-semibold"
                    style={{ color: activeTech.accentHex }}
                  >
                    {activeTech.name}
                  </span>
                  <span className="text-white/30">·</span>
                  <span className="text-xs font-medium text-white/85">
                    {activeTech.role}
                  </span>
                </div>
                <p className="text-xs text-white/55 sm:max-w-xs sm:text-right">
                  {activeTech.tourConnection}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
      </div>
    </section>
  )
}
