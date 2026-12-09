import { consumeRateLimit } from '../utils/rateLimit'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const MAX_NAME = 100
const MAX_EMAIL = 254
const MAX_MESSAGE = 2000
const MAX_BODY_BYTES = 8_192
const RATE_LIMIT = 3
const RATE_WINDOW_MS = 15 * 60 * 1000

type ContactBody = {
  name?: unknown
  email?: unknown
  message?: unknown
  consent?: unknown
  website?: unknown
}

function resolveClientIp(event: Parameters<typeof getRequestIP>[0]) {
  const trustProxy = process.env.NUXT_TRUST_PROXY === '1'
  if (trustProxy) {
    return (
      getRequestIP(event, { xForwardedFor: true }) ||
      getRequestHeader(event, 'x-real-ip') ||
      'unknown'
    )
  }
  // Do not trust client-controlled X-Forwarded-For unless NUXT_TRUST_PROXY=1.
  return getRequestIP(event) || 'unknown'
}

export default defineEventHandler(async (event) => {
  assertMethod(event, 'POST')

  const contentLength = Number(getRequestHeader(event, 'content-length') || 0)
  if (contentLength > MAX_BODY_BYTES) {
    throw createError({ statusCode: 413, statusMessage: 'Payload Too Large' })
  }

  const ip = resolveClientIp(event)
  const rate = consumeRateLimit(`contact:${ip}`, RATE_LIMIT, RATE_WINDOW_MS)
  if (!rate.allowed) {
    setResponseHeader(event, 'Retry-After', String(rate.retryAfterSec))
    throw createError({
      statusCode: 429,
      statusMessage: 'Too Many Requests',
    })
  }

  const body = await readBody<ContactBody>(event).catch(() => null)
  if (!body || typeof body !== 'object') {
    throw createError({ statusCode: 400, statusMessage: 'Invalid payload' })
  }

  // Honeypot: bots fill hidden fields; real users leave it empty.
  if (String(body.website || '').trim()) {
    return { success: true }
  }

  const name = String(body.name || '').trim()
  const email = String(body.email || '').trim()
  const message = String(body.message || '').trim()
  const consent = body.consent === true

  if (!consent) {
    throw createError({ statusCode: 400, statusMessage: 'Consent required' })
  }
  if (!name || name.length > MAX_NAME) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid name' })
  }
  if (!email || email.length > MAX_EMAIL || !EMAIL_RE.test(email)) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid email' })
  }
  if (!message || message.length > MAX_MESSAGE) {
    throw createError({ statusCode: 400, statusMessage: 'Invalid message' })
  }

  // Defense in depth if Content-Length was missing/wrong.
  const approxSize = name.length + email.length + message.length
  if (approxSize > MAX_BODY_BYTES) {
    throw createError({ statusCode: 413, statusMessage: 'Payload Too Large' })
  }

  const config = useRuntimeConfig()
  const serviceId = String(config.emailjsServiceId || '').trim()
  const templateId = String(config.emailjsTemplateId || '').trim()
  const publicKey = String(config.emailjsPublicKey || '').trim()

  if (!serviceId || !templateId || !publicKey) {
    throw createError({
      statusCode: 503,
      statusMessage: 'Contact service unavailable',
    })
  }

  try {
    const response = await $fetch.raw('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: {
        service_id: serviceId,
        template_id: templateId,
        user_id: publicKey,
        template_params: {
          user_name: name,
          user_email: email,
          message,
        },
      },
    })

    if (response.status < 200 || response.status >= 300) {
      throw createError({ statusCode: 502, statusMessage: 'Delivery failed' })
    }

    return { success: true }
  } catch (error: unknown) {
    if (
      typeof error === 'object' &&
      error &&
      'statusCode' in error &&
      typeof (error as { statusCode: unknown }).statusCode === 'number'
    ) {
      const statusCode = (error as { statusCode: number }).statusCode
      if (statusCode === 400 || statusCode === 413 || statusCode === 429 || statusCode === 503) {
        throw error
      }
    }

    throw createError({ statusCode: 502, statusMessage: 'Delivery failed' })
  }
})
