import Link from 'next/link'
import Background from '@/components/layout/Background'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export default function NotFound() {
  return (
    <>
      <Background />
      <Navbar />
      <main
        style={{
          minHeight: 'calc(100vh - 120px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '6rem 1.5rem 4rem',
          textAlign: 'center',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-jetbrains-mono)',
            fontSize: '0.85rem',
            color: 'var(--accent)',
            letterSpacing: '0.12em',
            marginBottom: '0.75rem',
          }}
        >
          404 · NOT FOUND
        </p>
        <h1
          style={{
            fontFamily: 'var(--font-syne)',
            fontSize: 'clamp(2rem, 5vw, 3rem)',
            fontWeight: 600,
            color: 'var(--text)',
            marginBottom: '1rem',
          }}
        >
          Page Not Found
        </h1>
        <p
          style={{
            color: 'var(--text2)',
            maxWidth: 460,
            marginBottom: '2rem',
            fontSize: '0.98rem',
            lineHeight: 1.7,
          }}
        >
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link
          href="/"
          style={{
            padding: '0.75rem 1.6rem',
            borderRadius: 8,
            background: 'var(--accent)',
            color: 'var(--bg)',
            fontWeight: 600,
            fontSize: '0.92rem',
            textDecoration: 'none',
          }}
        >
          Return Home →
        </Link>
      </main>
      <Footer />
    </>
  )
}
