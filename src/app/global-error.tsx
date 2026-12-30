'use client'

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#0B0F14',
          color: '#F1EDE4',
          fontFamily: 'system-ui, sans-serif',
          padding: '2rem',
          textAlign: 'center',
        }}
      >
        <h1 style={{ fontSize: '1.8rem', marginBottom: '0.75rem' }}>
          Application Error
        </h1>
        <p style={{ color: '#838B98', maxWidth: 420, marginBottom: '1.5rem' }}>
          Something unexpected occurred. Please reload or try again.
        </p>
        <button
          type="button"
          onClick={() => reset()}
          style={{
            padding: '0.7rem 1.4rem',
            borderRadius: 8,
            background: '#C9A227',
            color: '#0B0F14',
            border: 'none',
            fontWeight: 600,
            cursor: 'pointer',
          }}
        >
          Reload
        </button>
      </body>
    </html>
  )
}
