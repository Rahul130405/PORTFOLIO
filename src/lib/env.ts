// Server-only environment configuration loader.
// Never import this module from client components.

import { isValidEmail } from './validation/contact'

const DEFAULT_RECIPIENT_EMAIL = 'yashckp@gmail.com'
const DEFAULT_FROM_EMAIL = 'onboarding@resend.dev'
const DEFAULT_SITE_URL = 'https://rrj-portfolio.vercel.app'

export interface ContactServiceConfig {
  apiKey: string
  toEmail: string
  fromEmail: string
}

export type EnvResult<T> =
  | { ok: true; value: T }
  | { ok: false; reason: string }

function isValidSenderHeader(value: string): boolean {
  if (isValidEmail(value)) return true
  // Allow "Display Name <email@domain.com>" format without control characters
  const match = value.match(/^[^<>\r\n]{1,64}\s*<([^<>\r\n]+)>$/)
  return match ? isValidEmail(match[1].trim()) : false
}

export function getContactEnv(): EnvResult<ContactServiceConfig> {
  const apiKey = process.env.RESEND_API_KEY?.trim()
  if (!apiKey || /\s/.test(apiKey)) {
    return { ok: false, reason: 'missing_or_invalid_api_key' }
  }

  const configuredTo = process.env.CONTACT_TO_EMAIL?.trim()
  const toEmail = configuredTo || DEFAULT_RECIPIENT_EMAIL
  if (!isValidEmail(toEmail)) {
    return { ok: false, reason: 'invalid_recipient_email' }
  }

  const configuredFrom = process.env.CONTACT_FROM_EMAIL?.trim()
  const fromEmail = configuredFrom || DEFAULT_FROM_EMAIL
  if (!isValidSenderHeader(fromEmail)) {
    return { ok: false, reason: 'invalid_sender_email' }
  }

  return {
    ok: true,
    value: {
      apiKey,
      toEmail,
      fromEmail,
    },
  }
}

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim()
  if (!raw) return DEFAULT_SITE_URL
  try {
    const parsed = new URL(raw)
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.origin
    }
  } catch {
    // Fall back to canonical production origin
  }
  return DEFAULT_SITE_URL
}
