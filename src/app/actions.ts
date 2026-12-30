'use server'

import crypto from 'node:crypto'
import { headers } from 'next/headers'
import { Resend } from 'resend'
import { getContactEnv } from '@/lib/env'
import { logger } from '@/lib/logger'
import {
  createRateLimiter,
  extractClientIdentifier,
} from '@/lib/security/rate-limit'
import {
  maskEmail,
  validateContactFormData,
} from '@/lib/validation/contact'

export type ContactActionErrorCode =
  | 'INVALID_REQUEST'
  | 'VALIDATION_ERROR'
  | 'RATE_LIMITED'
  | 'ORIGIN_MISMATCH'
  | 'SERVICE_UNAVAILABLE'
  | 'DELIVERY_FAILED'

export type ContactActionResult =
  | { success: true; message: string }
  | {
      success: false
      error: string
      code: ContactActionErrorCode
      fieldErrors?: Record<string, string>
    }

const EMAIL_SEND_TIMEOUT_MS = 10_000

// Best-effort per-isolate sliding window: max 5 contact submissions per 15 minutes per IP.
const contactRateLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  maxRequests: 5,
  maxBuckets: 5000,
})

function isOriginAllowed(origin: string | null, host: string | null): boolean {
  // Non-browser or same-origin requests may omit Origin; Next.js also enforces Server Action CSRF checks.
  if (!origin || !host) return true
  try {
    const originUrl = new URL(origin)
    return originUrl.host === host
  } catch {
    return false
  }
}

async function withTimeout<T>(
  promise: Promise<T>,
  timeoutMs: number
): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined
  // Prevent unhandled rejection if the underlying request rejects after timeout wins the race.
  promise.catch(() => {})
  try {
    return await Promise.race([
      promise,
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error('timeout')), timeoutMs)
      }),
    ])
  } finally {
    if (timer) clearTimeout(timer)
  }
}

export async function sendEmail(
  formData: FormData
): Promise<ContactActionResult> {
  const requestId = crypto.randomUUID()
  const startedAt = Date.now()

  if (!(formData instanceof FormData)) {
    logger.warn('contact.invalid_request', { requestId })
    return {
      success: false,
      code: 'INVALID_REQUEST',
      error: 'Invalid submission format.',
    }
  }

  const headerList = headers()
  const origin = headerList.get('origin')
  const rawHost = headerList.get('x-forwarded-host') ?? headerList.get('host')
  const host = rawHost ? rawHost.split(',')[0].trim() : null

  if (!isOriginAllowed(origin, host)) {
    logger.warn('contact.origin_mismatch', { requestId })
    return {
      success: false,
      code: 'ORIGIN_MISMATCH',
      error: 'Request origin is not permitted.',
    }
  }

  const clientId = extractClientIdentifier(headerList)
  const limit = contactRateLimiter.check(clientId)
  if (!limit.allowed) {
    logger.warn('contact.rate_limited', {
      requestId,
      retryAfterSeconds: limit.retryAfterSeconds,
    })
    const waitMinutes = Math.max(1, Math.ceil(limit.retryAfterSeconds / 60))
    return {
      success: false,
      code: 'RATE_LIMITED',
      error: `Too many messages sent. Please try again in about ${waitMinutes} minute${waitMinutes === 1 ? '' : 's'}.`,
    }
  }

  const validation = validateContactFormData(formData)
  if (!validation.ok) {
    logger.info('contact.validation_failed', {
      requestId,
      fields: Object.keys(validation.fieldErrors),
    })
    return {
      success: false,
      code: 'VALIDATION_ERROR',
      error: validation.error,
      fieldErrors: validation.fieldErrors,
    }
  }

  // Silently accept honeypot triggers so automated bots cannot probe defenses.
  if (validation.isSpam) {
    logger.info('contact.honeypot_triggered', { requestId })
    return {
      success: true,
      message: 'Message received. Thank you for reaching out!',
    }
  }

  const env = getContactEnv()
  if (!env.ok) {
    logger.error('contact.config_error', {
      requestId,
      reason: env.reason,
    })
    return {
      success: false,
      code: 'SERVICE_UNAVAILABLE',
      error:
        'The contact service is temporarily unavailable. Please reach out via email directly.',
    }
  }

  const { name, email, message, subject } = validation.data
  const resend = new Resend(env.value.apiKey)

  try {
    const response = await withTimeout(
      resend.emails.send({
        from: env.value.fromEmail,
        to: [env.value.toEmail],
        subject,
        replyTo: email,
        text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      }),
      EMAIL_SEND_TIMEOUT_MS
    )

    if (response.error) {
      logger.error('contact.provider_error', {
        requestId,
        durationMs: Date.now() - startedAt,
        providerErrorName: response.error.name,
      })
      return {
        success: false,
        code: 'DELIVERY_FAILED',
        error:
          'Unable to send your message right now. Please try again shortly or email directly.',
      }
    }

    logger.info('contact.sent', {
      requestId,
      durationMs: Date.now() - startedAt,
      sender: maskEmail(email),
      messageLength: message.length,
      providerId: response.data?.id,
    })

    return {
      success: true,
      message: 'Message sent successfully. Thank you for reaching out!',
    }
  } catch (err) {
    const isTimeout = err instanceof Error && err.message === 'timeout'
    logger.error(isTimeout ? 'contact.timeout' : 'contact.unexpected_error', {
      requestId,
      durationMs: Date.now() - startedAt,
      error: err instanceof Error ? err.name : 'UnknownError',
    })
    return {
      success: false,
      code: 'DELIVERY_FAILED',
      error: isTimeout
        ? 'The email service took too long to respond. Please try again.'
        : 'Unable to send your message right now. Please try again shortly or email directly.',
    }
  }
}
