import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  buildNotificationEmail,
  checkRateLimit,
  escapeHtml,
  formatMessageHtml,
  HONEYPOT_FIELD,
  isHoneypotTripped,
  mailtoHref,
  parseContactBody,
  resetRateLimitForTests,
} from './contact-form-security.ts'

const validPayload = {
  name: 'Alex User',
  email: 'alex@example.com',
  subject: 'General Inquiry',
  message: 'Hello, this is a valid test message.',
}

describe('escapeHtml and formatMessageHtml', () => {
  it('escapes HTML injection', () => {
    assert.equal(escapeHtml('<script>alert(1)</script>'), '&lt;script&gt;alert(1)&lt;/script&gt;')
    assert.equal(escapeHtml('a & b'), 'a &amp; b')
  })

  it('escapes before newline breaks', () => {
    const raw = 'line1\n<img onerror=x>'
    assert.equal(formatMessageHtml(raw), 'line1<br>&lt;img onerror=x&gt;')
  })
})

describe('mailtoHref', () => {
  it('encodes special characters safely', () => {
    assert.equal(mailtoHref('user+tag@example.com'), 'mailto:user%2Btag%40example.com')
  })
})

describe('parseContactBody', () => {
  it('accepts valid payloads', () => {
    const result = parseContactBody(validPayload)
    assert.equal(result.ok, true)
    if (result.ok) {
      assert.equal(result.data.name, 'Alex User')
    }
  })

  it('rejects non-string fields', () => {
    assert.equal(parseContactBody({ ...validPayload, name: 42 }).ok, false)
    assert.equal(parseContactBody({ ...validPayload, email: ['a@b.c'] }).ok, false)
  })

  it('rejects invalid email', () => {
    assert.equal(parseContactBody({ ...validPayload, email: 'not-an-email' }).ok, false)
    assert.equal(
      parseContactBody({ ...validPayload, email: 'evil"><script@x.com' }).ok,
      false
    )
  })

  it('rejects short messages', () => {
    assert.equal(parseContactBody({ ...validPayload, message: 'short' }).ok, false)
  })
})

describe('isHoneypotTripped', () => {
  it('detects filled honeypot', () => {
    assert.equal(isHoneypotTripped({ [HONEYPOT_FIELD]: 'bot filled this' }), true)
    assert.equal(isHoneypotTripped({ [HONEYPOT_FIELD]: '' }), false)
    assert.equal(isHoneypotTripped(validPayload), false)
  })
})

describe('checkRateLimit', () => {
  it('blocks after max requests in window', () => {
    resetRateLimitForTests()
    const key = 'test-ip'
    for (let i = 0; i < 5; i++) {
      assert.equal(checkRateLimit(key).allowed, true)
    }
    assert.equal(checkRateLimit(key).allowed, false)
    resetRateLimitForTests()
  })
})

describe('buildNotificationEmail', () => {
  it('does not contain raw HTML from user input', () => {
    const malicious = {
      ...validPayload,
      name: '<b>Name</b>',
      email: 'safe@example.com',
      subject: '</title><img src=x onerror=alert(1)>',
      message: '<script>alert("xss")</script>',
    }
    const parsed = parseContactBody(malicious)
    assert.equal(parsed.ok, true)
    if (!parsed.ok) return
    const email = buildNotificationEmail(parsed.data)
    assert.ok(!email.html.includes('<script>'))
    assert.ok(email.html.includes('&lt;script&gt;'))
    assert.ok(email.subject.includes('&lt;/title&gt;'))
    assert.ok(email.html.includes(`href="${mailtoHref('safe@example.com')}"`))
  })
})