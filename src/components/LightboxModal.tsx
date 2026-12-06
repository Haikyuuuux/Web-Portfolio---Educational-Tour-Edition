import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect } from 'react'
import type { TourPhoto } from '../data/tourData'

interface LightboxModalProps {
  photos: TourPhoto[]
  activeIndex: number | null
  onClose: () => void
  onNavigate: (nextIndex: number) => void
}

export function LightboxModal({
  photos,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null && photos[activeIndex] !== undefined

  useEffect(() => {
    if (!isOpen || activeIndex === null) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % photos.length)
      } else if (event.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + photos.length) % photos.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, activeIndex, photos.length, onClose, onNavigate])

  if (!isOpen || activeIndex === null) return null

  const current = photos[activeIndex]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo viewer: ${current.label}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#05060A]/92 p-4 backdrop-blur-xl sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0B0D14] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
          <div className="flex items-center gap-3">
            <span className="font-mono rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] text-white/80">
              {current.label}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-white/60">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(photos.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close photo viewer"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition-colors hover:bg-white hover:text-[#07080D]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Image canvas */}
        <div className="relative flex min-h-[320px] flex-1 items-center justify-center bg-[#06070B] p-3 sm:p-6">
          <img
            src={current.src}
            alt={`${current.label} documentation photo`}
            className="max-h-[72vh] w-auto rounded-xl object-contain"
          />

          {photos.length > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() =>
                  onNavigate((activeIndex - 1 + photos.length) % photos.length)
                }
                className="absolute left-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#07080D]/80 text-white backdrop-blur-md transition-transform hover:scale-105 hover:bg-white hover:text-[#07080D] sm:left-5"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => onNavigate((activeIndex + 1) % photos.length)}
                className="absolute right-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#07080D]/80 text-white backdrop-blur-md transition-transform hover:scale-105 hover:bg-white hover:text-[#07080D] sm:right-5"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
