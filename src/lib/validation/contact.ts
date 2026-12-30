// Strict server-side validation and sanitization for the contact form.
// Pure TypeScript with zero runtime dependencies (safe for Next.js and node --test).

export const CONTACT_LIMITS = {
  NAME_MIN: 2,
  NAME_MAX: 100,
  EMAIL_MIN: 5,
  EMAIL_MAX: 254,
  MESSAGE_MIN: 10,
  MESSAGE_MAX: 5000,
  SUBJECT_MAX: 120,
  MAX_FIELDS: 16,
  MAX_TOTAL_BYTES: 16 * 1024,
} as const

const ALLOWED_FIELDS = new Set(['name', 'email', 'message', 'website'])

// Next.js App Router appends internal $ACTION_* keys to FormData during Server Action posts.
function isNextInternalField(key: string): boolean {
  return key.startsWith('$ACTION_')
}

const textEncoder = new TextEncoder()

// Conservative RFC-5322-inspired email regex that rejects whitespace, control chars,
// consecutive dots, and missing TLDs.
const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/

export interface ValidatedContactPayload {
  name: string
  email: string
  message: string
  subject: string
}

export type ContactValidationResult =
  | { ok: true; isSpam: false; data: ValidatedContactPayload }
  | { ok: true; isSpam: true }
  | { ok: false; error: string; fieldErrors: Record<string, string> }

// Removes ASCII control characters and CRLF sequences for single-line fields / headers.
export function sanitizeSingleLine(value: string): string {
  return value
    .replace(/[\u0000-\u001F\u007F\r\n]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

// Normalizes multi-line text while stripping null bytes and dangerous control characters.
export function sanitizeMultiLine(value: string): string {
  return value
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
}

// Neutralizes CRLF header injection and enforces a strict maximum subject length.
export function buildSafeSubject(sanitizedName: string): string {
  const cleanName = sanitizeSingleLine(sanitizedName)
  const raw = `Portfolio Inquiry from ${cleanName}`
  return raw.length > CONTACT_LIMITS.SUBJECT_MAX
    ? `${raw.slice(0, CONTACT_LIMITS.SUBJECT_MAX - 1)}…`
    : raw
}

export function isValidEmail(email: string): boolean {
  if (
    email.length < CONTACT_LIMITS.EMAIL_MIN ||
    email.length > CONTACT_LIMITS.EMAIL_MAX
  ) {
    return false
  }
  if (email.includes('..') || email.includes(' ')) return false
  const parts = email.split('@')
  if (parts.length !== 2) return false
  if (parts[0].length > 64) return false
  return EMAIL_REGEX.test(email)
}

export function maskEmail(email: string): string {
  const atIndex = email.indexOf('@')
  if (atIndex <= 0) return '***'
  const domain = email.slice(atIndex + 1)
  return `${email[0]}***@${domain}`
}

export function validateContactFormData(
  formData: FormData
): ContactValidationResult {
  const fieldErrors: Record<string, string> = {}
  const entries = Array.from(formData.entries())

  if (entries.length > CONTACT_LIMITS.MAX_FIELDS) {
    return {
      ok: false,
      error: 'Too many form fields submitted.',
      fieldErrors,
    }
  }

  let totalBytes = 0
  const unexpectedFields: string[] = []
  const values: Record<string, string> = {}

  for (const [key, rawValue] of entries) {
    if (isNextInternalField(key)) {
      continue
    }

    if (!ALLOWED_FIELDS.has(key)) {
      unexpectedFields.push(key)
      continue
    }

    if (typeof rawValue !== 'string') {
      fieldErrors[key] = 'Invalid input type.'
      continue
    }

    // Reject duplicate fields
    if (Object.prototype.hasOwnProperty.call(values, key)) {
      fieldErrors[key] = 'Duplicate field submitted.'
      continue
    }

    totalBytes += textEncoder.encode(rawValue).length
    if (totalBytes > CONTACT_LIMITS.MAX_TOTAL_BYTES) {
      return {
        ok: false,
        error: 'Submitted message exceeds the maximum allowed size.',
        fieldErrors,
      }
    }

    values[key] = rawValue
  }

  if (unexpectedFields.length > 0) {
    return {
      ok: false,
      error: 'Unexpected form parameters rejected.',
      fieldErrors,
    }
  }

  // Honeypot check: bots often fill hidden "website" field.
  if (values.website && values.website.trim().length > 0) {
    return { ok: true, isSpam: true }
  }

  const name = sanitizeSingleLine(values.name ?? '')
  const email = sanitizeSingleLine(values.email ?? '').toLowerCase()
  const message = sanitizeMultiLine(values.message ?? '')

  if (!name) {
    fieldErrors.name = 'Name is required.'
  } else if (name.length < CONTACT_LIMITS.NAME_MIN) {
    fieldErrors.name = `Name must be at least ${CONTACT_LIMITS.NAME_MIN} characters.`
  } else if (name.length > CONTACT_LIMITS.NAME_MAX) {
    fieldErrors.name = `Name must be ${CONTACT_LIMITS.NAME_MAX} characters or fewer.`
  }

  if (!email) {
    fieldErrors.email = 'Email address is required.'
  } else if (!isValidEmail(email)) {
    fieldErrors.email = 'Please enter a valid email address.'
  }

  if (!message) {
    fieldErrors.message = 'Message is required.'
  } else if (message.length < CONTACT_LIMITS.MESSAGE_MIN) {
    fieldErrors.message = `Message must be at least ${CONTACT_LIMITS.MESSAGE_MIN} characters.`
  } else if (message.length > CONTACT_LIMITS.MESSAGE_MAX) {
    fieldErrors.message = `Message must be ${CONTACT_LIMITS.MESSAGE_MAX} characters or fewer.`
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      error: Object.values(fieldErrors)[0] ?? 'Please review the highlighted fields.',
      fieldErrors,
    }
  }

  return {
    ok: true,
    isSpam: false,
    data: {
      name,
      email,
      message,
      subject: buildSafeSubject(name),
    },
  }
}
