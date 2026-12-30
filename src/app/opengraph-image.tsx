import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Rahul Raj Jaiswal — Machine Learning Developer | Full Stack Developer | Software Engineer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 84px',
          background: 'radial-gradient(circle at 20% 20%, #16202C 0%, #0B0F14 70%)',
          color: '#F1EDE4',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            fontSize: '26px',
            letterSpacing: '0.12em',
            color: '#4FB3AC',
            fontWeight: 600,
          }}
        >
          <span>RRJ</span>
          <span style={{ color: '#5B6270' }}>·</span>
          <span style={{ color: '#838B98', fontWeight: 400, letterSpacing: '0.04em' }}>
            rrj-portfolio.vercel.app
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ fontSize: '68px', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.02em' }}>
            Rahul Raj <span style={{ color: '#C9A227' }}>Jaiswal</span>
          </div>
          <div style={{ fontSize: '30px', color: '#838B98', lineHeight: 1.4 }}>
            Machine Learning Developer · Full Stack Developer · Software Engineer
          </div>
          <div style={{ fontSize: '24px', color: '#4FB3AC', marginTop: '4px' }}>
            Software Engineer – Core Team at StartIQOS AI · IEEE Xplore Published
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '28px',
            fontSize: '20px',
            color: '#838B98',
            borderTop: '1px solid rgba(241,237,228,0.12)',
            paddingTop: '24px',
          }}
        >
          <span>PyTorch &amp; Computer Vision</span>
          <span style={{ color: '#C9A227' }}>•</span>
          <span>RAG · LangChain · FAISS</span>
          <span style={{ color: '#C9A227' }}>•</span>
          <span>Next.js · Node.js · System Design</span>
        </div>
      </div>
    ),
    { ...size }
  )
}
