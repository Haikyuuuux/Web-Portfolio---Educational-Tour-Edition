import Lenis from 'lenis'
import { ArrowUp } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AboutSection } from './components/AboutSection'
import { CertificationsSection } from './components/CertificationsSection'
import { ContactSection } from './components/ContactSection'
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
  INITIAL_CERTIFICATES,
  JOURNAL_OVERVIEW,
  PROFILE_PHOTO,
  type CertificateItem,
  type CompanyVisit,
  type TourPhoto,
} from './data/tourData'
import { prefersReducedMotion } from './hooks/useSectionProgress'

const CERTIFICATES_STORAGE_KEY = 'haiko-portfolio-certifications-v1'

function loadStoredCertificates(): CertificateItem[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(CERTIFICATES_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    return parsed.filter(
      (item): item is CertificateItem =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.title === 'string' &&
        typeof item.imageSrc === 'string',
    )
  } catch {
    return []
  }
}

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
  const [localCertificates, setLocalCertificates] = useState<CertificateItem[]>(
    loadStoredCertificates,
  )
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

  const handleAddCertificate = useCallback(
    (certificate: Omit<CertificateItem, 'id' | 'isUserAdded'>) => {
      const nextItem: CertificateItem = {
        ...certificate,
        id: `cert-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        isUserAdded: true,
      }
      setLocalCertificates((prev) => {
        const updated = [...prev, nextItem]
        try {
          window.localStorage.setItem(
            CERTIFICATES_STORAGE_KEY,
            JSON.stringify(updated),
          )
        } catch {
          // Ignore storage quota errors and keep in session state
        }
        return updated
      })
    },
    [],
  )

  const handleRemoveCertificate = useCallback((id: string) => {
    setLocalCertificates((prev) => {
      const updated = prev.filter((item) => item.id !== id)
      try {
        window.localStorage.setItem(
          CERTIFICATES_STORAGE_KEY,
          JSON.stringify(updated),
        )
      } catch {
        // Ignore storage errors
      }
      return updated
    })
  }, [])

  const allCertificates = useMemo(
    () => [...INITIAL_CERTIFICATES, ...localCertificates],
    [localCertificates],
  )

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

          <CertificationsSection
            certificates={allCertificates}
            onAddCertificate={handleAddCertificate}
            onRemoveCertificate={handleRemoveCertificate}
            onOpenLightbox={handleOpenLightbox}
          />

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

          <ContactSection />
        </main>

        <footer className="relative z-40 overflow-hidden border-t border-white/10 bg-[#05070E]/65 py-10 backdrop-blur-sm">
          <ScrollReveal className="relative z-10">
            <div className="mx-auto flex max-w-[1440px] flex-col items-start justify-between gap-4 px-5 sm:flex-row sm:items-center sm:px-10">
              <div className="flex items-center gap-3">
                {PROFILE_PHOTO && (
                  <img
                    src={PROFILE_PHOTO.src}
                    alt="BSIT student avatar"
                    className="h-8 w-8 rounded-full border border-white/20 object-cover object-top"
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
