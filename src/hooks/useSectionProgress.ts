import { useEffect, useState, type RefObject } from 'react'

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

interface SectionScrollState {
  /** 0 when section top enters bottom of viewport -> 1 when section top reaches viewport top */
  enterProgress: number
  /** 0 when section top aligns with viewport top -> 1 when section bottom reaches viewport bottom */
  stickyProgress: number
  reducedMotion: boolean
}

export function useSectionProgress(
  sectionRef: RefObject<HTMLElement | null>,
): SectionScrollState {
  const [reducedMotion] = useState(prefersReducedMotion)
  const [state, setState] = useState<Omit<SectionScrollState, 'reducedMotion'>>({
    enterProgress: 0,
    stickyProgress: 0,
  })

  useEffect(() => {
    if (reducedMotion) return

    let frameId = 0
    const update = () => {
      frameId = 0
      const el = sectionRef.current
      if (!el) return

      const rect = el.getBoundingClientRect()
      const vh = Math.max(1, window.innerHeight)

      const enterProgress = Math.min(1, Math.max(0, (vh - rect.top) / vh))
      const maxStickyTravel = Math.max(1, el.offsetHeight - vh)
      const stickyProgress = Math.min(
        1,
        Math.max(0, -rect.top / maxStickyTravel),
      )

      setState({ enterProgress, stickyProgress })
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
  }, [sectionRef, reducedMotion])

  return { ...state, reducedMotion }
}
