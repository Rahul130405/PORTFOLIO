'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { PROJECTS, Project } from '@/data/portfolio'
import { useReveal } from '@/hooks/usePortfolio'
import { sanitizeExternalUrl } from '@/lib/security/url'
import {
  Github,
  ExternalLink,
  FileText,
  Search,
  Sparkles,
  X,
  Code2,
} from 'lucide-react'

export default function ProjectsView() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [searchQuery, setSearchQuery] = useState<string>('')

  // Derive available categories
  const categories = useMemo(() => {
    const set = new Set<string>()
    PROJECTS.forEach(p => set.add(p.category))
    return ['All', ...Array.from(set)]
  }, [])

  // Filter projects based on category and search query
  const filteredProjects = useMemo(() => {
    return PROJECTS.filter(p => {
      const matchesCategory =
        selectedCategory === 'All' || p.category === selectedCategory
      const query = searchQuery.trim().toLowerCase()
      const matchesSearch =
        !query ||
        p.title.toLowerCase().includes(query) ||
        p.desc.toLowerCase().includes(query) ||
        p.tech.some(t => t.toLowerCase().includes(query)) ||
        (p.highlight && p.highlight.toLowerCase().includes(query))
      return matchesCategory && matchesSearch
    })
  }, [selectedCategory, searchQuery])

  useReveal([filteredProjects])

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>
      {/* Page Header */}
      <div className="reveal" style={{ marginBottom: '3.5rem' }}>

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
          Featured Projects & <span className="gradient-text-2">Research</span>
        </h1>

        <p
          style={{
            color: 'var(--text2)',
            fontSize: '1.05rem',
            lineHeight: 1.7,
            maxWidth: 680,
          }}
        >
          A comprehensive showcase of intelligent machine learning systems, cryptographic security tools,
          and production-grade full stack applications engineered from first principles.
        </p>
      </div>

      {/* Controls Bar: Categories & Search */}
      <div
        className="reveal"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '1.25rem',
          marginBottom: '3rem',
          paddingBottom: '1.5rem',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            flexWrap: 'wrap',
          }}
        >
          {/* Category Filter Pills */}
          <div
            style={{
              display: 'flex',
              gap: '0.6rem',
              flexWrap: 'wrap',
              alignItems: 'center',
            }}
          >
            {categories.map(cat => {
              const active = selectedCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    fontFamily: 'var(--font-jetbrains-mono)',
                    fontSize: '0.8rem',
                    padding: '0.45rem 0.95rem',
                    borderRadius: 8,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    border: active ? '1px solid var(--accent)' : '1px solid var(--border)',
                    background: active ? 'rgba(201,162,39,0.15)' : 'var(--surface)',
                    color: active ? 'var(--accent)' : 'var(--text2)',
                    fontWeight: active ? 600 : 400,
                  }}
                  onMouseEnter={e => {
                    if (!active) {
                      e.currentTarget.style.borderColor = 'var(--border2)'
                      e.currentTarget.style.color = 'var(--text)'
                    }
                  }}
                  onMouseLeave={e => {
                    if (!active) {
                      e.currentTarget.style.borderColor = 'var(--border)'
                      e.currentTarget.style.color = 'var(--text2)'
                    }
                  }}
                >
                  {cat}
                </button>
              )
            })}
          </div>

          {/* Instant Search Bar */}
          <div
            style={{
              position: 'relative',
              minWidth: 260,
              flex: '1 1 260px',
              maxWidth: 360,
            }}
          >
            <Search
              size={15}
              style={{
                position: 'absolute',
                left: '0.9rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text3)',
                pointerEvents: 'none',
              }}
            />
            <input
              type="text"
              aria-label="Filter projects by technology or keyword"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Filter by tech or keyword..."
              style={{
                width: '100%',
                padding: '0.5rem 2.2rem 0.5rem 2.4rem',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 8,
                color: 'var(--text)',
                fontFamily: 'var(--font-dm-sans)',
                fontSize: '0.85rem',
                outline: 'none',
                transition: 'border-color 0.2s ease',
              }}
              onFocus={e => (e.target.style.borderColor = 'var(--accent)')}
              onBlur={e => (e.target.style.borderColor = 'var(--border)')}
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                style={{
                  position: 'absolute',
                  right: '0.6rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  color: 'var(--text3)',
                  cursor: 'pointer',
                  padding: '0.2rem',
                  display: 'flex',
                  alignItems: 'center',
                }}
                aria-label="Clear search"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </div>

        {/* Results Counter */}
        <div
          style={{
            fontFamily: 'var(--font-jetbrains-mono)',
            fontSize: '0.78rem',
            color: 'var(--text3)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem',
          }}
        >
          <span>Showing {filteredProjects.length} of {PROJECTS.length} projects</span>
          {selectedCategory !== 'All' && <span>· Category: {selectedCategory}</span>}
          {searchQuery && <span>· Query: &quot;{searchQuery}&quot;</span>}
        </div>
      </div>

      {/* Projects Grid */}
      {filteredProjects.length === 0 ? (
        <div
          className="reveal"
          style={{
            padding: '4rem 2rem',
            textAlign: 'center',
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: 16,
          }}
        >
          <Code2 size={36} style={{ color: 'var(--text3)', marginBottom: '1rem' }} />
          <h3
            style={{
              fontFamily: 'var(--font-syne)',
              fontSize: '1.25rem',
              color: 'var(--text)',
              marginBottom: '0.5rem',
            }}
          >
            No projects matched your criteria
          </h3>
          <p style={{ color: 'var(--text2)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
            Try resetting your search query or selecting a different category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All')
              setSearchQuery('')
            }}
            style={{
              fontFamily: 'var(--font-jetbrains-mono)',
              fontSize: '0.82rem',
              padding: '0.5rem 1.25rem',
              borderRadius: 8,
              background: 'var(--accent)',
              color: 'var(--bg)',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '1.75rem',
          }}
        >
          {filteredProjects.map((project: Project) => (
            <div
              key={project.id}
              className="reveal"
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 16,
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                transition: 'all 0.3s cubic-bezier(0.23, 1, 0.32, 1)',
                position: 'relative',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--accent)'
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = '0 16px 36px rgba(0,0,0,0.35)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div>
                {/* Header: Category, Highlight, Emoji */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    marginBottom: '1.25rem',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '1.25rem' }}>{project.emoji}</span>
                    <span
                      style={{
                        fontFamily: 'var(--font-jetbrains-mono)',
                        fontSize: '0.76rem',
                        color: 'var(--accent2)',
                        letterSpacing: '0.04em',
                      }}
                    >
                      {project.category}
                    </span>
                  </div>

                  {project.highlight && (
                    <span
                      style={{
                        fontFamily: 'var(--font-jetbrains-mono)',
                        fontSize: '0.72rem',
                        padding: '0.2rem 0.65rem',
                        borderRadius: 100,
                        background: 'rgba(201,162,39,0.12)',
                        border: '1px solid rgba(201,162,39,0.25)',
                        color: 'var(--accent)',
                        fontWeight: 500,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {project.highlight}
                    </span>
                  )}
                </div>

                {/* Title */}
                <h2
                  style={{
                    fontFamily: 'var(--font-syne)',
                    fontWeight: 700,
                    fontSize: '1.35rem',
                    color: 'var(--text)',
                    marginBottom: '0.75rem',
                    letterSpacing: '-0.015em',
                  }}
                >
                  {project.title}
                </h2>

                {/* Description */}
                <p
                  style={{
                    color: 'var(--text2)',
                    fontSize: '0.9rem',
                    lineHeight: 1.68,
                    marginBottom: '1.5rem',
                  }}
                >
                  {project.desc}
                </p>

                {/* Tech Tags */}
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '0.45rem',
                    marginBottom: '2rem',
                  }}
                >
                  {project.tech.map(t => (
                    <span
                      key={t}
                      style={{
                        fontFamily: 'var(--font-jetbrains-mono)',
                        fontSize: '0.75rem',
                        padding: '0.22rem 0.6rem',
                        borderRadius: 6,
                        background: 'var(--bg2)',
                        color: 'var(--text3)',
                        border: '1px solid var(--border)',
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Links */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.25rem',
                  paddingTop: '1.25rem',
                  borderTop: '1px solid var(--border)',
                  fontFamily: 'var(--font-jetbrains-mono)',
                  fontSize: '0.82rem',
                  flexWrap: 'wrap',
                }}
              >
                {sanitizeExternalUrl(project.demo) && (
                  <a
                    href={sanitizeExternalUrl(project.demo)}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      color: 'var(--accent)',
                      textDecoration: 'none',
                      fontWeight: 500,
                    }}
                    onMouseEnter={e => (e.currentTarget.style.textDecoration = 'underline')}
                    onMouseLeave={e => (e.currentTarget.style.textDecoration = 'none')}
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={13} />
                  </a>
                )}

                {sanitizeExternalUrl(project.paper) && (
                  <a
                    href={sanitizeExternalUrl(project.paper)}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      color: 'var(--accent2)',
                      textDecoration: 'none',
                      fontWeight: 500,
                    }}
                    onMouseEnter={e => (e.currentTarget.style.textDecoration = 'underline')}
                    onMouseLeave={e => (e.currentTarget.style.textDecoration = 'none')}
                  >
                    <span>Research Paper</span>
                    <FileText size={13} />
                  </a>
                )}

                {sanitizeExternalUrl(project.github) && (
                  <a
                    href={sanitizeExternalUrl(project.github)}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      color: 'var(--text3)',
                      textDecoration: 'none',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--text3)')}
                  >
                    <span>Source Code</span>
                    <Github size={13} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Collaboration Callout at Bottom */}
      <div
        className="reveal"
        style={{
          marginTop: '5rem',
          padding: '2.5rem',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 20,
          textAlign: 'center',
        }}
      >
        <Sparkles size={24} style={{ color: 'var(--accent)', marginBottom: '0.75rem' }} />
        <h3
          style={{
            fontFamily: 'var(--font-syne)',
            fontSize: '1.5rem',
            fontWeight: 700,
            color: 'var(--text)',
            marginBottom: '0.75rem',
          }}
        >
          Have a project in mind or want to collaborate?
        </h3>
        <p
          style={{
            color: 'var(--text2)',
            fontSize: '0.95rem',
            maxWidth: 540,
            margin: '0 auto 1.5rem',
          }}
        >
          I am always open to discussing new engineering challenges, machine learning research,
          and high-impact development opportunities.
        </p>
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
  )
}
