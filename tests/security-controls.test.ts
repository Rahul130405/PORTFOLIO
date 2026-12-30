import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  createRateLimiter,
  extractClientIdentifier,
} from '../src/lib/security/rate-limit.ts'
import {
  isSafeExternalUrl,
  sanitizeExternalUrl,
} from '../src/lib/security/url.ts'
import { formatLogEntry, sanitizeForLog } from '../src/lib/logger.ts'

describe('rate limiter', () => {
  it('allows requests up to the limit and blocks excess', () => {
    const limiter = createRateLimiter({ windowMs: 10_000, maxRequests: 3 })
    const t0 = 1_000_000

    assert.equal(limiter.check('1.2.3.4', t0).allowed, true)
    assert.equal(limiter.check('1.2.3.4', t0 + 100).allowed, true)
    const third = limiter.check('1.2.3.4', t0 + 200)
    assert.equal(third.allowed, true)
    assert.equal(third.remaining, 0)

    const blocked = limiter.check('1.2.3.4', t0 + 300)
    assert.equal(blocked.allowed, false)
    assert.ok(blocked.retryAfterSeconds >= 1)

    // Different IP is unaffected
    assert.equal(limiter.check('5.6.7.8', t0 + 300).allowed, true)

    // Window expires -> allowed again
    assert.equal(limiter.check('1.2.3.4', t0 + 11_000).allowed, true)
  })

  it('caps tracked buckets to prevent memory exhaustion', () => {
    const limiter = createRateLimiter({
      windowMs: 60_000,
      maxRequests: 2,
      maxBuckets: 10,
    })
    for (let i = 0; i < 25; i++) {
      limiter.check(`10.0.0.${i}`, 100_000 + i)
    }
    assert.ok(limiter.size() <= 10)
  })

  it('extracts client IP safely from proxy headers', () => {
    const makeHeaders = (map: Record<string, string>) => ({
      get: (k: string) => map[k.toLowerCase()] ?? null,
    })

    assert.equal(
      extractClientIdentifier(
        makeHeaders({ 'x-forwarded-for': '203.0.113.10, 10.0.0.1' })
      ),
      '203.0.113.10'
    )
    assert.equal(
      extractClientIdentifier(makeHeaders({ 'x-real-ip': '198.51.100.7' })),
      '198.51.100.7'
    )
    assert.equal(
      extractClientIdentifier(
        makeHeaders({ 'x-forwarded-for': 'not-an-ip-injection;drop' })
      ),
      'unknown'
    )
    assert.equal(extractClientIdentifier(makeHeaders({})), 'unknown')
  })
})

describe('URL allowlist sanitizer', () => {
  it('permits safe protocols and rejects dangerous schemes', () => {
    assert.equal(isSafeExternalUrl('https://ieeexplore.ieee.org/document/11747181'), true)
    assert.equal(isSafeExternalUrl('http://localhost:3000'), true)
    assert.equal(isSafeExternalUrl('mailto:test@example.com'), true)

    assert.equal(isSafeExternalUrl('javascript:alert(1)'), false)
    assert.equal(isSafeExternalUrl('data:text/html,<script>alert(1)</script>'), false)
    assert.equal(isSafeExternalUrl('vbscript:msgbox(1)'), false)
    assert.equal(isSafeExternalUrl('//evil.example/path'), false)
    assert.equal(sanitizeExternalUrl('javascript:void(0)'), undefined)
  })
})

describe('structured logger redaction', () => {
  it('redacts sensitive keys and truncates oversized strings', () => {
    const entry = formatLogEntry('info', 'test.event', {
      apiKey: 'secret-value-123',
      RESEND_API_KEY: 're_fake_secret',
      token: 'tok-xyz',
      password: 'pw',
      authorization: 'Bearer abc',
      cookie: 'session=1',
      nested: {
        secretNote: 'hidden',
        safeField: 'visible',
      },
      longText: 'x'.repeat(800),
    })

    assert.equal(entry.apiKey, '[REDACTED]')
    assert.equal(entry.RESEND_API_KEY, '[REDACTED]')
    assert.equal(entry.token, '[REDACTED]')
    assert.equal(entry.password, '[REDACTED]')
    assert.equal(entry.authorization, '[REDACTED]')
    assert.equal(entry.cookie, '[REDACTED]')
    assert.deepEqual(entry.nested, {
      secretNote: '[REDACTED]',
      safeField: 'visible',
    })
    assert.ok(String(entry.longText).includes('[truncated]'))
  })

  it('serializes errors without exposing stack traces', () => {
    const serialized = sanitizeForLog(new Error('boom')) as Record<string, unknown>
    assert.equal(serialized.name, 'Error')
    assert.equal(serialized.message, 'boom')
    assert.equal('stack' in serialized, false)
  })
})
