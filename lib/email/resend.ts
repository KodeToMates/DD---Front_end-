import { CONTACT_INFO } from '@/data/contact'

const RESEND_API_URL = 'https://api.resend.com/emails'
const RESEND_TIMEOUT_MS = 10_000
const SITE_URL = 'https://dataliveintelligence.com'

export interface DataLiveContactEmailPayload {
  fullName: string
  email: string
  phone?: string
  company?: string
  industry?: string
  service?: string
  subject?: string
  message: string
  leadSource?: string
}

interface ResendSendRequest {
  from: string
  to: string[]
  reply_to?: string
  subject: string
  html: string
  text: string
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function stripLineBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').trim()
}

function getResendConfig() {
  const apiKey = process.env.RESEND_API_KEY?.trim()
  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim()
  const toEmails = (process.env.RESEND_TO_EMAIL ?? '')
    .split(',')
    .map((address) => address.trim())
    .filter(Boolean)

  if (!apiKey || !fromEmail || toEmails.length === 0) {
    throw new Error(
      'Resend email delivery is not configured on the server (missing RESEND_API_KEY, RESEND_FROM_EMAIL, or RESEND_TO_EMAIL).'
    )
  }

  return { apiKey, fromEmail, toEmails }
}

async function sendResendEmail(apiKey: string, payload: ResendSendRequest): Promise<{ id?: string }> {
  const response = await fetch(RESEND_API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
    body: JSON.stringify(payload),
  })

  const data = (await response.json().catch(() => null)) as
    | { id?: string; message?: string; name?: string }
    | null

  if (!response.ok) {
    const details = data?.message || data?.name || `HTTP ${response.status}`
    throw new Error(`Resend API error: ${details}`)
  }

  return data ?? {}
}

function buildTeamNotificationEmail(data: DataLiveContactEmailPayload): {
  subject: string
  html: string
  text: string
} {
  const safeName = escapeHtml(data.fullName)
  const safeEmail = escapeHtml(data.email)
  const safePhone = escapeHtml(data.phone || 'Not provided')
  const safeCompany = escapeHtml(data.company || 'Not provided')
  const safeIndustry = escapeHtml(data.industry || 'Not specified')
  const safeService = escapeHtml(data.service || data.subject || 'General BI Consultation')
  const safeLeadSource = escapeHtml(data.leadSource || 'DataLive Intelligence Website')
  const safeMessage = escapeHtml(data.message).replace(/\n/g, '<br />')

  const cleanTopic = stripLineBreaks(data.subject || data.service || data.fullName)
  const subject = `New DataLive Audit Inquiry: ${cleanTopic} — ${stripLineBreaks(data.fullName)}`
  const replyHref = `mailto:${encodeURIComponent(stripLineBreaks(data.email))}?subject=${encodeURIComponent(`Re: ${cleanTopic}`)}`
  const submittedAt = new Date().toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Asia/Kolkata',
  })

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>${escapeHtml(subject)}</title></head>
<body style="margin:0;padding:24px 0;background-color:#F0F9FF;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#101828;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F0F9FF;">
    <tr>
      <td align="center" style="padding:16px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;background-color:#FFFFFF;border:1px solid #BAE6FD;border-radius:20px;overflow:hidden;box-shadow:0 16px 40px rgba(8,126,139,0.12);">
          <tr>
            <td style="background:linear-gradient(135deg,#087E8B 0%,#0284C7 100%);padding:24px 28px;">
              <div style="font-size:20px;font-weight:700;color:#FFFFFF;letter-spacing:-0.02em;">
                DataLive <span style="color:#A5F3FC;">Intelligence</span>
              </div>
              <h1 style="margin:12px 0 4px;font-size:20px;font-weight:700;color:#FFFFFF;letter-spacing:-0.02em;">
                New Data &amp; BI Architecture Inquiry
              </h1>
              <p style="margin:0;font-size:13px;color:rgba(255,255,255,0.88);">
                Submitted via ${safeLeadSource}
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:28px;">
              <div style="background:#F0F9FF;border:1px solid #BAE6FD;border-radius:12px;padding:14px 16px;margin-bottom:22px;">
                <span style="display:block;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#0284C7;margin-bottom:4px;">Primary Focus</span>
                <span style="font-size:16px;font-weight:700;color:#101828;">${safeService}</span>
              </div>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;font-size:14px;">
                <tr>
                  <td style="padding:10px 0;color:#667085;width:140px;border-bottom:1px solid #EAECF0;">Full Name</td>
                  <td style="padding:10px 0;color:#101828;font-weight:600;border-bottom:1px solid #EAECF0;">${safeName}</td>
                </tr>
                <tr>
                  <td style="padding:10px 0;color:#667085;border-bottom:1px solid #EAECF0;">Work Email</td>
                  <td style="padding:10px 0;color:#0284C7;font-weight:600;border-bottom:1px solid #EAECF0;">
                    <a href="mailto:${safeEmail}" style="color:#0284C7;text-decoration:none;">${safeEmail}</a>
                  </td>
                </tr>
                <tr>
                  <td style="padding:10px 0;color:#667085;border-bottom:1px solid #EAECF0;">Phone / WhatsApp</td>
                  <td style="padding:10px 0;color:#101828;border-bottom:1px solid #EAECF0;">${safePhone}</td>
                </tr>
                <tr>
                  <td style="padding:10px 0;color:#667085;border-bottom:1px solid #EAECF0;">Company</td>
                  <td style="padding:10px 0;color:#101828;border-bottom:1px solid #EAECF0;">${safeCompany}</td>
                </tr>
                <tr>
                  <td style="padding:10px 0;color:#667085;border-bottom:1px solid #EAECF0;">Industry</td>
                  <td style="padding:10px 0;color:#101828;border-bottom:1px solid #EAECF0;">${safeIndustry}</td>
                </tr>
              </table>

              <div style="margin-top:20px;background:#F9FAFB;border:1px solid #EAECF0;border-radius:12px;padding:16px;">
                <span style="display:block;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#475467;margin-bottom:8px;">Current Bottlenecks &amp; Requirements</span>
                <div style="font-size:14px;line-height:1.65;color:#101828;">${safeMessage}</div>
              </div>

              <div style="margin-top:24px;text-align:center;">
                <a href="${replyHref}" style="display:inline-block;padding:12px 26px;background:linear-gradient(135deg,#087E8B,#0284C7);color:#FFFFFF;text-decoration:none;font-weight:600;font-size:13px;border-radius:10px;">
                  Reply Directly to ${safeName} &rarr;
                </a>
              </div>
            </td>
          </tr>
          <tr>
            <td style="background-color:#F9FAFB;border-top:1px solid #EAECF0;padding:14px 24px;text-align:center;font-size:11px;color:#667085;">
              Submitted ${escapeHtml(submittedAt)} IST &bull; ${escapeHtml(SITE_URL)}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`

  const text = [
    'New DataLive Intelligence Contact Inquiry',
    `Source: ${data.leadSource || 'DataLive Intelligence Website'}`,
    `Name: ${data.fullName}`,
    `Email: ${data.email}`,
    `Phone / WhatsApp: ${data.phone || 'Not provided'}`,
    `Company: ${data.company || 'Not provided'}`,
    `Industry: ${data.industry || 'Not specified'}`,
    `Service: ${data.service || data.subject || 'General BI Consultation'}`,
    '',
    'Requirements:',
    data.message,
  ].join('\n')

  return { subject, html, text }
}

function buildVisitorConfirmationEmail(data: DataLiveContactEmailPayload): {
  subject: string
  html: string
  text: string
} {
  const safeName = escapeHtml(data.fullName)
  const safeFocus = escapeHtml(data.service || data.subject || 'your BI & automation inquiry')
  const safeMessage = escapeHtml(data.message).replace(/\n/g, '<br />')
  const subject = 'We received your audit request — DataLive Intelligence'

  const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><title>${subject}</title></head>
<body style="margin:0;padding:24px 0;background-color:#F9FAFB;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#101828;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F9FAFB;">
    <tr>
      <td align="center" style="padding:16px;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:580px;background-color:#FFFFFF;border:1px solid #BAE6FD;border-radius:20px;overflow:hidden;">
          <tr>
            <td style="background:#087E8B;padding:24px 28px;">
              <div style="font-size:20px;font-weight:700;color:#FFFFFF;letter-spacing:-0.02em;">
                DataLive <span style="color:#A5F3FC;">Intelligence</span>
              </div>
              <p style="margin:8px 0 0;font-size:13px;color:rgba(255,255,255,0.88);">
                Confirmation of your architecture &amp; data audit request
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:28px;">
              <h1 style="margin:0 0 12px;font-size:20px;font-weight:700;color:#101828;letter-spacing:-0.02em;">
                Thank you for reaching out, ${safeName}!
              </h1>
              <p style="margin:0 0 18px;font-size:14.5px;line-height:1.65;color:#475467;">
                Our Principal Data Architect has received your request regarding <strong style="color:#101828;">${safeFocus}</strong>. We review every inquiry under strict mutual NDA standards and respond within <strong>4 business hours</strong>.
              </p>

              <div style="background:#F0F9FF;border:1px solid #BAE6FD;border-radius:12px;padding:16px;margin-bottom:22px;">
                <span style="display:block;font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#0284C7;margin-bottom:6px;">Your Inquiry Summary</span>
                <div style="font-size:13.5px;line-height:1.6;color:#344054;">${safeMessage}</div>
              </div>

              <div style="text-align:center;">
                <a href="${CONTACT_INFO.getWhatsAppUrl()}" style="display:inline-block;padding:12px 26px;background:#0284C7;color:#FFFFFF;text-decoration:none;font-weight:600;font-size:13px;border-radius:10px;">
                  Chat on WhatsApp (${escapeHtml(CONTACT_INFO.phoneDisplay)}) &rarr;
                </a>
              </div>
            </td>
          </tr>
          <tr>
            <td style="background-color:#F9FAFB;border-top:1px solid #EAECF0;padding:14px 24px;text-align:center;font-size:11.5px;color:#667085;">
              &copy; DataLive Intelligence &bull; ${escapeHtml(CONTACT_INFO.slaGuarantee)} &bull; ${escapeHtml(CONTACT_INFO.email)}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`

  const text = [
    `Thank you for reaching out, ${data.fullName}!`,
    '',
    `Our Principal Data Architect has received your request regarding "${data.service || data.subject || 'your BI & automation inquiry'}" and will respond within 4 business hours.`,
    '',
    'Your inquiry summary:',
    data.message,
    '',
    `WhatsApp / Phone: ${CONTACT_INFO.phoneDisplay}`,
    `Email: ${CONTACT_INFO.email}`,
    `— DataLive Intelligence (${SITE_URL})`,
  ].join('\n')

  return { subject, html, text }
}

/**
 * Dispatches the DataLive team notification email (required) and visitor confirmation
 * email (best-effort) concurrently through Resend.
 */
export async function sendDataLiveContactEmailsViaResend(
  data: DataLiveContactEmailPayload
): Promise<void> {
  const { apiKey, fromEmail, toEmails } = getResendConfig()
  const teamTemplate = buildTeamNotificationEmail(data)
  const visitorTemplate = buildVisitorConfirmationEmail(data)
  const cleanVisitorEmail = stripLineBreaks(data.email)

  const [teamResult, visitorResult] = await Promise.allSettled([
    sendResendEmail(apiKey, {
      from: fromEmail,
      to: toEmails,
      reply_to: cleanVisitorEmail,
      subject: teamTemplate.subject,
      html: teamTemplate.html,
      text: teamTemplate.text,
    }),
    sendResendEmail(apiKey, {
      from: fromEmail,
      to: [cleanVisitorEmail],
      reply_to: toEmails[0],
      subject: visitorTemplate.subject,
      html: visitorTemplate.html,
      text: visitorTemplate.text,
    }),
  ])

  if (teamResult.status === 'rejected') {
    throw teamResult.reason instanceof Error
      ? teamResult.reason
      : new Error('Failed to deliver contact inquiry email via Resend.')
  }

  if (visitorResult.status === 'rejected') {
    console.warn(
      '[DataLive Resend] Visitor confirmation email was not delivered (team notification succeeded):',
      visitorResult.reason instanceof Error ? visitorResult.reason.message : visitorResult.reason
    )
  }
}
