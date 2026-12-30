'use client'

import Link from 'next/link'

export default function ErrorBoundary({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        textAlign: 'center',
        background: 'var(--bg)',
        color: 'var(--text)',
      }}
    >
      <p
        style={{
          fontFamily: 'var(--font-jetbrains-mono)',
          fontSize: '0.8rem',
          color: 'var(--accent)',
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          marginBottom: '0.75rem',
        }}
      >
        Unexpected Error
      </p>
      <h1
        style={{
          fontFamily: 'var(--font-syne)',
          fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
          fontWeight: 600,
          marginBottom: '0.75rem',
        }}
      >
        Something went wrong.
      </h1>
      <p
        style={{
          color: 'var(--text2)',
          maxWidth: 440,
          marginBottom: '2rem',
          fontSize: '0.95rem',
        }}
      >
        An unexpected issue occurred while rendering this view. Please try again or return to the homepage.
      </p>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'center' }}>
        <button
          type="button"
          onClick={() => reset()}
          style={{
            padding: '0.7rem 1.4rem',
            borderRadius: 8,
            background: 'var(--accent)',
            color: 'var(--bg)',
            border: 'none',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Try Again
        </button>
        <Link
          href="/"
          style={{
            padding: '0.7rem 1.4rem',
            borderRadius: 8,
            border: '1px solid var(--border2)',
            color: 'var(--text)',
            textDecoration: 'none',
          }}
        >
          Back Home
        </Link>
      </div>
    </main>
  )
}
