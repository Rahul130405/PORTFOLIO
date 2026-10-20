import type { Metadata } from 'next'
import Background from '@/components/layout/Background'
import Navbar from '@/components/layout/Navbar'
import AboutView from '@/components/sections/AboutView'

export const metadata: Metadata = {
  title: 'About — Rahul Raj Jaiswal | Machine Learning & Full Stack Developer',
  description:
    'Learn about Rahul Raj Jaiswal — Machine Learning Developer & Full Stack Developer. Background, engineering experience at StartIQOS AI, technical skills, leadership at TokenTitan, education, and credentials.',
  alternates: {
    canonical: 'https://rrj-portfolio.vercel.app/about',
  },
  openGraph: {
    title: 'About — Rahul Raj Jaiswal',
    description:
      'Learn about Rahul Raj Jaiswal — Software Engineer on the Core Team at StartIQOS AI, ML & Full Stack Developer.',
    url: 'https://rrj-portfolio.vercel.app/about',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About — Rahul Raj Jaiswal',
    description:
      'Learn about Rahul Raj Jaiswal — Software Engineer on the Core Team at StartIQOS AI, ML & Full Stack Developer.',
  },
}

export default function AboutPage() {
  return (
    <>
      <Background />
      <Navbar />

      <main style={{ minHeight: 'calc(100vh - 120px)', padding: '7.5rem 1.5rem 5rem' }}>
        <AboutView />
      </main>

      <footer
        style={{
          borderTop: '1px solid var(--border)',
          padding: '2rem',
          textAlign: 'center',
          color: 'var(--text3)',
          fontSize: '0.8rem',
          fontFamily: 'var(--font-jetbrains-mono)',
        }}
      >
        Designed & Built by{' '}
        <span style={{ color: 'var(--accent)' }}>Rahul Raj Jaiswal</span>
        {' '}· {new Date().getFullYear()}
      </footer>
    </>
  )
}
