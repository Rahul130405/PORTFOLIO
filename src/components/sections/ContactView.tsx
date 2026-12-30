'use client'

import { useState, useRef, useEffect } from 'react'
import { PERSONAL } from '@/data/portfolio'
import { sendEmail } from '@/app/actions'
import { useReveal } from '@/hooks/usePortfolio'
import { Mail, Github, Linkedin, Code } from 'lucide-react'

const FIELD_STYLE: React.CSSProperties = {
  background: 'var(--bg2)',
  border: '1px solid var(--border)',
  borderRadius: 10,
  padding: '0.85rem 1rem',
  color: 'var(--text)',
  fontFamily: 'var(--font-dm-sans)',
  fontSize: '0.92rem',
  outline: 'none',
  transition: 'border-color 0.2s',
}

export default function ContactView() {
  useReveal()
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState<string>('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})
  const formRef = useRef<HTMLFormElement>(null)
  const submittingRef = useRef(false)
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    return () => {
      if (resetTimerRef.current) clearTimeout(resetTimerRef.current)
    }
  }, [])

  function scheduleIdleReset() {
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current)
    resetTimerRef.current = setTimeout(() => {
      setStatus('idle')
      setFeedback('')
    }, 6000)
  }

  function clearFieldError(field: 'name' | 'email' | 'message') {
    if (fieldErrors[field]) {
      setFieldErrors(prev => {
        const next = { ...prev }
        delete next[field]
        if (Object.keys(next).length === 0) {
          setFeedback('')
        }
        return next
      })
    }
    if (status === 'error') {
      setStatus('idle')
    }
  }

  async function handleAction(formData: FormData) {
    if (submittingRef.current) return
    submittingRef.current = true
    setStatus('sending')
    setFeedback('')
    setFieldErrors({})

    try {
      const result = await sendEmail(formData)
      if (result.success) {
        setStatus('success')
        setFeedback(result.message)
        formRef.current?.reset()
        scheduleIdleReset()
      } else if (result.code === 'VALIDATION_ERROR') {
        setStatus('idle')
        setFeedback(result.error)
        setFieldErrors(result.fieldErrors ?? {})
      } else {
        setStatus('error')
        setFeedback(result.error)
        setFieldErrors(result.fieldErrors ?? {})
        scheduleIdleReset()
      }
    } catch {
      setStatus('error')
      setFeedback('Unable to send your message right now. Please try again shortly or email directly.')
      scheduleIdleReset()
    } finally {
      submittingRef.current = false
    }
  }

  const socialLinks = [
    { href: `mailto:${PERSONAL.email}`, icon: <Mail size={16} />, label: 'Email', value: PERSONAL.email },
    { href: PERSONAL.github, icon: <Github size={16} />, label: 'GitHub', value: 'Rahul130405' },
    { href: PERSONAL.linkedin, icon: <Linkedin size={16} />, label: 'LinkedIn', value: 'rahulrajjaiswal' },
    { href: PERSONAL.leetcode, icon: <Code size={16} />, label: 'LeetCode', value: '217+ Solved' },
  ]

  return (
    <section id="contact-page" style={{ maxWidth: 760, margin: '0 auto' }}>
      {/* Header */}
      <div className="reveal" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1
          style={{
            fontFamily: 'var(--font-syne)',
            fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
            fontWeight: 800,
            letterSpacing: '-0.03em',
            lineHeight: 1.15,
            marginBottom: '1.25rem',
            color: 'var(--text)',
          }}
        >
          Let&apos;s Work <span className="gradient-text-2">Together.</span>
        </h1>
        <p
          style={{
            color: 'var(--text2)',
            fontSize: '1.05rem',
            lineHeight: 1.7,
            maxWidth: 580,
            margin: '0 auto',
          }}
        >
          Have a project in mind, an engineering role or internship to discuss, or looking to collaborate? Drop a message below or connect directly across platforms.
        </p>
      </div>

      {/* Form Card */}
      <div
        className="reveal glass"
        style={{
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 20,
          padding: '2.5rem',
          marginBottom: '3rem',
          boxShadow: '0 20px 40px -15px rgba(0,0,0,0.5)',
        }}
      >
        <form ref={formRef} action={handleAction} style={{ display: 'grid', gap: '1.25rem' }}>
          {/* Honeypot field — visually hidden from human visitors, catches basic bots */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '-10000px',
              width: 1,
              height: 1,
              overflow: 'hidden',
            }}
          >
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              name="website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label
                htmlFor="contact-name"
                style={{ fontSize: '0.8rem', color: 'var(--text3)', fontFamily: 'var(--font-jetbrains-mono)' }}
              >
                name
              </label>
              <input
                id="contact-name"
                required
                name="name"
                type="text"
                minLength={2}
                maxLength={100}
                autoComplete="name"
                placeholder="Your name"
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                style={{
                  ...FIELD_STYLE,
                  borderColor: fieldErrors.name ? '#ff6b6b' : 'var(--border)',
                }}
                onChange={() => clearFieldError('name')}
                onFocus={e => (e.target.style.borderColor = 'var(--accent)')}
                onBlur={e => (e.target.style.borderColor = fieldErrors.name ? '#ff6b6b' : 'var(--border)')}
              />
              {fieldErrors.name && (
                <span id="contact-name-error" role="alert" style={{ fontSize: '0.78rem', color: '#ff8f8f' }}>
                  {fieldErrors.name}
                </span>
              )}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              <label
                htmlFor="contact-email"
                style={{ fontSize: '0.8rem', color: 'var(--text3)', fontFamily: 'var(--font-jetbrains-mono)' }}
              >
                email
              </label>
              <input
                id="contact-email"
                required
                name="email"
                type="email"
                minLength={5}
                maxLength={254}
                autoComplete="email"
                placeholder="your@email.com"
                aria-invalid={Boolean(fieldErrors.email)}
                aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                style={{
                  ...FIELD_STYLE,
                  borderColor: fieldErrors.email ? '#ff6b6b' : 'var(--border)',
                }}
                onChange={() => clearFieldError('email')}
                onFocus={e => (e.target.style.borderColor = 'var(--accent)')}
                onBlur={e => (e.target.style.borderColor = fieldErrors.email ? '#ff6b6b' : 'var(--border)')}
              />
              {fieldErrors.email && (
                <span id="contact-email-error" role="alert" style={{ fontSize: '0.78rem', color: '#ff8f8f' }}>
                  {fieldErrors.email}
                </span>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
            <label
              htmlFor="contact-message"
              style={{ fontSize: '0.8rem', color: 'var(--text3)', fontFamily: 'var(--font-jetbrains-mono)' }}
            >
              message
            </label>
            <textarea
              id="contact-message"
              required
              name="message"
              rows={5}
              minLength={10}
              maxLength={5000}
              placeholder="Tell me about your project, opportunity, or collaboration idea..."
              aria-invalid={Boolean(fieldErrors.message)}
              aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
              style={{
                ...FIELD_STYLE,
                borderColor: fieldErrors.message ? '#ff6b6b' : 'var(--border)',
                resize: 'none',
              }}
              onChange={() => clearFieldError('message')}
              onFocus={e => (e.target.style.borderColor = 'var(--accent)')}
              onBlur={e => (e.target.style.borderColor = fieldErrors.message ? '#ff6b6b' : 'var(--border)')}
            />
            {fieldErrors.message && (
              <span id="contact-message-error" role="alert" style={{ fontSize: '0.78rem', color: '#ff8f8f' }}>
                {fieldErrors.message}
              </span>
            )}
          </div>

          {feedback && (
            <div
              role={status === 'success' ? 'status' : 'alert'}
              aria-live="polite"
              style={{
                fontSize: '0.85rem',
                padding: '0.75rem 1rem',
                borderRadius: 10,
                border: status === 'success' ? '1px solid rgba(0,212,170,0.35)' : '1px solid rgba(255,107,107,0.35)',
                background: status === 'success' ? 'rgba(0,212,170,0.08)' : 'rgba(255,107,107,0.08)',
                color: status === 'success' ? '#00d4aa' : '#ff8f8f',
              }}
            >
              {feedback}
            </div>
          )}

          <button
            type="submit"
            disabled={status === 'sending'}
            style={{
              background:
                status === 'success'
                  ? 'linear-gradient(135deg,#00d4aa,#00b89c)'
                  : status === 'error'
                  ? 'linear-gradient(135deg,#ff6b6b,#ee5253)'
                  : 'linear-gradient(135deg,var(--accent),#8b84ff)',
              color: '#fff',
              padding: '0.9rem 2rem',
              borderRadius: 10,
              border: 'none',
              cursor: status === 'sending' ? 'not-allowed' : 'pointer',
              fontWeight: 500,
              fontSize: '0.95rem',
              fontFamily: 'var(--font-dm-sans)',
              transition: 'all 0.3s',
              boxShadow: '0 0 30px var(--glow)',
              opacity: status === 'sending' ? 0.7 : 1,
            }}
          >
            {status === 'sending'
              ? 'Sending...'
              : status === 'success'
              ? 'Message Sent! ✓'
              : status === 'error'
              ? 'Error Sending! ✗'
              : 'Send Message →'}
          </button>
        </form>
      </div>

      {/* Direct Social / Platform Links */}
      <div className="reveal" style={{ textAlign: 'center' }}>
        <p
          style={{
            fontFamily: 'var(--font-jetbrains-mono)',
            fontSize: '0.78rem',
            color: 'var(--text3)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: '1.25rem',
          }}
        >
          Or connect directly via
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem' }}>
          {socialLinks.map(s => (
            <a
              key={s.label}
              href={s.href}
              target={s.label === 'Email' ? undefined : '_blank'}
              rel={s.label === 'Email' ? undefined : 'noopener noreferrer'}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.6rem',
                padding: '0.85rem 1.25rem',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 12,
                color: 'var(--text2)',
                textDecoration: 'none',
                fontSize: '0.88rem',
                fontFamily: 'var(--font-dm-sans)',
                transition: 'all 0.25s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--accent)'
                e.currentTarget.style.color = 'var(--text)'
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.background = 'var(--surface2)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.color = 'var(--text2)'
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.background = 'var(--surface)'
              }}
            >
              <span style={{ color: 'var(--accent)' }}>{s.icon}</span>
              <span>{s.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
