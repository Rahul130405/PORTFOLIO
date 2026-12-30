import type { Metadata } from 'next'
import Navbar from '@/components/layout/Navbar'
import Background from '@/components/layout/Background'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/sections/HeroSection'
import { getSiteUrl } from '@/lib/env'

const siteUrl = getSiteUrl()

export const metadata: Metadata = {
  title: 'Rahul Raj Jaiswal — Machine Learning Developer | Full Stack Developer | Software Engineer',
  description:
    'Portfolio of Rahul Raj Jaiswal — Software Engineer – Core Team at StartIQOS AI. Building AI-powered applications, computer vision models, backend services, and scalable full-stack systems.',
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    title: 'Rahul Raj Jaiswal — Machine Learning Developer | Full Stack Developer | Software Engineer',
    description:
      'Software Engineer – Core Team at StartIQOS AI · AI-powered applications, computer vision, backend engineering, and scalable full-stack systems.',
    siteName: 'Rahul Raj Jaiswal Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rahul Raj Jaiswal — Machine Learning Developer | Full Stack Developer | Software Engineer',
    description:
      'Software Engineer – Core Team at StartIQOS AI · AI, Computer Vision, RAG & Full Stack Engineering.',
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

      <Footer />
    </>
  )
}
