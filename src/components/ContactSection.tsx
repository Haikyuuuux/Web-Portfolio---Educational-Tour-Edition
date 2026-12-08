import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Loader2,
  Mail,
  Send,
} from 'lucide-react'
import { useId, useState, type FormEvent } from 'react'
import { CONTACT_INFO, SOCIAL_LINKS, type SocialPlatform } from '../data/tourData'
import { ScrollReveal } from './ScrollReveal'

function SocialBrandIcon({ platform }: { platform: SocialPlatform }) {
  switch (platform) {
    case 'linkedin':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 fill-current"
        >
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      )
    case 'github':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 fill-current"
        >
          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
        </svg>
      )
    case 'facebook':
      return (
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 fill-current"
        >
          <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
        </svg>
      )
  }
}

export function ContactSection() {
  const nameId = useId()
  const emailId = useId()
  const subjectId = useId()
  const messageId = useId()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [website, setWebsite] = useState('')

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')
  const [copiedEmail, setCopiedEmail] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2200)
    } catch {
      // Clipboard blocked in some iframe contexts; mailto button remains available
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === 'submitting') return

    setStatus('submitting')
    setFeedback('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          website,
        }),
      })

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean
        error?: string
      }

      if (!response.ok) {
        setStatus('error')
        const fallbackMessage =
          response.status === 404 || response.status === 405
            ? `Contact endpoint (/api/contact) is unavailable (HTTP ${response.status}). Make sure api/contact.ts is deployed on Vercel or run locally with npm run dev.`
            : `Unable to send your message right now (HTTP ${response.status}). Please try again or email directly.`
        setFeedback(data.error || fallbackMessage)
        return
      }

      setStatus('success')
      setFeedback("Message sent! Thanks for reaching out — I'll reply as soon as I can.")
      setName('')
      setEmail('')
      setSubject('')
      setMessage('')
      setWebsite('')
    } catch {
      setStatus('error')
      setFeedback(
        'Network error while sending your message. Please try again or use the direct email link.',
      )
    }
  }

  return (
    <section
      id="contact"
      className="relative z-40 scroll-mt-20 border-t border-white/10 bg-[#050814]/82 py-24 backdrop-blur-md sm:py-28 lg:-mt-[6vh] lg:rounded-t-[2.25rem] lg:shadow-[0_-40px_110px_rgba(4,6,13,0.92)]"
    >
      {/* Ambient accent radial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden lg:rounded-t-[2.25rem]"
      >
        <div
          className="absolute -top-24 right-1/4 h-72 w-96 rounded-full blur-[120px]"
          style={{ backgroundColor: 'rgba(46, 230, 214, 0.12)' }}
        />
        <div
          className="absolute bottom-0 left-1/6 h-64 w-80 rounded-full blur-[120px]"
          style={{ backgroundColor: 'rgba(142, 132, 255, 0.12)' }}
        />
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-10">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Direct Email + Social Media Links */}
          <ScrollReveal className="lg:col-span-5">
            <div>
              <p className="font-mono text-[11px] tracking-[0.22em] text-[#2EE6D6] uppercase">
                Get in touch
              </p>
              <h2 className="font-display mt-3 text-3xl font-medium tracking-[-0.03em] text-white [text-wrap:balance] sm:text-5xl">
                {CONTACT_INFO.heading}
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/65 sm:text-base">
                {CONTACT_INFO.subtitle}
              </p>

              {/* Direct Email Card */}
              <div className="mt-8 rounded-2xl border border-white/12 bg-[#070E1E]/85 p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#2EE6D6]/30 bg-[#2EE6D6]/10 text-[#2EE6D6]">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-white/55">Direct Email</p>
                      <a
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="font-mono block truncate text-sm font-medium text-white transition-colors hover:text-[#2EE6D6]"
                      >
                        {CONTACT_INFO.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <a
                    href={`mailto:${CONTACT_INFO.email}`}
                    className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold whitespace-nowrap text-[#07080D] transition-colors hover:bg-[#2EE6D6]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>Open Mail App</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium whitespace-nowrap text-white/85 transition-colors hover:border-white/35 hover:bg-white/10"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#2EE6D6]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy Address</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Social Media Platforms (clickable icons only) */}
              <div className="mt-8">
                <p className="text-xs font-medium tracking-wide text-white/55">
                  Connect on Social Media
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      title={`${social.name} (${social.handle})`}
                      className="group flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-[#070E1E]/80 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/35 hover:bg-[#0B152B] focus-visible:ring-2 focus-visible:ring-[#2EE6D6] focus-visible:outline-none"
                      style={{ color: social.accentHex }}
                    >
                      <SocialBrandIcon platform={social.id} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Resend Contact Form */}
          <ScrollReveal delayMs={120} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-white/12 bg-[#060C1A]/85 p-6 backdrop-blur-xl sm:p-8"
            >
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/10 pb-4">
                <h3 className="font-display text-xl font-medium text-white sm:text-2xl">
                  Send a Direct Message
                </h3>
                <span className="text-xs text-white/50">
                  Delivered straight to my inbox
                </span>
              </div>

              {/* Honeypot field for bot filtering */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(event) => setWebsite(event.target.value)}
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor={nameId}
                    className="mb-2 block text-xs font-medium text-white/75"
                  >
                    Your Name
                  </label>
                  <input
                    id={nameId}
                    name="name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Juan Dela Cruz"
                    className="w-full rounded-xl border border-white/15 bg-[#040812]/80 px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#2EE6D6] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor={emailId}
                    className="mb-2 block text-xs font-medium text-white/75"
                  >
                    Your Email
                  </label>
                  <input
                    id={emailId}
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="haikoooojay@example.com"
                    className="w-full rounded-xl border border-white/15 bg-[#040812]/80 px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#2EE6D6] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor={subjectId}
                  className="mb-2 block text-xs font-medium text-white/75"
                >
                  Subject <span className="text-white/40">(optional)</span>
                </label>
                <input
                  id={subjectId}
                  name="subject"
                  type="text"
                  maxLength={140}
                  value={subject}
                  onChange={(event) => setSubject(event.target.value)}
                  placeholder="Internship inquiry, collaboration, or project question"
                  className="w-full rounded-xl border border-white/15 bg-[#040812]/80 px-4 py-3 text-sm text-white placeholder:text-white/30 transition-colors focus:border-[#2EE6D6] focus:outline-none"
                />
              </div>

              <div className="mt-5">
                <label
                  htmlFor={messageId}
                  className="mb-2 block text-xs font-medium text-white/75"
                >
                  Message
                </label>
                <textarea
                  id={messageId}
                  name="message"
                  required
                  minLength={10}
                  maxLength={4000}
                  rows={5}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Write your message here..."
                  className="w-full resize-y rounded-xl border border-white/15 bg-[#040812]/80 px-4 py-3 text-sm leading-relaxed text-white placeholder:text-white/30 transition-colors focus:border-[#2EE6D6] focus:outline-none"
                />
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-[#2EE6D6]/35 bg-[#2EE6D6]/10 px-4 py-3 text-sm text-[#A5F8F0]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2EE6D6]" />
                  <span>{feedback}</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-3 rounded-xl border border-[#FB7185]/35 bg-[#FB7185]/10 px-4 py-3 text-sm text-[#FECDD3]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FB7185]" />
                  <div className="space-y-1">
                    <p>{feedback}</p>
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-white underline underline-offset-4 hover:text-[#2EE6D6]"
                    >
                      <span>Email {CONTACT_INFO.email} directly</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-white/45">
                  Replies go straight to your email address.
                </p>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[#2EE6D6] px-6 py-2.5 text-sm font-semibold whitespace-nowrap text-[#050814] transition-all hover:bg-[#5CF0E3] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
