import { useEffect, useState } from 'react'

export function CosmicParallaxField() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let frameId = 0
    const update = () => {
      frameId = 0
      setScrollY(window.scrollY)
    }

    const onScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(update)
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (frameId) window.cancelAnimationFrame(frameId)
    }
  }, [])

  const deepUniverseOpacity = Math.min(1, Math.max(0.18, scrollY / 520))

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Far star layer — slowest parallax */}
      <div
        className="absolute inset-x-0 -top-40 h-[180vh] will-change-transform"
        style={{
          opacity: deepUniverseOpacity * 0.75,
          transform: `translate3d(0, ${-(scrollY * 0.05) % 320}px, 0)`,
          backgroundImage:
            'radial-gradient(1px 1px at 8% 14%, rgba(255,255,255,0.65), transparent), radial-gradient(1px 1px at 24% 42%, rgba(255,255,255,0.45), transparent), radial-gradient(1px 1px at 41% 28%, rgba(196,181,253,0.6), transparent), radial-gradient(1px 1px at 59% 62%, rgba(255,255,255,0.5), transparent), radial-gradient(1px 1px at 74% 18%, rgba(125,211,252,0.55), transparent), radial-gradient(1px 1px at 89% 54%, rgba(255,255,255,0.55), transparent), radial-gradient(1px 1px at 16% 78%, rgba(255,255,255,0.4), transparent), radial-gradient(1px 1px at 67% 86%, rgba(167,139,250,0.5), transparent)',
          backgroundSize: '560px 560px',
        }}
      />

      {/* Mid star layer — medium parallax */}
      <div
        className="absolute inset-x-0 -top-40 h-[200vh] will-change-transform"
        style={{
          opacity: deepUniverseOpacity * 0.85,
          transform: `translate3d(0, ${-(scrollY * 0.13) % 440}px, 0)`,
          backgroundImage:
            'radial-gradient(1.5px 1.5px at 12% 22%, rgba(255,255,255,0.75), transparent), radial-gradient(1.5px 1.5px at 36% 74%, rgba(46,230,214,0.65), transparent), radial-gradient(1.5px 1.5px at 63% 31%, rgba(255,255,255,0.7), transparent), radial-gradient(1.5px 1.5px at 82% 79%, rgba(142,132,255,0.75), transparent), radial-gradient(2px 2px at 48% 52%, rgba(255,255,255,0.65), transparent)',
          backgroundSize: '680px 680px',
        }}
      />

      {/* Near star dust layer — fastest parallax */}
      <div
        className="absolute inset-x-0 -top-40 h-[220vh] will-change-transform"
        style={{
          opacity: Math.max(0, (scrollY - 180) / 500) * 0.65,
          transform: `translate3d(0, ${-(scrollY * 0.22) % 520}px, 0)`,
          backgroundImage:
            'radial-gradient(2px 2px at 18% 36%, rgba(255,255,255,0.85), transparent), radial-gradient(2px 2px at 72% 16%, rgba(56,189,248,0.8), transparent), radial-gradient(2px 2px at 88% 64%, rgba(196,181,253,0.75), transparent), radial-gradient(1.8px 1.8px at 33% 88%, rgba(255,255,255,0.7), transparent)',
          backgroundSize: '820px 820px',
        }}
      />
    </div>
  )
}
