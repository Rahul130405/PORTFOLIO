export default function Footer() {
  return (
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
      Designed &amp; Built by{' '}
      <span style={{ color: 'var(--accent)' }}>Rahul Raj Jaiswal</span>
      {' '}· {new Date().getFullYear()}
    </footer>
  )
}
