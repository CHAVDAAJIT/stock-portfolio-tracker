import { useAuth } from '../hooks/useAuth'
import { useNavigate } from 'react-router-dom'

const Navbar = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  return (
    <nav style={styles.nav}>
      <div style={styles.logo}>📈 StockTracker</div>
      <div style={styles.right}>
        <span style={styles.welcome}>Welcome, {user?.name}</span>
        <button onClick={() => { logout(); navigate('/login') }} style={styles.logoutBtn}>
          Sign Out
        </button>
      </div>
    </nav>
  )
}

const styles = {
  nav: {
    background: 'rgba(10,10,15,0.8)', borderBottom: '1px solid #1e1e2e',
    padding: '1rem 2rem', display: 'flex', alignItems: 'center',
    justifyContent: 'space-between', position: 'sticky', top: 0,
    zIndex: 100, backdropFilter: 'blur(12px)'
  },
  logo: { fontSize: '1.2rem', fontWeight: '700', color: '#6366f1', letterSpacing: '-0.5px' },
  right: { display: 'flex', alignItems: 'center', gap: '1rem' },
  welcome: { color: '#6b6b80', fontSize: '0.875rem' },
  logoutBtn: {
    background: 'transparent', border: '1px solid #2a2a3e',
    color: '#a0a0b0', padding: '0.4rem 1rem',
    borderRadius: '8px', cursor: 'pointer', fontSize: '0.875rem',
    transition: 'border-color 0.2s'
  }
}

export default Navbar