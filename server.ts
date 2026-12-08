import fs from 'node:fs'
import path from 'node:path'
import express from 'express'
import type { Request, Response } from 'express'
import { Resend } from 'resend'

function loadLocalEnvFile() {
  const envPath = path.resolve(process.cwd(), '.env')
  if (!fs.existsSync(envPath)) return
  const content = fs.readFileSync(envPath, 'utf-8')
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim()
    if (!line || line.startsWith('#')) continue
    const eqIndex = line.indexOf('=')
    if (eqIndex <= 0) continue
    const key = line.slice(0, eqIndex).trim()
    let value = line.slice(eqIndex + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    if (process.env[key] === undefined) {
      process.env[key] = value
    }
  }
}

loadLocalEnvFile()

const PORT = Number(process.env.PORT) || 3000
const HOST = '0.0.0.0'
const IS_PROD = process.env.NODE_ENV === 'production'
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

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for']
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim()
  }
  return req.ip || req.socket.remoteAddress || 'unknown'
}

interface ContactPayload {
  name?: unknown
  email?: unknown
  subject?: unknown
  message?: unknown
  website?: unknown
}

async function handleContactPost(req: Request, res: Response) {
  const body = (req.body ?? {}) as ContactPayload

  // Silently drop automated honeypot submissions
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    res.status(200).json({ ok: true })
    return
  }

  const clientIp = getClientIp(req)
  if (isRateLimited(clientIp)) {
    res.status(429).json({
      error: 'Too many messages sent recently. Please wait a few minutes or use the direct email link.',
    })
    return
  }

  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const rawSubject = typeof body.subject === 'string' ? body.subject.trim() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''

  if (name.length < 2 || name.length > 100) {
    res.status(400).json({ error: 'Please enter your name (2–100 characters).' })
    return
  }

  if (
    email.length === 0 ||
    email.length > 254 ||
    /[\r\n]/.test(email) ||
    !EMAIL_REGEX.test(email)
  ) {
    res.status(400).json({ error: 'Please provide a valid email address.' })
    return
  }

  if (rawSubject.length > 140 || /[\r\n]/.test(rawSubject)) {
    res.status(400).json({ error: 'Subject must be 140 characters or fewer.' })
    return
  }

  if (message.length < 10 || message.length > 4000) {
    res.status(400).json({
      error: 'Please write a message between 10 and 4,000 characters.',
    })
    return
  }

  const apiKey = process.env.RESEND_API_KEY?.trim()
  if (!apiKey) {
    res.status(503).json({
      error:
        'Email delivery is not configured yet (missing RESEND_API_KEY). You can still reach out directly via the email button.',
    })
    return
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
      res.status(502).json({
        error: 'Unable to deliver your message right now. Please try again or email directly.',
      })
      return
    }

    res.status(200).json({ ok: true, id: data?.id ?? null })
  } catch (err) {
    console.error('Unexpected error sending contact email:', err)
    res.status(500).json({
      error: 'Something went wrong while sending your message. Please try again later.',
    })
  }
}

async function startServer() {
  const app = express()
  app.disable('x-powered-by')
  app.use(express.json({ limit: '16kb' }))

  app.post('/api/contact', handleContactPost)

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite')
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    })
    app.use(vite.middlewares)
  } else {
    const distDir = path.resolve(process.cwd(), 'dist')
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir))
      app.use((req, res, next) => {
        if (req.method !== 'GET' || req.path.startsWith('/api')) {
          next()
          return
        }
        res.sendFile(path.join(distDir, 'index.html'))
      })
    }
  }

  app.listen(PORT, HOST, () => {
    console.log(`Server listening on http://${HOST}:${PORT}`)
  })
}

startServer().catch((err) => {
  console.error('Failed to start server:', err)
  process.exit(1)
})
