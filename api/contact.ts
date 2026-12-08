import { Resend } from 'resend'

const DEFAULT_TO_EMAIL = 'haikoooojay@gmail.com'
const DEFAULT_FROM_EMAIL = 'Portfolio Contact <onboarding@resend.dev>'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const RATE_LIMIT_MAX = 5

const rateLimitStore = new Map<string, { count: number; resetAt: number }>()

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
}

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const entry = rateLimitStore.get(ip)
  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS })
    return false
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return true
  }
  entry.count += 1
  return false
}

export interface ContactPayload {
  name?: unknown
  email?: unknown
  subject?: unknown
  message?: unknown
  website?: unknown
}

export interface ContactResult {
  status: number
  body: Record<string, unknown>
}

export async function processContactSubmission(
  rawBody: unknown,
  clientIp: string,
): Promise<ContactResult> {
  const body = (rawBody ?? {}) as ContactPayload

  // Silently drop automated honeypot submissions
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return { status: 200, body: { ok: true } }
  }

  if (isRateLimited(clientIp)) {
    return {
      status: 429,
      body: {
        error:
          'Too many messages sent recently. Please wait a few minutes or use the direct email link.',
      },
    }
  }

  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const rawSubject = typeof body.subject === 'string' ? body.subject.trim() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''

  if (name.length < 2 || name.length > 100) {
    return {
      status: 400,
      body: { error: 'Please enter your name (2–100 characters).' },
    }
  }

  if (
    email.length === 0 ||
    email.length > 254 ||
    /[\r\n]/.test(email) ||
    !EMAIL_REGEX.test(email)
  ) {
    return {
      status: 400,
      body: { error: 'Please provide a valid email address.' },
    }
  }

  if (rawSubject.length > 140 || /[\r\n]/.test(rawSubject)) {
    return {
      status: 400,
      body: { error: 'Subject must be 140 characters or fewer.' },
    }
  }

  if (message.length < 10 || message.length > 4000) {
    return {
      status: 400,
      body: {
        error: 'Please write a message between 10 and 4,000 characters.',
      },
    }
  }

  const apiKey = process.env.RESEND_API_KEY?.trim()
  if (!apiKey) {
    return {
      status: 503,
      body: {
        error:
          'Email delivery is not configured yet (missing RESEND_API_KEY). You can still reach out directly via the email button.',
      },
    }
  }

  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || DEFAULT_TO_EMAIL
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL
  const subject = rawSubject || `Portfolio message from ${name}`

  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safeSubject = escapeHtml(subject)
  const safeMessageHtml = escapeHtml(message).replaceAll('\n', '<br />')

  try {
    const resend = new Resend(apiKey)
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `[Portfolio] ${subject}`,
      text: `New message from ${name} (${email})\nSubject: ${subject}\n\n${message}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #070b14; color: #f4f6fb; border-radius: 12px; border: 1px solid #1e293b;">
          <p style="font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: #2ee6d6; margin: 0 0 12px;">Portfolio Contact</p>
          <h2 style="font-size: 20px; margin: 0 0 16px; color: #ffffff;">${safeSubject}</h2>
          <p style="font-size: 14px; color: #94a3b8; margin: 0 0 20px;">
            From <strong style="color: #ffffff;">${safeName}</strong> (&lt;${safeEmail}&gt;)
          </p>
          <div style="padding: 16px; background: #0d1526; border-radius: 8px; border: 1px solid #1e293b; font-size: 15px; line-height: 1.6; color: #e2e8f0;">
            ${safeMessageHtml}
          </div>
        </div>
      `,
    })

    if (error) {
      console.error('Resend API error:', error.message)
      return {
        status: 502,
        body: {
          error:
            'Resend rejected the email request. Check your RESEND_API_KEY and sender/recipient settings, or email directly.',
        },
      }
    }

    return { status: 200, body: { ok: true, id: data?.id ?? null } }
  } catch (err) {
    console.error('Unexpected error sending contact email:', err)
    return {
      status: 500,
      body: {
        error:
          'Something went wrong while sending your message. Please try again later.',
      },
    }
  }
}

interface VercelRequest {
  method?: string
  body?: unknown
  headers?: Record<string, string | string[] | undefined>
  socket?: { remoteAddress?: string }
  on?: (event: string, listener: (chunk: Buffer | string) => void) => void
}

interface VercelResponse {
  status: (code: number) => VercelResponse
  json: (payload: unknown) => void
  setHeader: (name: string, value: string) => void
}

function readRawBody(req: VercelRequest): Promise<string> {
  return new Promise((resolve, reject) => {
    if (typeof req.on !== 'function') {
      resolve('')
      return
    }
    let raw = ''
    req.on('data', (chunk: Buffer | string) => {
      raw += typeof chunk === 'string' ? chunk : chunk.toString('utf-8')
      if (raw.length > 16 * 1024) {
        reject(new Error('PAYLOAD_TOO_LARGE'))
      }
    })
    req.on('end', () => resolve(raw))
    req.on('error', (err: Buffer | string) => reject(err))
  })
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    res.status(405).json({ error: 'Method not allowed' })
    return
  }

  let parsedBody = req.body
  if (parsedBody === undefined) {
    try {
      const raw = await readRawBody(req)
      parsedBody = raw ? JSON.parse(raw) : {}
    } catch (err) {
      if (err instanceof Error && err.message === 'PAYLOAD_TOO_LARGE') {
        res.status(413).json({ error: 'Request payload too large.' })
        return
      }
      res.status(400).json({ error: 'Invalid JSON request body.' })
      return
    }
  } else if (typeof req.body === 'string') {
    if (req.body.length > 16 * 1024) {
      res.status(413).json({ error: 'Request payload too large.' })
      return
    }
    try {
      parsedBody = JSON.parse(req.body)
    } catch {
      res.status(400).json({ error: 'Invalid JSON request body.' })
      return
    }
  }

  const forwarded = req.headers?.['x-forwarded-for']
  const forwardedIp = Array.isArray(forwarded) ? forwarded[0] : forwarded
  const clientIp =
    (typeof forwardedIp === 'string' && forwardedIp.split(',')[0].trim()) ||
    req.socket?.remoteAddress ||
    'unknown'

  const result = await processContactSubmission(parsedBody, clientIp)
  res.status(result.status).json(result.body)
}
