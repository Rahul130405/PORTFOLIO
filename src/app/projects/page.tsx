import type { Metadata } from 'next'
import Background from '@/components/layout/Background'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ProjectsView from '@/components/sections/ProjectsView'
import { getSiteUrl } from '@/lib/env'

const siteUrl = getSiteUrl()

export const metadata: Metadata = {
  title: 'Projects — Rahul Raj Jaiswal | AI, Security & Full Stack Systems',
  description:
    'Project showcase by Rahul Raj Jaiswal featuring EduBits, Koot-Niti, SwinPneumonia-Net (95.83% accuracy, IEEE Xplore), ChainVote, Developer Portfolio, InsightPDF, and JALNITI.',
  alternates: {
    canonical: `${siteUrl}/projects`,
  },
  openGraph: {
    title: 'Projects — Rahul Raj Jaiswal',
    description:
      'Explore machine learning models, cryptographic security tools, RAG document intelligence, and production full-stack systems.',
    url: `${siteUrl}/projects`,
    type: 'website',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Projects — Rahul Raj Jaiswal' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Projects — Rahul Raj Jaiswal',
    description:
      'AI, Computer Vision, Cryptographic Security, and Full Stack Engineering projects by Rahul Raj Jaiswal.',
    images: ['/opengraph-image'],
  },
}

export default function ProjectsPage() {
  return (
    <>
      <Background />
      <Navbar />

      <main style={{ minHeight: 'calc(100vh - 120px)', padding: '7.5rem 1.5rem 5rem' }}>
        <ProjectsView />
      </main>

      <Footer />
    </>
  )
}
