import { Award, Expand } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import type { CertificateItem, TourPhoto } from '../data/tourData'
import { useSectionProgress } from '../hooks/useSectionProgress'
import { ScrollReveal } from './ScrollReveal'

interface CertificationsSectionProps {
  certificates: CertificateItem[]
  onOpenLightbox: (photos: TourPhoto[], index: number) => void
}

export function CertificationsSection({
  certificates,
  onOpenLightbox,
}: CertificationsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const { stickyProgress, reducedMotion } = useSectionProgress(sectionRef)
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({})

  const certPhotos: TourPhoto[] = useMemo(
    () =>
      certificates.map((cert) => ({
        id: cert.id,
        src: cert.imageSrc,
        filename: cert.title,
        folder: 'certifications',
        label: `${cert.issuer} · ${cert.title}`,
      })),
    [certificates],
  )

  const exitProgress = Math.max(0, (stickyProgress - 0.85) / 0.15)
  const contentOpacity = reducedMotion ? 1 : 1 - exitProgress * 0.35

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className={`relative z-[25] scroll-mt-16 overflow-x-clip border-t border-white/10 ${
        reducedMotion
          ? ''
          : 'lg:-mt-[10vh] lg:rounded-t-[2.25rem] lg:shadow-[0_-40px_110px_rgba(4,6,13,0.92)]'
      }`}
    >
      <div className="relative bg-[#081020]/65 py-20 backdrop-blur-[2px] sm:py-28 lg:rounded-t-[2.25rem]">
        {/* Subtle cosmic ambient gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 20% 25%, rgba(46, 230, 214, 0.11) 0%, rgba(142, 132, 255, 0.08) 42%, rgba(5, 8, 18, 0.72) 88%)',
          }}
        />

        <div
          className="relative mx-auto w-full max-w-[1440px] px-5 transition-opacity duration-200 sm:px-10"
          style={{ opacity: contentOpacity }}
        >
          <ScrollReveal>
            <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-xs tracking-[0.14em] text-[#2EE6D6]">
                  Credentials &amp; Training
                </p>
                <h2 className="font-display mt-2 text-3xl font-medium tracking-[-0.03em] text-balance text-white sm:text-5xl">
                  Certifications
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#97A5CE] sm:text-base">
                  Verified technical certifications and coursework supporting my
                  path in web development and computer networking.
                </p>
              </div>

              <span className="font-mono text-xs tabular-nums text-white/60">
                {certificates.length}{' '}
                {certificates.length === 1 ? 'Certificate' : 'Certificates'}
              </span>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={80}>
            <div
              className={`grid gap-6 ${
                certificates.length === 1
                  ? 'max-w-lg'
                  : 'md:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {certificates.map((cert, idx) => {
                const hasFailed = Boolean(failedImages[cert.id])

                return (
                  <article
                    key={cert.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#0B1325]/88 transition-colors duration-200 hover:border-white/25"
                  >
                    {/* Certificate Image Preview */}
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(certPhotos, idx)}
                      aria-label={`View ${cert.title} certificate from ${cert.issuer}`}
                      className="relative aspect-[4/3] w-full overflow-hidden border-b border-white/10 bg-[#0E172B] p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#2EE6D6]"
                    >
                      {!hasFailed ? (
                        <img
                          src={cert.imageSrc}
                          alt={`${cert.title} certificate issued by ${cert.issuer} to ${cert.recipient}`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              [cert.id]: true,
                            }))
                          }
                          className="h-full w-full rounded-lg object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-lg bg-gradient-to-br from-[#131F3A] to-[#090F1E] p-6 text-center">
                          <Award className="h-9 w-9 text-[#8E84FF]" />
                          <p className="font-display text-base font-medium text-white">
                            {cert.title}
                          </p>
                          <p className="text-xs text-white/60">{cert.issuer}</p>
                        </div>
                      )}

                      <span
                        aria-hidden="true"
                        className="absolute right-4 bottom-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-[#070B16]/85 text-white backdrop-blur-md transition-transform duration-200 group-hover:scale-105 group-hover:bg-white group-hover:text-[#07080D]"
                      >
                        <Expand className="h-4 w-4" />
                      </span>
                    </button>

                    {/* Clean Unboxed Metadata & Details */}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#97A5CE]">
                          <span className="font-medium text-[#2EE6D6]">
                            {cert.issuer}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">
                            {cert.completionDate}
                          </span>
                        </div>

                        <h3 className="font-display mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                          {cert.title}
                        </h3>

                        <p className="mt-1.5 text-sm text-white/75">
                          Awarded to {cert.recipient}
                        </p>

                        {cert.credentialId && (
                          <p className="font-mono mt-3 truncate text-xs tabular-nums text-white/50">
                            ID: {cert.credentialId}
                          </p>
                        )}
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                        <button
                          type="button"
                          onClick={() => onOpenLightbox(certPhotos, idx)}
                          className="inline-flex min-h-10 items-center gap-2 whitespace-nowrap text-xs font-medium text-white/85 transition-colors hover:text-[#2EE6D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EE6D6]"
                        >
                          <span>View Full Certificate</span>
                          <Expand className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
