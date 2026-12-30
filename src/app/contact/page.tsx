import type { Metadata } from 'next'
import Background from '@/components/layout/Background'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ContactView from '@/components/sections/ContactView'
import { getSiteUrl } from '@/lib/env'

const siteUrl = getSiteUrl()

export const metadata: Metadata = {
  title: 'Contact — Rahul Raj Jaiswal | Machine Learning & Full Stack Developer',
  description:
    'Connect with Rahul Raj Jaiswal to discuss software engineering roles, machine learning systems, backend architecture, internships, and technical collaboration.',
  alternates: {
    canonical: `${siteUrl}/contact`,
  },
  openGraph: {
    title: 'Contact — Rahul Raj Jaiswal',
    description:
      'Connect with Rahul Raj Jaiswal for engineering opportunities, research collaboration, and full-stack or AI projects.',
    url: `${siteUrl}/contact`,
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Contact — Rahul Raj Jaiswal' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact — Rahul Raj Jaiswal',
    description:
      'Get in touch with Rahul Raj Jaiswal for software engineering, AI/ML, and collaboration opportunities.',
    images: ['/opengraph-image'],
  },
}

export default function ContactPage() {
  return (
    <>
      <Background />
      <Navbar />

      <main style={{ minHeight: 'calc(100vh - 120px)', padding: '7.5rem 1.5rem 4rem' }}>
        <ContactView />
      </main>

      <Footer />
    </>
  )
}
