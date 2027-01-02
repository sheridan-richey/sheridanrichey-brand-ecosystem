/**
 * HTTP security headers for sheridanrichey.com.
 * Used by next.config.js headers(); keep website/vercel.json in sync for edge/CDN paths.
 */

/** @type {readonly string[]} */
const SITE_ORIGINS = [
  'https://www.sheridanrichey.com',
  'https://sheridanrichey.com',
]

const HSTS = 'max-age=63072000; includeSubDomains'

const REFERRER_POLICY = 'strict-origin-when-cross-origin'

/** Restrictive feature policy for a content/marketing site. */
const PERMISSIONS_POLICY = [
  'accelerometer=()',
  'camera=()',
  'geolocation=()',
  'gyroscope=()',
  'magnetometer=()',
  'microphone=()',
  'payment=()',
  'usb=()',
  'interest-cohort=()',
].join(', ')

/**
 * Build Content-Security-Policy for this app:
 * - Next.js hydration (script-src unsafe-inline / unsafe-eval)
 * - Tailwind (style-src unsafe-inline)
 * - Self-hosted images/fonts; @vercel/analytics via same-origin /_vercel/insights/*
 * - Contact form POST to same-origin /api/contact
 *
 * @param {{ reportOnly?: boolean }} [options]
 */
function buildContentSecurityPolicy(options = {}) {
  const directives = [
    "default-src 'self'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "object-src 'none'",
    "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    "connect-src 'self'",
    "manifest-src 'self'",
    "media-src 'self'",
    "worker-src 'self' blob:",
    "frame-src 'self' https://sheridanrichey.substack.com",
  ]

  return directives.join('; ')
}

/** @param {boolean} [enforce=true] When false, callers should use Report-Only header name. */
function getCspHeaderValue(enforce = true) {
  return buildContentSecurityPolicy({ reportOnly: !enforce })
}

/**
 * Headers applied to all matched routes (pages, API, static via Next).
 * @returns {{ key: string, value: string }[]}
 */
function getSecurityHeaders() {
  const csp = getCspHeaderValue(true)
  return [
    { key: 'Content-Security-Policy', value: csp },
    { key: 'Referrer-Policy', value: REFERRER_POLICY },
    { key: 'Permissions-Policy', value: PERMISSIONS_POLICY },
    { key: 'Strict-Transport-Security', value: HSTS },
    { key: 'X-Content-Type-Options', value: 'nosniff' },
    { key: 'X-Frame-Options', value: 'DENY' },
    { key: 'X-XSS-Protection', value: '1; mode=block' },
  ]
}

/**
 * Extra headers for exported security modules / tests.
 */
const SECURITY_HEADER_NAMES = {
  csp: 'content-security-policy',
  referrer: 'referrer-policy',
  permissions: 'permissions-policy',
  hsts: 'strict-transport-security',
}

module.exports = {
  SITE_ORIGINS,
  HSTS,
  REFERRER_POLICY,
  PERMISSIONS_POLICY,
  buildContentSecurityPolicy,
  getCspHeaderValue,
  getSecurityHeaders,
  SECURITY_HEADER_NAMES,
}