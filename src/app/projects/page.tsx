import type { Metadata } from 'next'
import Background from '@/components/layout/Background'
import Navbar from '@/components/layout/Navbar'
import ProjectsView from '@/components/sections/ProjectsView'

export const metadata: Metadata = {
  title: 'Projects — Rahul Raj Jaiswal | Machine Learning & Full Stack Developer',
  description:
    'Complete project showcase and research projects by Rahul Raj Jaiswal. Featuring SwinPneumonia-Net, ChainVote, EduBits, Koot-Niti, JALNITI, InsightPDF, and Developer Portfolio.',
  alternates: {
    canonical: 'https://rrj-portfolio.vercel.app/projects',
  },
  openGraph: {
    title: 'Projects — Rahul Raj Jaiswal',
    description:
      'Explore machine learning models, cryptographic security tools, and production full-stack systems engineered by Rahul Raj Jaiswal.',
    url: 'https://rrj-portfolio.vercel.app/projects',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Projects — Rahul Raj Jaiswal',
    description:
      'Explore machine learning models, cryptographic security tools, and production full-stack systems engineered by Rahul Raj Jaiswal.',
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
