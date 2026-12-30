// Bounded in-memory sliding-window rate limiter.
//
// NOTE: On multi-instance serverless platforms (e.g., Vercel), each warm isolate
// maintains its own Map. This protects against single-isolate bursts and casual
// abuse with zero external infrastructure. For globally distributed enforcement,
// pair with Vercel Firewall / WAF rules or an external store (e.g., Upstash Redis).

export interface RateLimitConfig {
  windowMs: number
  maxRequests: number
  maxBuckets?: number
}

export interface RateLimitResult {
  allowed: boolean
  remaining: number
  resetAt: number
  retryAfterSeconds: number
}

export interface RateLimiter {
  check: (identifier: string, now?: number) => RateLimitResult
  reset: () => void
  size: () => number
}

const MAX_IDENTIFIER_LENGTH = 128

export function createRateLimiter(config: RateLimitConfig): RateLimiter {
  const windowMs = Math.max(1000, config.windowMs)
  const maxRequests = Math.max(1, config.maxRequests)
  const maxBuckets = Math.max(10, config.maxBuckets ?? 5000)

  const buckets = new Map<string, number[]>()

  function pruneExpired(now: number): void {
    const cutoff = now - windowMs
    buckets.forEach((timestamps, key) => {
      const fresh = timestamps.filter(ts => ts > cutoff)
      if (fresh.length === 0) {
        buckets.delete(key)
      } else {
        buckets.set(key, fresh)
      }
    })
  }

  function normalizeIdentifier(identifier: string): string {
    const cleaned = (identifier || 'unknown').trim().slice(0, MAX_IDENTIFIER_LENGTH)
    return cleaned || 'unknown'
  }

  function check(identifier: string, now = Date.now()): RateLimitResult {
    const key = normalizeIdentifier(identifier)
    const cutoff = now - windowMs

    // Opportunistic cleanup when map grows near capacity
    if (buckets.size >= maxBuckets && !buckets.has(key)) {
      pruneExpired(now)
      if (buckets.size >= maxBuckets) {
        const oldestKey = buckets.keys().next().value
        if (oldestKey !== undefined) {
          buckets.delete(oldestKey)
        }
      }
    }

    const existing = buckets.get(key) ?? []
    const recent = existing.filter(ts => ts > cutoff)

    if (recent.length >= maxRequests) {
      const oldestInWindow = recent[0]
      const resetAt = oldestInWindow + windowMs
      const retryAfterSeconds = Math.max(1, Math.ceil((resetAt - now) / 1000))
      buckets.set(key, recent)
      return {
        allowed: false,
        remaining: 0,
        resetAt,
        retryAfterSeconds,
      }
    }

    recent.push(now)
    buckets.set(key, recent)

    const oldestInWindow = recent[0]
    const resetAt = oldestInWindow + windowMs
    return {
      allowed: true,
      remaining: Math.max(0, maxRequests - recent.length),
      resetAt,
      retryAfterSeconds: 0,
    }
  }

  return {
    check,
    reset: () => buckets.clear(),
    size: () => buckets.size,
  }
}

export interface HeaderReader {
  get: (name: string) => string | null
}

// Extracts the client IP safely from standard proxy headers.
export function extractClientIdentifier(headers: HeaderReader): string {
  const forwardedFor = headers.get('x-forwarded-for')
  if (forwardedFor) {
    const first = forwardedFor.split(',')[0]?.trim()
    if (first && /^[a-fA-F0-9.:]{3,45}$/.test(first)) {
      return first
    }
  }

  const realIp = headers.get('x-real-ip')?.trim()
  if (realIp && /^[a-fA-F0-9.:]{3,45}$/.test(realIp)) {
    return realIp
  }

  return 'unknown'
}
