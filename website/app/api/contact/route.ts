import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'
import {
  buildNotificationEmail,
  checkRateLimit,
  isHoneypotTripped,
  parseContactBody,
  resolveClientIp,
} from '@/lib/contact-form-security'

const GENERIC_BAD_REQUEST = 'Invalid request. Please check your input and try again.'
const SUCCESS_MESSAGE =
  "Your message has been sent successfully! I'll get back to you soon."

export async function POST(request: NextRequest) {
  try {
    let body: unknown
    try {
      body = await request.json()
    } catch {
      return NextResponse.json({ error: GENERIC_BAD_REQUEST }, { status: 400 })
    }

    if (isHoneypotTripped(body)) {
      return NextResponse.json({
        success: true,
        message: SUCCESS_MESSAGE,
      })
    }

    const clientIp = resolveClientIp(
      request.headers.get('x-forwarded-for'),
      request.headers.get('x-real-ip')
    )
    const rate = checkRateLimit(clientIp)
    if (!rate.allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      )
    }

    const parsed = parseContactBody(body)
    if (!parsed.ok) {
      return NextResponse.json({ error: GENERIC_BAD_REQUEST }, { status: 400 })
    }

    if (!process.env.RESEND_API_KEY) {
      console.error('Contact API: RESEND_API_KEY is not configured')
      return NextResponse.json(
        { error: 'Email service not configured' },
        { status: 500 }
      )
    }

    const resend = new Resend(process.env.RESEND_API_KEY)
    const notification = buildNotificationEmail(parsed.data)

    const emailData = {
      from: process.env.FROM_EMAIL || 'Contact Form <noreply@sheridanrichey.com>',
      to: [process.env.TO_EMAIL || 'sheridan@sheridanrichey.com'],
      subject: notification.subject,
      html: notification.html,
      text: notification.text,
    }

    const { error } = await resend.emails.send(emailData)

    if (error) {
      console.error('Contact API: Resend send failed', { code: (error as { name?: string }).name })
      return NextResponse.json(
        { error: 'Failed to send email. Please try again later.' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: SUCCESS_MESSAGE,
    })
  } catch (error) {
    console.error(
      'Contact API: unexpected error',
      error instanceof Error ? error.message : 'unknown'
    )
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}