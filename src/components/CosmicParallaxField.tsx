import { useEffect, useState } from 'react'
import { UNIVERSE_BG_PHOTO } from '../data/tourData'

export function CosmicParallaxField() {
  const [scrollState, setScrollState] = useState({ y: 0, progress: 0 })
  const universePhoto = UNIVERSE_BG_PHOTO

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let frameId = 0
    const update = () => {
      frameId = 0
      const y = window.scrollY
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      setScrollState({
        y,
        progress: Math.min(1, Math.max(0, y / maxScroll)),
      })
    }

    const onScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [])

  const { y: scrollY, progress } = scrollState

  // Universe canvas emerges as you depart Earth and flies deeper inward on every scroll
  const universeScale = 1.02 + progress * 0.48
  const universeShiftY = -progress * 7
  const universeRotate = progress * 4
  const universeOpacity = Math.min(0.85, 0.35 + progress * 0.55)

  // Three outer-space color zones shifting gradually as you go further out
  const nearEarthBlueOpacity = Math.max(0, 1 - progress * 2.2) * 0.35
  const midNebulaVioletOpacity = Math.sin(progress * Math.PI) * 0.42
  const farCosmosCyanOpacity = Math.max(0, (progress - 0.45) / 0.55) * 0.34

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#03050C]"
    >
      {/* Continuous Universe Backdrop zooming & drifting deeper into outer space */}
      {universePhoto && (
        <img
          src={universePhoto.src}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center will-change-transform"
          style={{
            opacity: universeOpacity,
            transform: `translate3d(0, ${universeShiftY}%, 0) scale(${universeScale}) rotate(${universeRotate}deg)`,
          }}
        />
      )}

      {/* Shifting Cosmic Nebulae: Earth Blue -> Mid-Space Violet -> Deep-Cosmos Cyan */}
      <div
        className="absolute inset-0"
        style={{
          opacity: nearEarthBlueOpacity,
          background:
            'radial-gradient(circle at 25% 35%, rgba(56, 189, 248, 0.38) 0%, transparent 65%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          opacity: midNebulaVioletOpacity,
          background:
            'radial-gradient(circle at 75% 45%, rgba(139, 92, 246, 0.45) 0%, rgba(192, 38, 211, 0.16) 40%, transparent 72%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          opacity: farCosmosCyanOpacity,
          background:
            'radial-gradient(circle at 40% 60%, rgba(46, 230, 214, 0.32) 0%, rgba(14, 165, 233, 0.18) 42%, transparent 75%)',
        }}
      />

      {/* Far star layer — slowest parallax + subtle forward warp expansion */}
      <div
        className="absolute inset-x-0 -top-40 h-[180vh] will-change-transform"
        style={{
          opacity: 0.45 + progress * 0.45,
          transform: `translate3d(0, ${-(scrollY * 0.06) % 320}px, 0) scale(${1 + progress * 0.14})`,
          backgroundImage:
            'radial-gradient(1px 1px at 8% 14%, rgba(255,255,255,0.7), transparent), radial-gradient(1px 1px at 24% 42%, rgba(255,255,255,0.5), transparent), radial-gradient(1px 1px at 41% 28%, rgba(196,181,253,0.65), transparent), radial-gradient(1px 1px at 59% 62%, rgba(255,255,255,0.55), transparent), radial-gradient(1px 1px at 74% 18%, rgba(125,211,252,0.6), transparent), radial-gradient(1px 1px at 89% 54%, rgba(255,255,255,0.6), transparent), radial-gradient(1px 1px at 16% 78%, rgba(255,255,255,0.45), transparent), radial-gradient(1px 1px at 67% 86%, rgba(167,139,250,0.55), transparent)',
          backgroundSize: '560px 560px',
        }}
      />

      {/* Mid star layer — medium parallax + forward warp */}
      <div
        className="absolute inset-x-0 -top-40 h-[200vh] will-change-transform"
        style={{
          opacity: 0.4 + progress * 0.55,
          transform: `translate3d(0, ${-(scrollY * 0.15) % 440}px, 0) scale(${1 + progress * 0.28})`,
          backgroundImage:
            'radial-gradient(1.5px 1.5px at 12% 22%, rgba(255,255,255,0.8), transparent), radial-gradient(1.5px 1.5px at 36% 74%, rgba(46,230,214,0.7), transparent), radial-gradient(1.5px 1.5px at 63% 31%, rgba(255,255,255,0.75), transparent), radial-gradient(1.5px 1.5px at 82% 79%, rgba(142,132,255,0.8), transparent), radial-gradient(2px 2px at 48% 52%, rgba(255,255,255,0.7), transparent)',
          backgroundSize: '680px 680px',
        }}
      />

      {/* Near star dust layer — fastest parallax + strongest forward warp */}
      <div
        className="absolute inset-x-0 -top-40 h-[220vh] will-change-transform"
        style={{
          opacity: Math.min(0.85, progress * 1.15),
          transform: `translate3d(0, ${-(scrollY * 0.28) % 520}px, 0) scale(${1 + progress * 0.45})`,
          backgroundImage:
            'radial-gradient(2px 2px at 18% 36%, rgba(255,255,255,0.9), transparent), radial-gradient(2px 2px at 72% 16%, rgba(56,189,248,0.85), transparent), radial-gradient(2px 2px at 88% 64%, rgba(196,181,253,0.8), transparent), radial-gradient(1.8px 1.8px at 33% 88%, rgba(255,255,255,0.75), transparent)',
          backgroundSize: '820px 820px',
        }}
      />
    </div>
  )
}
