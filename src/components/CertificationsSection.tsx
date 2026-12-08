import {
  Award,
  Expand,
  Plus,
  Trash2,
  Upload,
  X,
} from 'lucide-react'
import { useEffect, useId, useMemo, useRef, useState } from 'react'
import type { CertificateItem, TourPhoto } from '../data/tourData'
import { useSectionProgress } from '../hooks/useSectionProgress'
import { ScrollReveal } from './ScrollReveal'

interface CertificationsSectionProps {
  certificates: CertificateItem[]
  onAddCertificate: (certificate: Omit<CertificateItem, 'id' | 'isUserAdded'>) => void
  onRemoveCertificate: (id: string) => void
  onOpenLightbox: (photos: TourPhoto[], index: number) => void
}

function formatFilenameAsTitle(filename: string): string {
  const withoutExt = filename.replace(/\.[^.]+$/, '')
  const cleaned = withoutExt
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (!cleaned) return 'Untitled Certificate'
  return cleaned.replace(/\b\w/g, (char) => char.toUpperCase())
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result)
      } else {
        reject(new Error('Unable to read image file'))
      }
    }
    reader.onerror = () => reject(new Error('Unable to read image file'))
    reader.readAsDataURL(file)
  })
}

export function CertificationsSection({
  certificates,
  onAddCertificate,
  onRemoveCertificate,
  onOpenLightbox,
}: CertificationsSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const modalInputRef = useRef<HTMLInputElement | null>(null)
  const titleInputId = useId()
  const issuerInputId = useId()
  const dateInputId = useId()
  const credentialInputId = useId()

  const { stickyProgress, reducedMotion } = useSectionProgress(sectionRef)
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({})
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDraggingCard, setIsDraggingCard] = useState(false)
  const [isDraggingModal, setIsDraggingModal] = useState(false)

  const [draftImageSrc, setDraftImageSrc] = useState('')
  const [draftFilename, setDraftFilename] = useState('')
  const [draftTitle, setDraftTitle] = useState('')
  const [draftIssuer, setDraftIssuer] = useState('')
  const [draftDate, setDraftDate] = useState('')
  const [draftCredentialId, setDraftCredentialId] = useState('')
  const [formError, setFormError] = useState('')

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

  const resetDraft = () => {
    setDraftImageSrc('')
    setDraftFilename('')
    setDraftTitle('')
    setDraftIssuer('')
    setDraftDate('')
    setDraftCredentialId('')
    setFormError('')
  }

  const closeModal = () => {
    setIsModalOpen(false)
    resetDraft()
  }

  useEffect(() => {
    if (!isModalOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isModalOpen])

  const loadSelectedFile = async (file: File, openModalAfter = false) => {
    if (!file.type.startsWith('image/')) {
      setFormError('Please select an image file (PNG, JPG, or WEBP).')
      return
    }
    try {
      const dataUrl = await readFileAsDataUrl(file)
      setDraftImageSrc(dataUrl)
      setDraftFilename(file.name)
      if (!draftTitle.trim()) {
        setDraftTitle(formatFilenameAsTitle(file.name))
      }
      setFormError('')
      if (openModalAfter) {
        setIsModalOpen(true)
      }
    } catch {
      setFormError('Could not load the selected image file.')
    }
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!draftImageSrc) {
      setFormError('Please select a certificate image to upload.')
      return
    }

    const title =
      draftTitle.trim() ||
      (draftFilename
        ? formatFilenameAsTitle(draftFilename)
        : 'Certification')

    onAddCertificate({
      title,
      issuer: draftIssuer.trim() || 'Issuing Organization',
      recipient: 'Haiko Jay Abuloc',
      completionDate: draftDate.trim() || 'Completed',
      credentialId: draftCredentialId.trim() || undefined,
      imageSrc: draftImageSrc,
    })

    closeModal()
  }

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

              <div className="flex flex-wrap items-center gap-4">
                <span className="font-mono text-xs tabular-nums text-white/60">
                  {certificates.length}{' '}
                  {certificates.length === 1 ? 'Certificate' : 'Certificates'}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    resetDraft()
                    setIsModalOpen(true)
                  }}
                  className="inline-flex min-h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-white/25 bg-white px-4 py-2 text-xs font-semibold text-[#07080D] transition-colors hover:bg-[#2EE6D6] hover:border-[#2EE6D6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EE6D6]"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Certificate</span>
                </button>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={80}>
            <div
              className={`grid gap-6 ${
                certificates.length === 1
                  ? 'md:grid-cols-2'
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

                        {cert.isUserAdded && (
                          <button
                            type="button"
                            onClick={() => onRemoveCertificate(cert.id)}
                            aria-label={`Remove ${cert.title} certificate`}
                            className="inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap text-xs text-white/50 transition-colors hover:text-rose-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Remove</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                )
              })}

              {/* Interactive Upload Card for Adding More Certifications */}
              <button
                type="button"
                onClick={() => {
                  resetDraft()
                  setIsModalOpen(true)
                }}
                onDragOver={(event) => {
                  event.preventDefault()
                  setIsDraggingCard(true)
                }}
                onDragLeave={() => setIsDraggingCard(false)}
                onDrop={(event) => {
                  event.preventDefault()
                  setIsDraggingCard(false)
                  const file = event.dataTransfer.files?.[0]
                  if (file) {
                    void loadSelectedFile(file, true)
                  }
                }}
                className={`group flex min-h-[340px] flex-col items-center justify-center rounded-2xl border border-dashed p-8 text-center transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2EE6D6] ${
                  isDraggingCard
                    ? 'border-[#2EE6D6] bg-[#2EE6D6]/10'
                    : 'border-white/20 bg-[#0A1120]/65 hover:border-[#2EE6D6]/60 hover:bg-[#0D172B]/80'
                }`}
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/[0.04] text-white/75 transition-transform duration-200 group-hover:scale-105 group-hover:text-[#2EE6D6]">
                  <Upload className="h-6 w-6" />
                </span>
                <span className="font-display mt-5 text-xl font-medium text-white">
                  Add Another Certification
                </span>
                <span className="mt-2 max-w-xs text-sm leading-relaxed text-white/60">
                  Click to upload or drop a certificate image here with issuer,
                  completion date, and credential details.
                </span>
              </button>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Add Certificate Modal */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-certificate-heading"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060D]/85 p-4 backdrop-blur-xl sm:p-6"
          onClick={closeModal}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#0B1222] shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
              <h3
                id="add-certificate-heading"
                className="font-display text-lg font-semibold text-white"
              >
                Add Certification
              </h3>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close add certificate dialog"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white/80 transition-colors hover:bg-white hover:text-[#07080D]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-6">
              <div>
                <button
                  type="button"
                  onClick={() => modalInputRef.current?.click()}
                  onDragOver={(event) => {
                    event.preventDefault()
                    setIsDraggingModal(true)
                  }}
                  onDragLeave={() => setIsDraggingModal(false)}
                  onDrop={(event) => {
                    event.preventDefault()
                    setIsDraggingModal(false)
                    const file = event.dataTransfer.files?.[0]
                    if (file) {
                      void loadSelectedFile(file, false)
                    }
                  }}
                  className={`flex w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-dashed p-4 text-center transition-colors ${
                    isDraggingModal
                      ? 'border-[#2EE6D6] bg-[#2EE6D6]/10'
                      : 'border-white/20 bg-[#070C18] hover:border-white/40'
                  }`}
                >
                  {draftImageSrc ? (
                    <div className="w-full space-y-2">
                      <img
                        src={draftImageSrc}
                        alt="Selected certificate preview"
                        className="mx-auto max-h-44 rounded-lg object-contain"
                      />
                      <p className="font-mono truncate text-xs text-[#2EE6D6]">
                        {draftFilename} · Click to replace
                      </p>
                    </div>
                  ) : (
                    <div className="py-4">
                      <Upload className="mx-auto h-6 w-6 text-[#2EE6D6]" />
                      <p className="mt-2 text-sm font-medium text-white">
                        Choose or drop certificate image
                      </p>
                      <p className="mt-1 text-xs text-white/55">
                        PNG, JPG, or WEBP
                      </p>
                    </div>
                  )}
                </button>
                <input
                  ref={modalInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(event) => {
                    const file = event.target.files?.[0]
                    if (file) {
                      void loadSelectedFile(file, false)
                      event.target.value = ''
                    }
                  }}
                />
              </div>

              <div>
                <label
                  htmlFor={titleInputId}
                  className="block text-xs font-medium text-white/75"
                >
                  Certificate Title
                </label>
                <input
                  id={titleInputId}
                  type="text"
                  value={draftTitle}
                  onChange={(event) => setDraftTitle(event.target.value)}
                  placeholder="e.g. Introduction to Cybersecurity"
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070C18] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#2EE6D6] focus:outline-none"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor={issuerInputId}
                    className="block text-xs font-medium text-white/75"
                  >
                    Issuing Organization
                  </label>
                  <input
                    id={issuerInputId}
                    type="text"
                    value={draftIssuer}
                    onChange={(event) => setDraftIssuer(event.target.value)}
                    placeholder="e.g. Cisco Networking Academy"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070C18] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#2EE6D6] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor={dateInputId}
                    className="block text-xs font-medium text-white/75"
                  >
                    Completion Date
                  </label>
                  <input
                    id={dateInputId}
                    type="text"
                    value={draftDate}
                    onChange={(event) => setDraftDate(event.target.value)}
                    placeholder="e.g. 26 May 2026"
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#070C18] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#2EE6D6] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor={credentialInputId}
                  className="block text-xs font-medium text-white/75"
                >
                  Credential ID (Optional)
                </label>
                <input
                  id={credentialInputId}
                  type="text"
                  value={draftCredentialId}
                  onChange={(event) => setDraftCredentialId(event.target.value)}
                  placeholder="e.g. 50d01ce9-bb48-4faa-bf4b-ea411ada8763"
                  className="font-mono mt-1.5 w-full rounded-lg border border-white/15 bg-[#070C18] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-[#2EE6D6] focus:outline-none"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs text-rose-400">
                  {formError}
                </p>
              )}

              <div className="flex items-center justify-end gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="min-h-10 rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="min-h-10 rounded-lg bg-[#2EE6D6] px-5 py-2 text-xs font-semibold text-[#07080D] transition-colors hover:bg-white"
                >
                  Save Certificate
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  )
}
