import type { Metadata } from 'next'
import { Fraunces, DM_Sans, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import RefreshRedirectHandler from '@/components/layout/RefreshRedirectHandler'
import { getSiteUrl } from '@/lib/env'

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-syne',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-dm-sans',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
})

const siteUrl = getSiteUrl()

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Rahul Raj Jaiswal — Machine Learning Developer | Full Stack Developer | Software Engineer',
  description:
    'Portfolio of Rahul Raj Jaiswal — Machine Learning Developer, Full Stack Developer, and Software Engineer – Core Team at StartIQOS AI. Building AI-powered applications, computer vision models, RAG pipelines, and scalable full-stack systems.',
  keywords: [
    'Rahul Raj Jaiswal',
    'Machine Learning Developer',
    'Full Stack Developer',
    'Software Engineer',
    'StartIQOS AI',
    'SwinPneumonia-Net',
    'IEEE Xplore',
    'RAG',
    'LangChain',
    'FAISS',
    'PyTorch',
    'Next.js',
    'System Design',
    'Portfolio',
  ],
  authors: [{ name: 'Rahul Raj Jaiswal', url: siteUrl }],
  creator: 'Rahul Raj Jaiswal',
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    title: 'Rahul Raj Jaiswal — Machine Learning Developer | Full Stack Developer | Software Engineer',
    description:
      'Software Engineer – Core Team at StartIQOS AI · Building AI-powered applications, computer vision models, RAG systems, and scalable full-stack software.',
    siteName: 'Rahul Raj Jaiswal Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Rahul Raj Jaiswal — Machine Learning Developer | Full Stack Developer | Software Engineer',
    description:
      'Software Engineer – Core Team at StartIQOS AI · AI, Computer Vision, RAG & Full Stack Engineering.',
  },
  robots: { index: true, follow: true },
  icons: {
    icon: '/logo.png',
    apple: '/logo.png',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${fraunces.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
      <body className={`${dmSans.className} antialiased`}>
        <RefreshRedirectHandler />
        {children}
      </body>
    </html>
  )
}
