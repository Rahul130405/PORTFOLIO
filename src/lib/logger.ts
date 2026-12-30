// Pure structured JSON logger with automatic secret redaction.
// Safe to import in Next.js server code and Node.js unit tests.

export type LogLevel = 'info' | 'warn' | 'error'

export interface LogEntry {
  timestamp: string
  level: LogLevel
  event: string
  [key: string]: unknown
}

const SENSITIVE_KEY_PATTERN =
  /api[-_]?key|secret|token|password|passwd|authorization|cookie|credential|private[-_]?key|session/i

const MAX_STRING_LENGTH = 500
const MAX_DEPTH = 4

function truncate(value: string): string {
  return value.length > MAX_STRING_LENGTH
    ? `${value.slice(0, MAX_STRING_LENGTH)}...[truncated]`
    : value
}

export function sanitizeForLog(value: unknown, depth = 0): unknown {
  if (depth > MAX_DEPTH) return '[max-depth]'
  if (value === null || value === undefined) return value
  if (typeof value === 'boolean' || typeof value === 'number') return value
  if (typeof value === 'string') return truncate(value)

  if (value instanceof Error) {
    return {
      name: value.name,
      message: truncate(value.message),
    }
  }

  if (Array.isArray(value)) {
    return value.slice(0, 20).map(item => sanitizeForLog(item, depth + 1))
  }

  if (typeof value === 'object') {
    const out: Record<string, unknown> = {}
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (SENSITIVE_KEY_PATTERN.test(k)) {
        out[k] = '[REDACTED]'
      } else {
        out[k] = sanitizeForLog(v, depth + 1)
      }
    }
    return out
  }

  return String(value)
}

export function formatLogEntry(
  level: LogLevel,
  event: string,
  meta?: Record<string, unknown>
): LogEntry {
  const sanitized = meta
    ? (sanitizeForLog(meta) as Record<string, unknown>)
    : {}
  return {
    timestamp: new Date().toISOString(),
    level,
    event,
    ...sanitized,
  }
}

export function log(
  level: LogLevel,
  event: string,
  meta?: Record<string, unknown>
): void {
  const entry = formatLogEntry(level, event, meta)
  const serialized = JSON.stringify(entry)
  if (level === 'error') {
    console.error(serialized)
  } else if (level === 'warn') {
    console.warn(serialized)
  } else {
    console.log(serialized)
  }
}

export const logger = {
  info: (event: string, meta?: Record<string, unknown>) =>
    log('info', event, meta),
  warn: (event: string, meta?: Record<string, unknown>) =>
    log('warn', event, meta),
  error: (event: string, meta?: Record<string, unknown>) =>
    log('error', event, meta),
}
