/**
 * Contact form validation, escaping, and best-effort rate limiting for serverless.
 */

export const FIELD_LIMITS = {
  name: 200,
  email: 254,
  subject: 200,
  message: 10_000,
  communityCode: 100,
  source: 100,
} as const

const EMAIL_PATTERN =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/

/** Characters that must not appear in a mailto href even after validation. */
const EMAIL_DISALLOWED = /[\s<>"']/ 

export type ValidatedContactPayload = {
  name: string
  email: string
  subject: string
  message: string
  newsletterSignup: boolean
  communityCode?: string
  source?: string
}

export type ContactValidationResult =
  | { ok: true; data: ValidatedContactPayload }
  | { ok: false }

/**
 * Escape HTML special characters for email body and subject.
 */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

/**
 * Escape then convert newlines to &lt;br&gt; for HTML message blocks.
 */
export function formatMessageHtml(message: string): string {
  return escapeHtml(message).replace(/\r\n|\n|\r/g, '<br>')
}

/**
 * Safe mailto href from a validated email address.
 */
export function mailtoHref(email: string): string {
  return `mailto:${encodeURIComponent(email)}`
}

function isNonEmptyString(value: unknown, maxLength: number): value is string {
  return typeof value === 'string' && value.trim().length > 0 && value.length <= maxLength
}

function optionalString(value: unknown, maxLength: number): string | undefined {
  if (value === undefined || value === null || value === '') {
    return undefined
  }
  if (typeof value !== 'string' || value.length > maxLength) {
    return undefined
  }
  return value
}

/**
 * Parse and validate JSON body fields. Returns generic failure for any invalid input.
 */
export function parseContactBody(body: unknown): ContactValidationResult {
  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false }
  }

  const record = body as Record<string, unknown>
  const { name, email, subject, message, newsletterSignup, communityCode, source } = record

  if (!isNonEmptyString(name, FIELD_LIMITS.name)) {
    return { ok: false }
  }
  if (!isNonEmptyString(email, FIELD_LIMITS.email)) {
    return { ok: false }
  }
  if (!EMAIL_PATTERN.test(email.trim()) || EMAIL_DISALLOWED.test(email)) {
    return { ok: false }
  }
  if (!isNonEmptyString(subject, FIELD_LIMITS.subject)) {
    return { ok: false }
  }
  if (!isNonEmptyString(message, FIELD_LIMITS.message)) {
    return { ok: false }
  }
  if (message.trim().length < 10) {
    return { ok: false }
  }

  if (newsletterSignup !== undefined && typeof newsletterSignup !== 'boolean') {
    return { ok: false }
  }

  const community = optionalString(communityCode, FIELD_LIMITS.communityCode)
  if (communityCode !== undefined && communityCode !== null && communityCode !== '' && community === undefined) {
    return { ok: false }
  }

  const sourceVal = optionalString(source, FIELD_LIMITS.source)
  if (source !== undefined && source !== null && source !== '' && sourceVal === undefined) {
    return { ok: false }
  }

  return {
    ok: true,
    data: {
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
      newsletterSignup: newsletterSignup === true,
      communityCode: community,
      source: sourceVal,
    },
  }
}

/** Honeypot field name — must match the contact form. */
export const HONEYPOT_FIELD = '_hp_company'

/**
 * True when the honeypot was filled (bot); caller should return success without sending mail.
 */
export function isHoneypotTripped(body: unknown): boolean {
  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    return false
  }
  const value = (body as Record<string, unknown>)[HONEYPOT_FIELD]
  return typeof value === 'string' && value.trim().length > 0
}

/** Best-effort in-memory rate limit (per serverless instance; resets on cold start). */
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000
const RATE_LIMIT_MAX = 5
const rateLimitBuckets = new Map<string, { count: number; windowStart: number }>()

export function checkRateLimit(clientKey: string): { allowed: boolean } {
  const now = Date.now()
  const bucket = rateLimitBuckets.get(clientKey)

  if (!bucket || now - bucket.windowStart >= RATE_LIMIT_WINDOW_MS) {
    rateLimitBuckets.set(clientKey, { count: 1, windowStart: now })
    return { allowed: true }
  }

  if (bucket.count >= RATE_LIMIT_MAX) {
    return { allowed: false }
  }

  bucket.count += 1
  return { allowed: true }
}

/** Visible for unit tests only. */
export function resetRateLimitForTests(): void {
  rateLimitBuckets.clear()
}

export function resolveClientIp(
  forwardedFor: string | null,
  realIp: string | null
): string {
  if (forwardedFor) {
    const first = forwardedFor.split(',')[0]?.trim()
    if (first) {
      return first
    }
  }
  if (realIp?.trim()) {
    return realIp.trim()
  }
  return 'unknown'
}

export type NotificationEmailContent = {
  subject: string
  html: string
  text: string
}

/**
 * Build notification email with escaped user content in HTML and subject.
 */
export function buildNotificationEmail(data: ValidatedContactPayload): NotificationEmailContent {
  const safeName = escapeHtml(data.name)
  const safeEmail = escapeHtml(data.email)
  const safeSubject = escapeHtml(data.subject)
  const safeMessageHtml = formatMessageHtml(data.message)
  const href = mailtoHref(data.email)

  const communityBlock = data.communityCode
    ? `<p><strong>Community Code:</strong> <code style="background: #e5e7eb; padding: 2px 6px; border-radius: 4px;">${escapeHtml(data.communityCode)}</code></p>`
    : ''
  const sourceBlock = data.source
    ? `<p><strong>Source:</strong> ${escapeHtml(data.source)}</p>`
    : ''

  const sentAt = new Date().toLocaleString()

  const html = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb; border-bottom: 2px solid #e5e7eb; padding-bottom: 10px;">
            New Contact Form Submission
          </h2>
          
          <div style="background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong style="color: #374151;">Name:</strong> ${safeName}</p>
            <p><strong style="color: #374151;">Email:</strong> <a href="${href}" style="color: #2563eb;">${safeEmail}</a></p>
            <p><strong style="color: #374151;">Subject:</strong> ${safeSubject}</p>
            <p><strong style="color: #374151;">Message:</strong></p>
            <div style="background: white; padding: 15px; border-radius: 6px; border-left: 4px solid #2563eb;">
              ${safeMessageHtml}
            </div>
          </div>
          
          <div style="background: #f3f4f6; padding: 15px; border-radius: 6px; font-size: 14px;">
            ${communityBlock}
            ${sourceBlock}
            <p><strong>Newsletter Signup:</strong> ${data.newsletterSignup ? 'Yes' : 'No'}</p>
          </div>
          
          <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; font-size: 12px; color: #6b7280;">
            <p>This email was sent from the contact form on sheridanrichey.com</p>
            <p>Sent at: ${escapeHtml(sentAt)}</p>
          </div>
        </div>
      `

  const text = `New Contact Form Submission

Name: ${data.name}
Email: ${data.email}
Subject: ${data.subject}
Message: ${data.message}
${data.communityCode ? `Community Code: ${data.communityCode}\n` : ''}${data.source ? `Source: ${data.source}\n` : ''}Newsletter Signup: ${data.newsletterSignup ? 'Yes' : 'No'}

Sent from sheridanrichey.com at ${sentAt}
`

  return {
    subject: `Contact Form: ${safeSubject}`,
    html,
    text,
  }
}