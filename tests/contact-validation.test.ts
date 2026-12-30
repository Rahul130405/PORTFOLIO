import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  CONTACT_LIMITS,
  buildSafeSubject,
  isValidEmail,
  maskEmail,
  sanitizeMultiLine,
  sanitizeSingleLine,
  validateContactFormData,
} from '../src/lib/validation/contact.ts'

function makeForm(fields: Record<string, string | Blob>): FormData {
  const fd = new FormData()
  for (const [k, v] of Object.entries(fields)) {
    fd.append(k, v)
  }
  return fd
}

describe('contact form validation', () => {
  it('accepts a valid submission and normalizes email case', () => {
    const fd = makeForm({
      name: '  Ada Lovelace  ',
      email: '  ADA@Example.COM  ',
      message: 'Hello Rahul, I would love to discuss an engineering role.',
      website: '',
    })

    const result = validateContactFormData(fd)
    assert.equal(result.ok, true)
    if (result.ok && !result.isSpam) {
      assert.equal(result.data.name, 'Ada Lovelace')
      assert.equal(result.data.email, 'ada@example.com')
      assert.equal(result.data.subject, 'Portfolio Inquiry from Ada Lovelace')
    }
  })

  it('allows Next.js internal $ACTION_* fields', () => {
    const fd = makeForm({
      $ACTION_ID_abc123: '',
      $ACTION_KEY: 'k123',
      name: 'Grace Hopper',
      email: 'grace@example.com',
      message: 'Reaching out about backend architecture collaboration.',
    })

    const result = validateContactFormData(fd)
    assert.equal(result.ok, true)
    if (result.ok) {
      assert.equal(result.isSpam, false)
    }
  })

  it('rejects unexpected parameters (mass assignment protection)', () => {
    const fd = makeForm({
      name: 'Alan Turing',
      email: 'alan@example.com',
      message: 'Testing unexpected parameter rejection on the server.',
      role: 'admin',
      isAdmin: 'true',
    })

    const result = validateContactFormData(fd)
    assert.equal(result.ok, false)
    if (!result.ok) {
      assert.match(result.error, /unexpected/i)
    }
  })

  it('rejects duplicate fields', () => {
    const fd = new FormData()
    fd.append('name', 'Alice')
    fd.append('name', 'Bob')
    fd.append('email', 'alice@example.com')
    fd.append('message', 'Duplicate name field test message.')

    const result = validateContactFormData(fd)
    assert.equal(result.ok, false)
    if (!result.ok) {
      assert.ok(result.fieldErrors.name)
    }
  })

  it('rejects file uploads attached to text fields', () => {
    const fd = makeForm({
      name: new File(['hello'], 'evil.exe', { type: 'application/octet-stream' }),
      email: 'bot@example.com',
      message: 'Attempting to upload a file in a text field.',
    })

    const result = validateContactFormData(fd)
    assert.equal(result.ok, false)
    if (!result.ok) {
      assert.ok(result.fieldErrors.name)
    }
  })

  it('silently flags honeypot submissions as spam', () => {
    const fd = makeForm({
      name: 'Spam Bot',
      email: 'spam@example.com',
      message: 'Buy cheap links right now at spam site!',
      website: 'https://spam.example',
    })

    const result = validateContactFormData(fd)
    assert.equal(result.ok, true)
    if (result.ok) {
      assert.equal(result.isSpam, true)
    }
  })

  it('neutralizes CRLF header injection in name and subject', () => {
    const injectedName = 'Eve\r\nBcc: victim@example.com\nX-Injected: true'
    assert.equal(sanitizeSingleLine(injectedName).includes('\r'), false)
    assert.equal(sanitizeSingleLine(injectedName).includes('\n'), false)

    const subject = buildSafeSubject(injectedName)
    assert.equal(/[\r\n]/.test(subject), false)
    assert.ok(subject.length <= CONTACT_LIMITS.SUBJECT_MAX)
  })

  it('strips null bytes from multiline messages while preserving newlines', () => {
    const cleaned = sanitizeMultiLine('Line 1\u0000\r\nLine 2\rLine 3')
    assert.equal(cleaned, 'Line 1\nLine 2\nLine 3')
  })

  it('rejects invalid email addresses', () => {
    const invalidEmails = [
      '',
      'not-an-email',
      'a..b@example.com',
      'user@localhost',
      'user@example.com\r\nBcc: evil@test.com',
      'user name@example.com',
      `${'a'.repeat(65)}@example.com`,
    ]
    for (const email of invalidEmails) {
      assert.equal(isValidEmail(email), false, `Expected invalid: ${email}`)
    }
    assert.equal(isValidEmail('rahul@example.com'), true)
  })

  it('enforces min/max length bounds', () => {
    const tooShort = validateContactFormData(
      makeForm({ name: 'A', email: 'a@b.co', message: 'short' })
    )
    assert.equal(tooShort.ok, false)
    if (!tooShort.ok) {
      assert.ok(tooShort.fieldErrors.name)
      assert.ok(tooShort.fieldErrors.message)
    }

    const tooLong = validateContactFormData(
      makeForm({
        name: 'A'.repeat(CONTACT_LIMITS.NAME_MAX + 5),
        email: 'valid@example.com',
        message: 'M'.repeat(CONTACT_LIMITS.MESSAGE_MAX + 5),
      })
    )
    assert.equal(tooLong.ok, false)
    if (!tooLong.ok) {
      assert.ok(tooLong.fieldErrors.name)
      assert.ok(tooLong.fieldErrors.message)
    }
  })

  it('rejects oversized total payloads and excess field counts', () => {
    const oversized = makeForm({
      name: 'Valid Name',
      email: 'valid@example.com',
      message: 'X'.repeat(CONTACT_LIMITS.MAX_TOTAL_BYTES + 100),
    })
    const res1 = validateContactFormData(oversized)
    assert.equal(res1.ok, false)

    const manyFields = new FormData()
    for (let i = 0; i < CONTACT_LIMITS.MAX_FIELDS + 2; i++) {
      manyFields.append(`extra_${i}`, 'v')
    }
    const res2 = validateContactFormData(manyFields)
    assert.equal(res2.ok, false)
  })

  it('rejects arbitrary non-$ACTION_ dollar-prefixed parameters', () => {
    const fd = makeForm({
      $foo: 'unexpected',
      name: 'Grace Hopper',
      email: 'grace@example.com',
      message: 'Testing rejection of arbitrary dollar-prefixed fields.',
    })

    const result = validateContactFormData(fd)
    assert.equal(result.ok, false)
    if (!result.ok) {
      assert.match(result.error, /unexpected/i)
    }
  })

  it('rejects oversized UTF-8 multi-byte payloads even if UTF-16 length looks smaller', () => {
    // Each emoji is 2 UTF-16 code units (.length === 2) but 4 UTF-8 bytes.
    // 4200 emojis => .length === 8400 (< 16384), UTF-8 bytes === 16800 (> 16384).
    const emojiPayload = '😀'.repeat(4200)
    assert.ok(emojiPayload.length < CONTACT_LIMITS.MAX_TOTAL_BYTES)
    const fd = makeForm({
      name: 'Valid Name',
      email: 'valid@example.com',
      message: emojiPayload,
    })

    const result = validateContactFormData(fd)
    assert.equal(result.ok, false)
    if (!result.ok) {
      assert.match(result.error, /maximum allowed size/i)
    }
  })

  it('masks email addresses safely for logging', () => {
    assert.equal(maskEmail('alice@example.com'), 'a***@example.com')
    assert.equal(maskEmail('invalid'), '***')
  })
})
