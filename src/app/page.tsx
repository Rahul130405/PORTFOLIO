import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Background from '@/components/layout/Background'
import HeroSection from '@/components/sections/HeroSection'

export const metadata: Metadata = {
  title: 'Rahul Raj Jaiswal — Machine Learning Developer | Full Stack Developer',
  description:
    'Portfolio of Rahul Raj Jaiswal — Machine Learning Developer & Full Stack Developer. Software Engineer — Core Team at StartIQOS AI. Building intelligent AI systems, computer vision models, and scalable software.',
  alternates: {
    canonical: 'https://rrj-portfolio.vercel.app',
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: 'https://rrj-portfolio.vercel.app',
    title: 'Rahul Raj Jaiswal — Machine Learning Developer | Full Stack Developer',
    description:
      'Machine Learning Developer | Full Stack Developer · Software Engineer — Core Team at StartIQOS AI',
    siteName: 'Rahul Raj Jaiswal Portfolio',
    images: [{ url: '/og-image.png', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rahul Raj Jaiswal — Machine Learning Developer | Full Stack Developer',
    description:
      'Machine Learning Developer | Full Stack Developer · Software Engineer — Core Team at StartIQOS AI',
    images: ['/og-image.png'],
  },
}

export default function Home() {
  return (
    <>
      <Background />
      <Navbar />

      <main style={{ minHeight: 'calc(100vh - 120px)' }}>
        <HeroSection />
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
