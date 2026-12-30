'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  PERSONAL,
  SKILLS,
  STATS,
  ACHIEVEMENTS,
  EXPERIENCE,
  EDUCATION,
  CERTIFICATIONS,
} from '@/data/portfolio'
import { useReveal } from '@/hooks/usePortfolio'
import { sanitizeExternalUrl } from '@/lib/security/url'
import {
  User,
  Briefcase,
  Wrench,
  GraduationCap,
  Trophy,
  Award,
  ExternalLink,
  ChevronRight,
  Code2,
} from 'lucide-react'

const BADGE_COLORS: Record<string, { bg: string; border: string; color: string }> = {
  purple: { bg: 'rgba(108,99,255,0.1)', border: 'rgba(108,99,255,0.25)', color: '#9b94ff' },
  teal: { bg: 'rgba(0,212,170,0.1)', border: 'rgba(0,212,170,0.25)', color: '#00d4aa' },
  red: { bg: 'rgba(255,107,107,0.1)', border: 'rgba(255,107,107,0.25)', color: '#ff8f8f' },
  blue: { bg: 'rgba(56,189,248,0.1)', border: 'rgba(56,189,248,0.25)', color: '#38bdf8' },
}

const TOC_ITEMS = [
  { id: 'overview', label: 'Overview', icon: <User size={13} /> },
  { id: 'experience', label: 'Experience & Leadership', icon: <Briefcase size={13} /> },
  { id: 'skills', label: 'Technical Skills', icon: <Wrench size={13} /> },
  { id: 'education', label: 'Education', icon: <GraduationCap size={13} /> },
  { id: 'achievements', label: 'Achievements', icon: <Trophy size={13} /> },
  { id: 'certifications', label: 'Certifications', icon: <Award size={13} /> },
]

export default function AboutView() {
  useReveal()
  const [activeTab, setActiveTab] = useState('overview')

  function scrollToSection(id: string) {
    setActiveTab(id)
    const el = document.getElementById(id)
    if (el) {
      const topOffset = 85
      const elPos = el.getBoundingClientRect().top + window.pageYOffset - topOffset
      window.scrollTo({ top: elPos, behavior: 'smooth' })
    }
  }

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>
      {/* Page Header */}
      <div className="reveal" style={{ marginBottom: '3rem' }}>

        <h1
          style={{
            fontFamily: 'var(--font-syne)',
            fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)',
            fontWeight: 600,
            letterSpacing: '-0.02em',
            color: 'var(--text)',
            marginBottom: '1rem',
            lineHeight: 1.15,
          }}
        >
          About & <span className="gradient-text-2">Background</span>
        </h1>

        <p
          style={{
            color: 'var(--text2)',
            fontSize: '1.05rem',
            lineHeight: 1.7,
            maxWidth: 680,
          }}
        >
          B.E. Computer Science &amp; Engineering undergraduate at Chandigarh University (2024–2028) specializing in
          Machine Learning, Backend Engineering, System Design, and Full Stack Development. {PERSONAL.role} at {PERSONAL.company},
          IEEE Xplore published researcher, and Joint Secretary at TokenTitan Club.
        </p>
      </div>

      {/* Page-Local Table of Contents Navigation Bar */}
      <div
        className="reveal"
        style={{
          position: 'sticky',
          top: '68px',
          zIndex: 900,
          background: 'rgba(11, 15, 20, 0.92)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(212, 170, 45, 0.65)',
          boxShadow: '0 0 14px rgba(212, 170, 45, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.04)',
          borderRadius: 12,
          padding: '0.6rem 0.75rem',
          marginBottom: '3.5rem',
          display: 'flex',
          gap: '0.5rem',
          overflowX: 'auto',
          scrollbarWidth: 'none',
        }}
      >
        {TOC_ITEMS.map(item => {
          const isCurrent = activeTab === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontFamily: 'var(--font-jetbrains-mono)',
                fontSize: '0.78rem',
                padding: '0.4rem 0.85rem',
                borderRadius: 8,
                background: isCurrent ? 'var(--accent)' : 'transparent',
                color: isCurrent ? 'var(--bg)' : 'var(--text2)',
                border: isCurrent ? '1px solid var(--accent)' : '1px solid transparent',
                cursor: 'pointer',
                fontWeight: isCurrent ? 600 : 400,
                whiteSpace: 'nowrap',
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={e => {
                if (!isCurrent) {
                  e.currentTarget.style.color = 'var(--text)'
                  e.currentTarget.style.background = 'var(--surface)'
                }
              }}
              onMouseLeave={e => {
                if (!isCurrent) {
                  e.currentTarget.style.color = 'var(--text2)'
                  e.currentTarget.style.background = 'transparent'
                }
              }}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          )
        })}
      </div>

      {/* ─── SECTION 1: OVERVIEW & BIO ─── */}
      <section id="overview" style={{ marginBottom: '6rem', scrollMarginTop: '100px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem', alignItems: 'center' }}>
          <div className="reveal">
            <span
              style={{
                fontFamily: 'var(--font-jetbrains-mono)',
                fontSize: '0.75rem',
                color: 'var(--accent)',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                display: 'inline-block',
                marginBottom: '0.75rem',
              }}
            >
              First-Principles Engineering
            </span>
            <h2
              style={{
                fontFamily: 'var(--font-syne)',
                fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                fontWeight: 700,
                lineHeight: 1.25,
                color: 'var(--text)',
                marginBottom: '1.25rem',
              }}
            >
              I craft intelligent systems and <span className="gradient-text-2">production-ready software.</span>
            </h2>

            {PERSONAL.bio.map((p, i) => (
              <p
                key={i}
                style={{
                  color: 'var(--text2)',
                  fontSize: '0.96rem',
                  lineHeight: 1.8,
                  marginBottom: '1rem',
                }}
              >
                {p}
              </p>
            ))}

            {/* Core Capability Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginTop: '1.75rem' }}>
              {[
                { icon: '🤖', title: 'AI, RAG & CV', sub: 'LangChain, FAISS, PyTorch & Doc AI' },
                { icon: '⚡', title: 'Full Stack', sub: 'React, Next.js & TypeScript' },
                { icon: '⚙️', title: 'Backend & Design', sub: 'Node.js, FastAPI & scalable APIs' },
                { icon: '📄', title: 'Research', sub: 'IEEE Xplore published author' },
              ].map(card => (
                <div
                  key={card.title}
                  style={{
                    background: 'var(--surface)',
                    border: '1px solid var(--border)',
                    borderRadius: 12,
                    padding: '1.25rem',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'var(--accent)'
                    e.currentTarget.style.transform = 'translateY(-3px)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'var(--border)'
                    e.currentTarget.style.transform = 'translateY(0)'
                  }}
                >
                  <div style={{ fontSize: '1.4rem', marginBottom: '0.4rem' }}>{card.icon}</div>
                  <h4 style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.2rem', color: 'var(--text)' }}>
                    {card.title}
                  </h4>
                  <p style={{ fontSize: '0.78rem', color: 'var(--text3)', margin: 0 }}>{card.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Code Configuration Box & Stats */}
          <div className="reveal">
            <div
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 20,
                padding: '2rem',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 12px 30px rgba(0,0,0,0.3)',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  background:
                    'linear-gradient(135deg, rgba(201,162,39,0.03), rgba(79,179,172,0.03))',
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  fontFamily: 'var(--font-jetbrains-mono)',
                  fontSize: '0.78rem',
                  color: 'var(--text3)',
                  marginBottom: '1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                }}
              >
                <Code2 size={14} />
                <span>{'// rahul.config.js'}</span>
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-jetbrains-mono)',
                  fontSize: '0.84rem',
                  lineHeight: 1.9,
                  color: 'var(--text)',
                }}
              >
                <span style={{ color: '#6c63ff' }}>const</span>{' '}
                <span style={{ color: '#00d4aa' }}>developer</span>{' '}
                <span style={{ color: 'var(--text2)' }}>= {'{'}</span>
                <br />
                &nbsp;&nbsp;<span style={{ color: '#38bdf8' }}>name</span>
                <span style={{ color: 'var(--text2)' }}>:</span>{' '}
                <span style={{ color: '#ffc400' }}>&apos;{PERSONAL.name}&apos;</span>
                <span style={{ color: 'var(--text2)' }}>,</span>
                <br />
                &nbsp;&nbsp;<span style={{ color: '#38bdf8' }}>role</span>
                <span style={{ color: 'var(--text2)' }}>:</span>{' '}
                <span style={{ color: '#ffc400' }}>&apos;{PERSONAL.role}&apos;</span>
                <span style={{ color: 'var(--text2)' }}>,</span>
                <br />
                &nbsp;&nbsp;<span style={{ color: '#38bdf8' }}>company</span>
                <span style={{ color: 'var(--text2)' }}>:</span>{' '}
                <span style={{ color: '#ffc400' }}>&apos;{PERSONAL.company}&apos;</span>
                <span style={{ color: 'var(--text2)' }}>,</span>
                <br />
                &nbsp;&nbsp;<span style={{ color: '#38bdf8' }}>focus</span>
                <span style={{ color: 'var(--text2)' }}>:</span>{' '}
                <span style={{ color: '#ffc400' }}>&apos;ML, RAG &amp; System Design&apos;</span>
                <span style={{ color: 'var(--text2)' }}>,</span>
                <br />
                &nbsp;&nbsp;<span style={{ color: '#38bdf8' }}>available</span>
                <span style={{ color: 'var(--text2)' }}>:</span>{' '}
                <span style={{ color: '#00d4aa' }}>{String(PERSONAL.available)}</span>
                <span style={{ color: 'var(--text2)' }}>,</span>
                <br />
                &nbsp;&nbsp;<span style={{ color: '#38bdf8' }}>location</span>
                <span style={{ color: 'var(--text2)' }}>:</span>{' '}
                <span style={{ color: '#ffc400' }}>&apos;{PERSONAL.location}&apos;</span>
                <br />
                <span style={{ color: 'var(--text2)' }}>{'}'}</span>
              </div>

              {/* Stats Bar */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-around',
                  marginTop: '1.75rem',
                  paddingTop: '1.5rem',
                  borderTop: '1px solid var(--border)',
                }}
              >
                {STATS.map(s => (
                  <div key={s.label} style={{ textAlign: 'center' }}>
                    <div
                      style={{
                        fontFamily: 'var(--font-syne)',
                        fontSize: '1.8rem',
                        fontWeight: 800,
                        background: 'linear-gradient(135deg, var(--accent), var(--accent2))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      {s.num}
                    </div>
                    <div
                      style={{
                        fontSize: '0.72rem',
                        color: 'var(--text3)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        fontFamily: 'var(--font-jetbrains-mono)',
                      }}
                    >
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SECTION 2: WORK EXPERIENCE & LEADERSHIP ─── */}
      <section id="experience" style={{ marginBottom: '6rem', scrollMarginTop: '100px' }}>
        <div className="reveal" style={{ marginBottom: '2.5rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-jetbrains-mono)',
              fontSize: '0.75rem',
              color: 'var(--accent)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              display: 'inline-block',
              marginBottom: '0.5rem',
            }}
          >
            Track Record
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-syne)',
              fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
              fontWeight: 700,
              color: 'var(--text)',
              margin: 0,
            }}
          >
            Work Experience & <span className="gradient-text-2">Leadership</span>
          </h2>
          <p style={{ color: 'var(--text2)', fontSize: '0.95rem', marginTop: '0.5rem' }}>
            Production engineering at StartIQOS AI and executive community leadership at TokenTitan Club.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem',
          }}
        >
          {EXPERIENCE.map((exp, i) => (
            <div
              key={i}
              className="reveal"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 18,
                padding: '2rem',
                transition: 'all 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--accent)'
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.3)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1rem',
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 10,
                      background: 'rgba(201,162,39,0.12)',
                      border: '1px solid rgba(201,162,39,0.25)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.25rem',
                    }}
                  >
                    {exp.icon}
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-jetbrains-mono)',
                      fontSize: '0.78rem',
                      color: 'var(--accent)',
                      background: 'var(--bg2)',
                      padding: '0.25rem 0.65rem',
                      borderRadius: 6,
                      border: '1px solid var(--border)',
                    }}
                  >
                    {exp.period}
                  </span>
                </div>

                <h3
                  style={{
                    fontFamily: 'var(--font-syne)',
                    fontWeight: 700,
                    fontSize: '1.15rem',
                    color: 'var(--text)',
                    marginBottom: '0.25rem',
                  }}
                >
                  {exp.title}
                </h3>

                <div
                  style={{
                    fontSize: '0.85rem',
                    color: 'var(--accent2)',
                    marginBottom: exp.progression ? '0.45rem' : '1rem',
                    fontFamily: 'var(--font-jetbrains-mono)',
                  }}
                >
                  {exp.org}
                </div>

                {exp.progression && (
                  <div
                    style={{
                      display: 'inline-block',
                      fontFamily: 'var(--font-jetbrains-mono)',
                      fontSize: '0.72rem',
                      color: 'var(--accent)',
                      background: 'rgba(201,162,39,0.1)',
                      border: '1px solid rgba(201,162,39,0.22)',
                      padding: '0.18rem 0.55rem',
                      borderRadius: 999,
                      marginBottom: '0.9rem',
                    }}
                  >
                    ↑ {exp.progression}
                  </div>
                )}

                <p
                  style={{
                    fontSize: '0.9rem',
                    color: 'var(--text2)',
                    lineHeight: 1.68,
                    marginBottom: exp.highlights && exp.highlights.length > 0 ? '0.9rem' : '1.5rem',
                  }}
                >
                  {exp.desc}
                </p>

                {exp.highlights && exp.highlights.length > 0 && (
                  <ul
                    style={{
                      margin: '0 0 1.4rem',
                      paddingLeft: '1.1rem',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.4rem',
                      color: 'var(--text2)',
                      fontSize: '0.84rem',
                      lineHeight: 1.6,
                    }}
                  >
                    {exp.highlights.map((bullet, idx) => (
                      <li key={idx}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                {exp.tags.map(tag => (
                  <span
                    key={tag}
                    style={{
                      fontFamily: 'var(--font-jetbrains-mono)',
                      fontSize: '0.74rem',
                      padding: '0.2rem 0.55rem',
                      borderRadius: 6,
                      background: 'var(--bg2)',
                      color: 'var(--text3)',
                      border: '1px solid var(--border)',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── SECTION 3: TECHNICAL SKILLS ─── */}
      <section id="skills" style={{ marginBottom: '6rem', scrollMarginTop: '100px' }}>
        <div className="reveal" style={{ marginBottom: '2.5rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-jetbrains-mono)',
              fontSize: '0.75rem',
              color: 'var(--accent)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              display: 'inline-block',
              marginBottom: '0.5rem',
            }}
          >
            Core Competencies
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-syne)',
              fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
              fontWeight: 700,
              color: 'var(--text)',
              margin: 0,
            }}
          >
            Technical <span className="gradient-text-2">Skills</span>
          </h2>
          <p style={{ color: 'var(--text2)', fontSize: '0.95rem', marginTop: '0.5rem' }}>
            Languages, frameworks, machine learning toolkits, and computer science foundations.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {SKILLS.map(cat => {
            const colors = BADGE_COLORS[cat.color] || BADGE_COLORS.purple
            return (
              <div
                key={cat.title}
                className="reveal"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 16,
                  padding: '1.75rem',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--border2)'
                  e.currentTarget.style.transform = 'translateY(-3px)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-syne)',
                    fontWeight: 600,
                    fontSize: '0.88rem',
                    color: 'var(--text3)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    marginBottom: '1.25rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                  }}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.title}</span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {cat.badges.map(badge => (
                    <span
                      key={badge}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        padding: '0.35rem 0.75rem',
                        borderRadius: 8,
                        fontSize: '0.8rem',
                        fontFamily: 'var(--font-jetbrains-mono)',
                        fontWeight: 500,
                        border: '1px solid',
                        background: colors.bg,
                        borderColor: colors.border,
                        color: colors.color,
                        transition: 'transform 0.15s ease',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
                      onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* ─── SECTION 4: EDUCATION ─── */}
      <section id="education" style={{ marginBottom: '6rem', scrollMarginTop: '100px' }}>
        <div className="reveal" style={{ marginBottom: '2.5rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-jetbrains-mono)',
              fontSize: '0.75rem',
              color: 'var(--accent)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              display: 'inline-block',
              marginBottom: '0.5rem',
            }}
          >
            Academic Foundation
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-syne)',
              fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
              fontWeight: 700,
              color: 'var(--text)',
              margin: 0,
            }}
          >
            Academic <span className="gradient-text-2">Background</span>
          </h2>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {EDUCATION.map((edu, i) => (
            <div
              key={i}
              className="reveal"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 16,
                padding: '1.75rem',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--accent)'
                e.currentTarget.style.transform = 'translateY(-3px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.transform = 'translateY(0)'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.75rem',
                }}
              >
                <h3
                  style={{
                    fontFamily: 'var(--font-syne)',
                    fontWeight: 700,
                    fontSize: '1.1rem',
                    color: 'var(--text)',
                    margin: 0,
                  }}
                >
                  {edu.institution}
                </h3>
                <span
                  style={{
                    fontFamily: 'var(--font-jetbrains-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--accent)',
                    background: 'var(--bg2)',
                    padding: '0.2rem 0.6rem',
                    borderRadius: 6,
                    border: '1px solid var(--border)',
                  }}
                >
                  {edu.period}
                </span>
              </div>

              <div
                style={{
                  fontSize: '0.9rem',
                  color: 'var(--accent2)',
                  marginBottom: '0.75rem',
                  fontFamily: 'var(--font-jetbrains-mono)',
                  fontWeight: 500,
                }}
              >
                {edu.degree}
              </div>

              <p style={{ fontSize: '0.88rem', color: 'var(--text2)', lineHeight: 1.65, margin: 0 }}>
                {edu.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── SECTION 5: ACHIEVEMENTS ─── */}
      <section id="achievements" style={{ marginBottom: '6rem', scrollMarginTop: '100px' }}>
        <div className="reveal" style={{ marginBottom: '2.5rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-jetbrains-mono)',
              fontSize: '0.75rem',
              color: 'var(--accent)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              display: 'inline-block',
              marginBottom: '0.5rem',
            }}
          >
            Recognition & Contests
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-syne)',
              fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
              fontWeight: 700,
              color: 'var(--text)',
              margin: 0,
            }}
          >
            Achievements &amp; <span className="gradient-text-2">Research</span>
          </h2>
        </div>

        <div style={{ position: 'relative', maxWidth: 760, margin: '0 auto' }}>
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 8,
              bottom: 8,
              width: 1,
              background: 'linear-gradient(to bottom, var(--accent), var(--accent2), transparent)',
            }}
          />
          {ACHIEVEMENTS.map((a, i) => (
            <div
              key={i}
              className="reveal"
              style={{
                paddingLeft: '2.5rem',
                paddingBottom: '2.5rem',
                position: 'relative',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  left: -6,
                  top: 4,
                  width: 13,
                  height: 13,
                  background: 'var(--accent)',
                  borderRadius: '50%',
                  border: '2px solid var(--bg)',
                  boxShadow: '0 0 12px var(--glow)',
                }}
              />
              <div
                style={{
                  fontFamily: 'var(--font-jetbrains-mono)',
                  fontSize: '0.75rem',
                  color: 'var(--accent)',
                  marginBottom: '0.4rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                }}
              >
                {a.year}
              </div>

              <div
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 14,
                  padding: '1.5rem',
                  transition: 'all 0.3s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'var(--accent)'
                  e.currentTarget.style.transform = 'translateX(6px)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'var(--border)'
                  e.currentTarget.style.transform = 'translateX(0)'
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.5rem',
                    flexWrap: 'wrap',
                    gap: '0.5rem',
                  }}
                >
                  <h3
                    style={{
                      fontFamily: 'var(--font-syne)',
                      fontWeight: 700,
                      fontSize: '1.1rem',
                      color: 'var(--text)',
                      margin: 0,
                    }}
                  >
                    {a.title}
                  </h3>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      background: 'rgba(201,162,39,0.12)',
                      border: '1px solid rgba(201,162,39,0.25)',
                      borderRadius: 6,
                      padding: '0.2rem 0.65rem',
                      fontSize: '0.76rem',
                      color: 'var(--accent)',
                      fontFamily: 'var(--font-jetbrains-mono)',
                      fontWeight: 500,
                    }}
                  >
                    {a.badge}
                  </span>
                </div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text2)', lineHeight: 1.68, margin: 0 }}>
                  {a.desc}
                </p>
                {sanitizeExternalUrl(a.link) && (
                  <a
                    href={sanitizeExternalUrl(a.link)}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      marginTop: '0.85rem',
                      fontSize: '0.8rem',
                      fontFamily: 'var(--font-jetbrains-mono)',
                      color: 'var(--accent2)',
                      textDecoration: 'none',
                    }}
                  >
                    <span>View Reference</span>
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ─── SECTION 6: CERTIFICATIONS ─── */}
      <section id="certifications" style={{ marginBottom: '6rem', scrollMarginTop: '100px' }}>
        <div className="reveal" style={{ marginBottom: '2.5rem' }}>
          <span
            style={{
              fontFamily: 'var(--font-jetbrains-mono)',
              fontSize: '0.75rem',
              color: 'var(--accent)',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              display: 'inline-block',
              marginBottom: '0.5rem',
            }}
          >
            Verified Credentials
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-syne)',
              fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
              fontWeight: 700,
              color: 'var(--text)',
              margin: 0,
            }}
          >
            Professional <span className="gradient-text-2">Certifications</span>
          </h2>
          <p style={{ color: 'var(--text2)', fontSize: '0.95rem', marginTop: '0.5rem' }}>
            Verified technical certifications, specializations, and research presentations.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
          }}
        >
          {CERTIFICATIONS.map((cert, i) => {
            const cardInner = (
              <div
                className="reveal"
                style={{
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  borderRadius: 16,
                  padding: '1.6rem',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.3s ease',
                  cursor: cert.link ? 'pointer' : 'default',
                }}
                onMouseEnter={e => {
                  if (cert.link) {
                    e.currentTarget.style.borderColor = 'var(--accent)'
                    e.currentTarget.style.transform = 'translateY(-4px)'
                    e.currentTarget.style.boxShadow = '0 10px 24px rgba(0,0,0,0.3)'
                  }
                }}
                onMouseLeave={e => {
                  if (cert.link) {
                    e.currentTarget.style.borderColor = 'var(--border)'
                    e.currentTarget.style.transform = 'translateY(0)'
                    e.currentTarget.style.boxShadow = 'none'
                  }
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '0.75rem',
                      gap: '0.5rem',
                    }}
                  >
                    <span
                      style={{
                        fontSize: '0.78rem',
                        color: 'var(--accent)',
                        fontFamily: 'var(--font-jetbrains-mono)',
                        fontWeight: 600,
                      }}
                    >
                      {cert.issuer}
                    </span>
                    {cert.period && (
                      <span
                        style={{
                          fontSize: '0.74rem',
                          color: 'var(--text3)',
                          fontFamily: 'var(--font-jetbrains-mono)',
                        }}
                      >
                        {cert.period}
                      </span>
                    )}
                  </div>
                  <h3
                    style={{
                      fontFamily: 'var(--font-syne)',
                      fontWeight: 700,
                      fontSize: '1.02rem',
                      lineHeight: 1.4,
                      color: 'var(--text)',
                      marginBottom: '0.5rem',
                    }}
                  >
                    {cert.name}
                  </h3>
                </div>

                {cert.link && (
                  <div
                    style={{
                      marginTop: '1.25rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      color: 'var(--accent2)',
                      fontSize: '0.8rem',
                      fontFamily: 'var(--font-jetbrains-mono)',
                      fontWeight: 500,
                    }}
                  >
                    <span>View Certificate</span>
                    <ExternalLink size={13} />
                  </div>
                )}
              </div>
            )

            const safeLink = sanitizeExternalUrl(cert.link)
            return safeLink ? (
              <a
                key={i}
                href={safeLink}
                target="_blank"
                rel="noopener noreferrer"
                style={{ textDecoration: 'none', display: 'block', height: '100%' }}
              >
                {cardInner}
              </a>
            ) : (
              <div key={i} style={{ height: '100%' }}>
                {cardInner}
              </div>
            )
          })}
        </div>
      </section>

      {/* ─── BOTTOM CTA: CONNECT OR EXPLORE ─── */}
      <div
        className="reveal"
        style={{
          marginTop: '4rem',
          padding: '2.5rem',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 20,
          textAlign: 'center',
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font-syne)',
            fontSize: '1.5rem',
            fontWeight: 700,
            color: 'var(--text)',
            marginBottom: '0.75rem',
          }}
        >
          Let&apos;s build something exceptional together.
        </h3>
        <p
          style={{
            color: 'var(--text2)',
            fontSize: '0.95rem',
            maxWidth: 540,
            margin: '0 auto 1.75rem',
          }}
        >
          Explore my complete project portfolio or connect directly to discuss technical roles,
          partnerships, and projects.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <Link
            href="/projects"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.7rem 1.6rem',
              background: 'var(--text)',
              color: 'var(--bg)',
              borderRadius: 8,
              fontFamily: 'var(--font-dm-sans)',
              fontWeight: 600,
              fontSize: '0.9rem',
              textDecoration: 'none',
              transition: 'opacity 0.2s ease',
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.9')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            <span>View All Projects</span>
            <ChevronRight size={15} />
          </Link>
          <Link
            href="/contact"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.7rem 1.6rem',
              background: 'var(--accent)',
              color: 'var(--bg)',
              borderRadius: 8,
              fontFamily: 'var(--font-dm-sans)',
              fontWeight: 600,
              fontSize: '0.9rem',
              textDecoration: 'none',
              transition: 'opacity 0.2s ease',
            }}
            onMouseEnter={e => (e.currentTarget.style.opacity = '0.9')}
            onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
          >
            <span>Contact Me</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
