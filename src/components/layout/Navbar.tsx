'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useScrollProgress } from '@/hooks/usePortfolio'
import { PERSONAL } from '@/data/portfolio'
import { Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const progress = useScrollProgress()
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  // Close mobile menu on Escape key
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileOpen])

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  function isLinkActive(href: string) {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <>
      {/* Scroll Progress Bar */}
      <div
        id="progress-bar"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          height: 2,
          background: 'linear-gradient(90deg, var(--accent), var(--accent2))',
          width: `${progress}%`,
          zIndex: 10001,
          transition: 'width 0.05s',
        }}
      />

      {/* Main Navbar */}
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          background: 'rgba(11, 15, 20, 0.85)',
          borderBottom: '1px solid var(--border)',
          transition: 'background 0.3s ease, border-color 0.3s ease',
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: '0 auto',
            padding: '0.9rem 1.75rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Brand Logo */}
          <Link
            href="/"
            style={{
              fontFamily: 'var(--font-syne)',
              fontWeight: 800,
              fontSize: '1.25rem',
              letterSpacing: '-0.02em',
              background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              textDecoration: 'none',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              transition: 'opacity 0.2s ease',
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            {PERSONAL.shortName}
          </Link>

          {/* Desktop Navigation Links — exactly Home, About, Projects, Contact */}
          <nav aria-label="Main Navigation" className="desktop-nav">
            <ul
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '2.25rem',
                listStyle: 'none',
                margin: 0,
                padding: 0,
              }}
            >
              {NAV_ITEMS.map(item => {
                const active = isLinkActive(item.href)
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      style={{
                        position: 'relative',
                        color: active ? 'var(--accent)' : 'var(--text2)',
                        textDecoration: 'none',
                        fontSize: '0.9rem',
                        fontWeight: active ? 600 : 400,
                        fontFamily: 'var(--font-dm-sans)',
                        letterSpacing: '0.01em',
                        padding: '0.35rem 0.2rem',
                        transition: 'color 0.2s ease',
                      }}
                      onMouseEnter={e => {
                        if (!active) e.currentTarget.style.color = 'var(--text)'
                      }}
                      onMouseLeave={e => {
                        if (!active) e.currentTarget.style.color = 'var(--text2)'
                      }}
                    >
                      {item.label}
                      {active && (
                        <span
                          style={{
                            position: 'absolute',
                            bottom: -4,
                            left: 0,
                            right: 0,
                            height: 2,
                            background: 'var(--accent)',
                            borderRadius: 1,
                            boxShadow: '0 0 10px var(--glow)',
                          }}
                        />
                      )}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          {/* Mobile Hamburger Toggle Button */}
          <button
            type="button"
            className="mobile-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(prev => !prev)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              color: 'var(--text)',
              cursor: 'pointer',
              padding: '0.4rem',
              borderRadius: 6,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer / Dropdown */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          style={{
            position: 'fixed',
            inset: 0,
            top: '58px',
            zIndex: 999,
            background: 'rgba(11, 15, 20, 0.98)',
            backdropFilter: 'blur(20px)',
            WebkitBackdropFilter: 'blur(20px)',
            padding: '2rem 1.5rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            borderTop: '1px solid var(--border2)',
            animation: 'fadeUp 0.25s ease both',
          }}
        >
          <nav aria-label="Mobile Navigation Links">
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '0.5rem',
              }}
            >
              {NAV_ITEMS.map(item => {
                const active = isLinkActive(item.href)
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '1rem 1.25rem',
                        borderRadius: 10,
                        background: active ? 'rgba(201,162,39,0.1)' : 'transparent',
                        border: active ? '1px solid var(--border2)' : '1px solid transparent',
                        color: active ? 'var(--accent)' : 'var(--text)',
                        textDecoration: 'none',
                        fontFamily: 'var(--font-syne)',
                        fontSize: '1.2rem',
                        fontWeight: active ? 600 : 500,
                        transition: 'all 0.2s ease',
                      }}
                    >
                      <span>{item.label}</span>
                      <span style={{ fontSize: '0.9rem', color: active ? 'var(--accent)' : 'var(--text3)' }}>
                        →
                      </span>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div
            style={{
              paddingTop: '1.5rem',
              borderTop: '1px solid var(--border)',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.75rem',
            }}
          >
            <div
              style={{
                fontFamily: 'var(--font-jetbrains-mono)',
                fontSize: '0.75rem',
                color: 'var(--text3)',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}
            >
              Rahul Raj Jaiswal
            </div>
            <div style={{ color: 'var(--text2)', fontSize: '0.85rem' }}>
              Machine Learning & Full Stack Developer
            </div>
          </div>
        </div>
      )}

      {/* Responsive styles */}
      <style jsx>{`
        @media (max-width: 768px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-toggle {
            display: flex !important;
          }
        }
      `}</style>
    </>
  )
}
