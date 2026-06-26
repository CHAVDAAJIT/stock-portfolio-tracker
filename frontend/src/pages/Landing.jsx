import { useNavigate } from 'react-router-dom'

const Landing = () => {
  const navigate = useNavigate()

  return (
    <div style={styles.container}>
      {/* Navbar */}
      <nav style={styles.nav}>
        <div style={styles.logo}>📈 StockTracker</div>
        <div style={styles.navLinks}>
          <button onClick={() => navigate('/login')} style={styles.loginBtn}>Sign In</button>
          <button onClick={() => navigate('/register')} style={styles.registerBtn}>Get Started Free</button>
        </div>
      </nav>

      {/* Hero */}
      <div style={styles.heroWrapper}>
        <div style={styles.glowLeft} />
        <div style={styles.glowRight} />
        <div style={styles.hero}>
          <div style={styles.badge}>🚀 Real-time Stock Tracking</div>
          <h1 style={styles.heroTitle}>
            Track Your Portfolio<br />
            <span style={styles.highlight}>With Confidence</span>
          </h1>
          <p style={styles.heroSubtitle}>
            Live stock prices, real P&L tracking, and beautiful analytics — all in one place.
            Supports Indian (NSE/BSE) and US markets.
          </p>
          <div style={styles.heroBtns}>
            <button onClick={() => navigate('/register')} style={styles.ctaBtn}>
              Start for Free →
            </button>
            <button onClick={() => navigate('/login')} style={styles.secondaryBtn}>
              Sign In
            </button>
          </div>

          <div style={styles.stats}>
            {[
              { num: 'Live', label: 'Stock Prices' },
              { num: 'Real', label: 'P&L Tracking' },
              { num: 'Free', label: 'Forever' },
            ].map((s, i) => (
              <div key={i} style={styles.statItem}>
                {i > 0 && <div style={styles.statDivider} />}
                <div style={styles.stat}>
                  <div style={styles.statNum}>{s.num}</div>
                  <div style={styles.statLabel}>{s.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <div style={styles.features}>
        <p style={styles.featuresEyebrow}>WHY STOCKTRACKER</p>
        <h2 style={styles.featuresTitle}>Everything you need to manage your portfolio</h2>
        <div style={styles.featureGrid}>
          {[
            { icon: '📊', title: 'Live Prices', desc: 'Fetches real-time stock prices every 15 minutes via Alpha Vantage API.' },
            { icon: '💰', title: 'P&L Calculator', desc: 'Automatically calculates profit and loss based on your buy price and current market value.' },
            { icon: '🔍', title: 'Stock Search', desc: 'Search and add stocks from NSE, BSE, NYSE, and NASDAQ exchanges.' },
            { icon: '🔐', title: 'Secure Auth', desc: 'JWT-based authentication keeps your portfolio data safe and private.' },
          ].map((f) => (
            <div key={f.title} style={styles.featureCard}>
              <div style={styles.featureIcon}>{f.icon}</div>
              <h3 style={styles.featureTitle}>{f.title}</h3>
              <p style={styles.featureDesc}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={styles.ctaSection}>
        <h2 style={styles.ctaTitle}>Ready to get started?</h2>
        <p style={styles.ctaDesc}>Create a free account and start tracking your portfolio today.</p>
        <button onClick={() => navigate('/register')} style={styles.ctaBtn}>
          Create Free Account 🎉
        </button>
      </div>

      <footer style={styles.footer}>
        <p style={styles.footerText}>© 2026 StockTracker by Ajit Chavda</p>
      </footer>
    </div>
  )
}

const styles = {
  container: { minHeight: '100vh', background: '#0a0a0f', color: '#fff' },
  nav: {
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '1rem 3rem', borderBottom: '1px solid #1e1e2e',
    background: 'rgba(10,10,15,0.8)', backdropFilter: 'blur(12px)',
    position: 'sticky', top: 0, zIndex: 100
  },
  logo: { fontSize: '1.3rem', fontWeight: '700', color: '#6366f1', letterSpacing: '-0.5px' },
  navLinks: { display: 'flex', gap: '0.75rem', alignItems: 'center' },
  loginBtn: {
    background: 'transparent', border: '1px solid #2a2a3e',
    color: '#a0a0b0', padding: '0.5rem 1.25rem',
    borderRadius: '8px', cursor: 'pointer', fontSize: '0.9rem'
  },
  registerBtn: {
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    border: 'none', color: '#fff', padding: '0.5rem 1.25rem',
    borderRadius: '8px', cursor: 'pointer', fontSize: '0.9rem', fontWeight: '600'
  },
  heroWrapper: { position: 'relative', overflow: 'hidden' },
  glowLeft: {
    position: 'absolute', top: '-100px', left: '-100px',
    width: '500px', height: '500px',
    background: 'radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)',
    pointerEvents: 'none'
  },
  glowRight: {
    position: 'absolute', top: '-50px', right: '-100px',
    width: '400px', height: '400px',
    background: 'radial-gradient(circle, rgba(139,92,246,0.1) 0%, transparent 70%)',
    pointerEvents: 'none'
  },
  hero: {
    textAlign: 'center', padding: '6rem 2rem 5rem',
    maxWidth: '780px', margin: '0 auto', position: 'relative', zIndex: 1
  },
  badge: {
    display: 'inline-block',
    background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.3)',
    color: '#818cf8', padding: '0.35rem 1rem',
    borderRadius: '999px', fontSize: '0.8rem', marginBottom: '1.75rem', letterSpacing: '0.02em'
  },
  heroTitle: {
    fontSize: 'clamp(2.75rem, 6vw, 4.5rem)', fontWeight: '800',
    lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '-1.5px', color: '#fff'
  },
  highlight: {
    background: 'linear-gradient(135deg, #6366f1, #a78bfa)',
    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'
  },
  heroSubtitle: {
    fontSize: '1.05rem', color: '#6b6b80', lineHeight: 1.75,
    marginBottom: '2.5rem', maxWidth: '560px', margin: '0 auto 2.5rem'
  },
  heroBtns: { display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3.5rem' },
  ctaBtn: {
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    color: '#fff', border: 'none', padding: '0.875rem 2rem',
    borderRadius: '10px', fontSize: '0.95rem', fontWeight: '700', cursor: 'pointer',
    boxShadow: '0 4px 24px rgba(99,102,241,0.35)'
  },
  secondaryBtn: {
    background: 'transparent', color: '#a0a0b0',
    border: '1px solid #2a2a3e', padding: '0.875rem 2rem',
    borderRadius: '10px', fontSize: '0.95rem', cursor: 'pointer'
  },
  stats: { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0' },
  statItem: { display: 'flex', alignItems: 'center' },
  stat: {
    textAlign: 'center', padding: '1.25rem 2.5rem',
    background: 'rgba(255,255,255,0.03)', border: '1px solid #1e1e2e', borderRadius: '12px'
  },
  statNum: { fontSize: '1.5rem', fontWeight: '800', color: '#6366f1' },
  statLabel: { color: '#6b6b80', fontSize: '0.78rem', marginTop: '3px', letterSpacing: '0.03em' },
  statDivider: { width: '1rem' },
  features: { padding: '5rem 2rem', maxWidth: '1100px', margin: '0 auto' },
  featuresEyebrow: { textAlign: 'center', color: '#6366f1', fontSize: '0.75rem', letterSpacing: '0.1em', marginBottom: '0.75rem' },
  featuresTitle: { textAlign: 'center', fontSize: '2rem', fontWeight: '700', marginBottom: '3rem', color: '#fff', letterSpacing: '-0.5px' },
  featureGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '1rem' },
  featureCard: {
    background: 'rgba(255,255,255,0.02)', border: '1px solid #1e1e2e',
    borderRadius: '14px', padding: '1.75rem'
  },
  featureIcon: { fontSize: '1.75rem', marginBottom: '1rem' },
  featureTitle: { color: '#fff', fontSize: '1rem', marginBottom: '0.5rem', fontWeight: '600' },
  featureDesc: { color: '#6b6b80', fontSize: '0.875rem', lineHeight: 1.65 },
  ctaSection: {
    textAlign: 'center', padding: '5rem 2rem',
    background: 'rgba(99,102,241,0.04)', borderTop: '1px solid #1e1e2e', borderBottom: '1px solid #1e1e2e'
  },
  ctaTitle: { fontSize: '2rem', fontWeight: '700', marginBottom: '0.75rem', letterSpacing: '-0.5px' },
  ctaDesc: { color: '#6b6b80', marginBottom: '2rem', fontSize: '1rem' },
  footer: { textAlign: 'center', padding: '2rem', borderTop: '1px solid #1e1e2e' },
  footerText: { color: '#3a3a4a', fontSize: '0.82rem' }
}

export default Landing