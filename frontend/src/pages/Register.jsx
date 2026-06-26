import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { registerAPI } from '../api/auth'
import { useAuth } from '../hooks/useAuth'

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    try {
      const { data } = await registerAPI(form)
      login(data)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.glow} />
      <div style={styles.card}>
        <div style={styles.logoIcon}>📈</div>
        <h1 style={styles.title}>Create your account</h1>
        <p style={styles.subtitle}>Start tracking your portfolio for free</p>

        {error && <div style={styles.error}>{error}</div>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Full Name</label>
            <input
              type="text" name="name" value={form.name}
              onChange={handleChange} placeholder="Ajit Chavda"
              style={styles.input} required
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email address</label>
            <input
              type="email" name="email" value={form.email}
              onChange={handleChange} placeholder="you@example.com"
              style={styles.input} required
            />
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password" name="password" value={form.password}
              onChange={handleChange} placeholder="Min. 6 characters"
              style={styles.input} required
            />
          </div>
          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p style={styles.linkText}>
          Already have an account?{' '}
          <Link to="/login" style={styles.link}>Sign in</Link>
        </p>
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100vh', display: 'flex', alignItems: 'center',
    justifyContent: 'center', background: '#0a0a0f', padding: '1rem',
    position: 'relative', overflow: 'hidden'
  },
  glow: {
    position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
    width: '600px', height: '400px',
    background: 'radial-gradient(ellipse, rgba(99,102,241,0.12) 0%, transparent 70%)',
    pointerEvents: 'none'
  },
  card: {
    background: 'rgba(255,255,255,0.03)', borderRadius: '20px',
    padding: '2.5rem', width: '100%', maxWidth: '420px',
    border: '1px solid #1e1e2e', backdropFilter: 'blur(20px)',
    position: 'relative', zIndex: 1
  },
  logoIcon: { fontSize: '2.5rem', textAlign: 'center', marginBottom: '1.25rem' },
  title: { textAlign: 'center', fontSize: '1.6rem', fontWeight: '700', color: '#fff', marginBottom: '0.35rem', letterSpacing: '-0.5px' },
  subtitle: { textAlign: 'center', color: '#6b6b80', marginBottom: '2rem', fontSize: '0.875rem' },
  error: {
    background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)',
    color: '#f87171', padding: '0.75rem', borderRadius: '8px',
    marginBottom: '1.25rem', fontSize: '0.875rem', textAlign: 'center'
  },
  form: { display: 'flex', flexDirection: 'column', gap: '1.25rem' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '0.5rem' },
  label: { color: '#8b8b9a', fontSize: '0.82rem', fontWeight: '500', letterSpacing: '0.02em' },
  input: {
    background: 'rgba(255,255,255,0.04)', border: '1px solid #2a2a3e',
    borderRadius: '10px', padding: '0.875rem 1rem',
    color: '#fff', fontSize: '0.95rem', outline: 'none'
  },
  button: {
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    color: '#fff', border: 'none', borderRadius: '10px',
    padding: '0.9rem', fontSize: '0.95rem', fontWeight: '600',
    cursor: 'pointer', marginTop: '0.25rem',
    boxShadow: '0 4px 20px rgba(99,102,241,0.3)'
  },
  linkText: { textAlign: 'center', color: '#6b6b80', marginTop: '1.5rem', fontSize: '0.875rem' },
  link: { color: '#818cf8', textDecoration: 'none', fontWeight: '500' }
}

export default Register