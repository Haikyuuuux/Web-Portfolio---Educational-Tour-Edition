import Lenis from 'lenis'
import { ArrowUp } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AboutSection } from './components/AboutSection'
import { CosmicParallaxField } from './components/CosmicParallaxField'
import { ExpeditionSection } from './components/ExpeditionSection'
import { FieldArchiveSection } from './components/FieldArchiveSection'
import { HeroStage } from './components/HeroStage'
import { LightboxModal } from './components/LightboxModal'
import { Navbar } from './components/Navbar'
import { ScrollReveal } from './components/ScrollReveal'
import {
  COMPANY_VISITS,
  EXTRA_ARCHIVE_PHOTOS,
  JOURNAL_OVERVIEW,
  PROFILE_PHOTO,
  UNIVERSE_BG_PHOTO,
  type CompanyVisit,
  type TourPhoto,
} from './data/tourData'
import { prefersReducedMotion } from './hooks/useSectionProgress'

function filesToTourPhotos(
  files: FileList,
  folder: string,
  label: string,
): TourPhoto[] {
  return Array.from(files).map((file, idx) => ({
    id: `local-${folder}-${Date.now()}-${idx}-${file.name}`,
    src: URL.createObjectURL(file),
    filename: file.name,
    folder,
    label,
    isLocalPreview: true,
  }))
}

export function App() {
  const [activeVisitId, setActiveVisitId] =
    useState<CompanyVisit['id']>('jairosoft')
  const [localCompanyPhotos, setLocalCompanyPhotos] = useState<
    Record<string, TourPhoto[]>
  >({})
  const [localArchivePhotos, setLocalArchivePhotos] = useState<TourPhoto[]>([])
  const [lightboxState, setLightboxState] = useState<{
    photos: TourPhoto[]
    index: number | null
  }>({ photos: [], index: null })

  const createdObjectUrlsRef = useRef<string[]>([])
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    if (prefersReducedMotion()) return

    const lenis = new Lenis({
      autoRaf: true,
      anchors: true,
      lerp: 0.085,
      smoothWheel: true,
    })
    lenisRef.current = lenis

    return () => {
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return
    if (lightboxState.index !== null) {
      lenis.stop()
    } else {
      lenis.start()
    }
  }, [lightboxState.index])

  useEffect(() => {
    const urls = createdObjectUrlsRef.current
    return () => {
      for (const url of urls) {
        URL.revokeObjectURL(url)
      }
    }
  }, [])

  const handleAddLocalCompanyPhotos = useCallback(
    (companyId: CompanyVisit['id'], files: FileList) => {
      const added = filesToTourPhotos(files, companyId, companyId.toUpperCase())
      for (const item of added) {
        createdObjectUrlsRef.current.push(item.src)
      }
      setLocalCompanyPhotos((prev) => ({
        ...prev,
        [companyId]: [...(prev[companyId] ?? []), ...added],
      }))
    },
    [],
  )

  const handleAddLocalArchivePhotos = useCallback((files: FileList) => {
    const added = filesToTourPhotos(files, 'others', 'ARCHIVE')
    for (const item of added) {
      createdObjectUrlsRef.current.push(item.src)
    }
    setLocalArchivePhotos((prev) => [...prev, ...added])
  }, [])

  const handleOpenLightbox = useCallback((photos: TourPhoto[], index: number) => {
    setLightboxState({ photos, index })
  }, [])

  const handleCloseLightbox = useCallback(() => {
    setLightboxState((prev) => ({ ...prev, index: null }))
  }, [])

  const handleNavigateLightbox = useCallback((nextIndex: number) => {
    setLightboxState((prev) => ({ ...prev, index: nextIndex }))
  }, [])

  const activeAccentHex = useMemo(
    () =>
      COMPANY_VISITS.find((visit) => visit.id === activeVisitId)?.accentHex ??
      '#2EE6D6',
    [activeVisitId],
  )

  return (
    <div className="relative min-h-screen bg-[#04060D] text-[#F4F6FB]">
      <CosmicParallaxField />

      <div className="relative z-10">
        <Navbar activeAccentHex={activeAccentHex} />

        <main>
          <HeroStage />

          <AboutSection onOpenLightbox={handleOpenLightbox} />

          <ExpeditionSection
            visits={COMPANY_VISITS}
            activeVisitId={activeVisitId}
            onActiveVisitChange={setActiveVisitId}
            localCompanyPhotos={localCompanyPhotos}
            onAddLocalCompanyPhotos={handleAddLocalCompanyPhotos}
            onOpenLightbox={handleOpenLightbox}
          />

          <FieldArchiveSection
            extraPhotos={EXTRA_ARCHIVE_PHOTOS}
            localArchivePhotos={localArchivePhotos}
            onAddLocalArchivePhotos={handleAddLocalArchivePhotos}
            onOpenLightbox={handleOpenLightbox}
          />
        </main>

        <footer className="relative z-40 overflow-hidden border-t border-white/10 bg-[#05070E]/90 py-10 backdrop-blur-sm">
          {UNIVERSE_BG_PHOTO && (
            <img
              src={UNIVERSE_BG_PHOTO.src}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-45"
            />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#05070E]/65"
          />
          <ScrollReveal className="relative z-10">
            <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-10">
              <div className="flex items-center gap-3">
                {PROFILE_PHOTO && (
                  <img
                    src={PROFILE_PHOTO.src}
                    alt="BSIT student avatar"
                    className="h-8 w-8 rounded-full border border-white/20 object-cover"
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
          </ScrollReveal>
        </footer>
      </div>

      <LightboxModal
        photos={lightboxState.photos}
        activeIndex={lightboxState.index}
        onClose={handleCloseLightbox}
        onNavigate={handleNavigateLightbox}
      />
    </div>
  )
}

export default App
