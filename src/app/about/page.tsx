import type { Metadata } from 'next'
import Background from '@/components/layout/Background'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import AboutView from '@/components/sections/AboutView'
import { getSiteUrl } from '@/lib/env'

const siteUrl = getSiteUrl()

export const metadata: Metadata = {
  title: 'About — Rahul Raj Jaiswal | Machine Learning, Full Stack & Software Engineer',
  description:
    'Background, experience at StartIQOS AI, technical skills, IEEE Xplore published research, leadership at TokenTitan Club, education, achievements, and certifications of Rahul Raj Jaiswal.',
  alternates: {
    canonical: `${siteUrl}/about`,
  },
  openGraph: {
    title: 'About — Rahul Raj Jaiswal',
    description:
      'B.E. CSE at Chandigarh University, Software Engineer – Core Team at StartIQOS AI, IEEE Xplore published researcher, and Joint Secretary at TokenTitan Club.',
    url: `${siteUrl}/about`,
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'About — Rahul Raj Jaiswal' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About — Rahul Raj Jaiswal',
    description:
      'Software Engineer – Core Team at StartIQOS AI · ML, RAG, Computer Vision, Backend Engineering & System Design.',
    images: ['/opengraph-image'],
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

      <Footer />
    </>
  )
}
