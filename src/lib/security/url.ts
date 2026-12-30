// Strict URL allowlist helper to prevent javascript:/data:/vbscript: links.

const ALLOWED_PROTOCOLS = new Set(['https:', 'http:', 'mailto:'])

export function isSafeExternalUrl(url: string | undefined | null): boolean {
  if (!url || typeof url !== 'string') return false
  const trimmed = url.trim()
  if (!trimmed) return false
  // Reject protocol-relative URLs (e.g. //evil.com) and control characters
  if (trimmed.startsWith('//') || /[\u0000-\u001F\u007F]/.test(trimmed)) {
    return false
  }
  try {
    const parsed = new URL(trimmed)
    return ALLOWED_PROTOCOLS.has(parsed.protocol)
  } catch {
    return false
  }
}

export function sanitizeExternalUrl(url: string | undefined | null): string | undefined {
  return isSafeExternalUrl(url) ? url!.trim() : undefined
}
