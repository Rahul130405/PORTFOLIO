'use client'

import React from 'react'

const Background: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
      style={{ background: 'var(--bg)' }}
    >
      {/* Base Radial Background */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at 50% 30%, var(--bg2) 0%, var(--bg) 85%)',
        }}
      />

      {/* Soft Ambient Radial Gold Glow */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(600px circle at 15% 15%, rgba(201, 162, 39, 0.05) 0%, transparent 70%)',
        }}
      />

      {/* Soft Ambient Radial Teal Glow */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(650px circle at 85% 75%, rgba(79, 179, 172, 0.04) 0%, transparent 70%)',
        }}
      />

      {/* Crisp Grid Texture Pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(var(--text3) 1px, transparent 1px),
                            linear-gradient(90deg, var(--text3) 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 90% 90% at 50% 20%, black 40%, transparent 95%)',
          WebkitMaskImage: 'radial-gradient(ellipse 90% 90% at 50% 20%, black 40%, transparent 95%)',
        }}
      />
    </div>
  )
}

export default Background
