import { NextResponse } from 'next/server'
import {
  sendDataLiveContactEmailsViaResend,
  type DataLiveContactEmailPayload,
} from '@/lib/email/resend'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readOptionalTrimmedString(value: unknown, maxLength: number): string | undefined {
  if (typeof value !== 'string') return undefined
  const trimmed = value.trim()
  return trimmed.length > 0 ? trimmed.slice(0, maxLength) : undefined
}

function parseAndValidatePayload(
  body: Record<string, unknown>
): { ok: true; data: DataLiveContactEmailPayload } | { ok: false; error: string } {
  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim() : ''
  const message = typeof body.message === 'string' ? body.message.trim() : ''

  if (fullName.length < 2 || fullName.length > 120) {
    return { ok: false, error: 'Please enter your full name (at least 2 characters).' }
  }

  if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
    return { ok: false, error: 'Please enter a valid work email address.' }
  }

  if (message.length < 2 || message.length > 5000) {
    return { ok: false, error: 'Please enter a brief description of your requirements.' }
  }

  return {
    ok: true,
    data: {
      fullName,
      email,
      message,
      phone: readOptionalTrimmedString(body.phone, 40),
      company: readOptionalTrimmedString(body.company, 120),
      industry: readOptionalTrimmedString(body.industry, 120),
      service: readOptionalTrimmedString(body.service, 160),
      subject: readOptionalTrimmedString(body.subject, 160),
      leadSource: readOptionalTrimmedString(body.leadSource, 160),
    },
  }
}

export async function POST(req: Request) {
  let rawBody: unknown
  try {
    rawBody = await req.json()
  } catch {
    return NextResponse.json({ message: 'Invalid JSON request body.' }, { status: 400 })
  }

  if (!rawBody || typeof rawBody !== 'object' || Array.isArray(rawBody)) {
    return NextResponse.json({ message: 'Invalid request payload.' }, { status: 400 })
  }

  const parsed = parseAndValidatePayload(rawBody as Record<string, unknown>)
  if (!parsed.ok) {
    return NextResponse.json({ message: parsed.error }, { status: 400 })
  }

  try {
    await sendDataLiveContactEmailsViaResend(parsed.data)
    return NextResponse.json(
      { message: 'Contact request submitted successfully' },
      { status: 200 }
    )
  } catch (error) {
    console.error('[DataLive Contact API] Resend delivery failed:', error)
    const message =
      error instanceof Error && error.message.includes('not configured')
        ? error.message
        : 'Unable to send your inquiry right now. Please try again or reach out via WhatsApp.'
    return NextResponse.json({ message }, { status: 502 })
  }
}
