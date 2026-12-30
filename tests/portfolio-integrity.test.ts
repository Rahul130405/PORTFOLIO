import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import { isSafeExternalUrl } from '../src/lib/security/url.ts'

const ROOT = process.cwd()

function walkSourceFiles(dir: string): string[] {
  const results: string[] = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      results.push(...walkSourceFiles(full))
    } else if (/\.(ts|tsx|js|jsx|mjs|cjs)$/.test(entry.name)) {
      results.push(full)
    }
  }
  return results
}

describe('static security & portfolio integrity checks', () => {
  it('contains no hardcoded secret patterns or unsafe sinks in src/', () => {
    const files = walkSourceFiles(path.join(ROOT, 'src'))
    const secretPatterns = [
      /re_[A-Za-z0-9_]{20,}/,
      /sk-[A-Za-z0-9]{20,}/,
      /ghp_[A-Za-z0-9]{20,}/,
      /AIza[A-Za-z0-9_-]{30,}/,
      /BEGIN (RSA |EC |OPENSSH )?PRIVATE KEY/,
    ]
    const unsafeSinkPatterns = [
      /dangerouslySetInnerHTML/,
      /\beval\s*\(/,
      /new\s+Function\s*\(/,
      /apiKey\.substring/,
    ]

    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8')
      const rel = path.relative(ROOT, file)
      for (const re of secretPatterns) {
        assert.equal(re.test(content), false, `Secret pattern matched in ${rel}`)
      }
      for (const re of unsafeSinkPatterns) {
        assert.equal(re.test(content), false, `Unsafe pattern matched in ${rel}`)
      }
      // Ensure private credential names never appear with NEXT_PUBLIC_ prefix
      assert.equal(
        /NEXT_PUBLIC_[A-Z0-9_]*(KEY|SECRET|TOKEN|PASSWORD|CREDENTIAL)/.test(content),
        false,
        `Potential public secret env var in ${rel}`
      )
    }
  })

  it('ignores .env files while allowing .env.example', () => {
    const gitignore = fs.readFileSync(path.join(ROOT, '.gitignore'), 'utf8')
    assert.match(gitignore, /^\.env$/m)
    assert.match(gitignore, /^\.env\.\*$/m)
    assert.match(gitignore, /^!\.env\.example$/m)
  })

  it('configures security headers and body size limit in next.config.js', () => {
    const cfg = fs.readFileSync(path.join(ROOT, 'next.config.js'), 'utf8')
    const required = [
      'poweredByHeader: false',
      'Content-Security-Policy',
      'X-Content-Type-Options',
      'X-Frame-Options',
      'Referrer-Policy',
      'Permissions-Policy',
      'Strict-Transport-Security',
      'bodySizeLimit',
    ]
    for (const token of required) {
      assert.ok(cfg.includes(token), `Missing ${token} in next.config.js`)
    }
  })

  it('keeps all portfolio external links safe and preserves required content', () => {
    const portfolioSrc = fs.readFileSync(
      path.join(ROOT, 'src', 'data', 'portfolio.ts'),
      'utf8'
    )

    // Extract every single- or double-quoted http(s)/mailto URL in portfolio.ts
    const urlMatches = portfolioSrc.match(/['"](https?:\/\/[^'"]+|mailto:[^'"]+)['"]/g) ?? []
    assert.ok(urlMatches.length >= 15, 'Expected portfolio links to be present')
    for (const raw of urlMatches) {
      const url = raw.slice(1, -1)
      assert.equal(isSafeExternalUrl(url), true, `Unsafe URL in portfolio.ts: ${url}`)
    }

    // Verify required profile updates
    assert.ok(portfolioSrc.includes('https://ieeexplore.ieee.org/document/11747181'))
    assert.ok(portfolioSrc.includes('95.83% test accuracy'))
    assert.ok(portfolioSrc.includes('Aug 2026 – Dec 2026'))
    assert.ok(portfolioSrc.includes('Jun 2026 – Aug 2026'))
    assert.ok(portfolioSrc.includes('Jan 2026 – Present'))
    assert.ok(portfolioSrc.includes('Oct 2025 – Jan 2026'))
    assert.ok(portfolioSrc.includes('217+'))
  })
})
