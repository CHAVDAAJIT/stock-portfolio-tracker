import { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import { getPortfolioAPI, addStockAPI, removeStockAPI } from '../api/portfolio'
import Navbar from '../components/Navbar'
import SearchBar from '../components/SearchBar'
import PortfolioTable from '../components/PortfolioTable'
import Charts from '../components/Charts'

const Dashboard = () => {
  const { user } = useAuth()
  const [holdings, setHoldings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const totalInvested = holdings.reduce((sum, h) => sum + parseFloat(h.investedValue || 0), 0)
  const totalCurrent = holdings.reduce((sum, h) => sum + parseFloat(h.currentValue || 0), 0)
  const totalPL = totalCurrent - totalInvested
  const isProfit = totalPL >= 0

  const fetchPortfolio = async () => {
    try {
      const { data } = await getPortfolioAPI(user.token)
      setHoldings(data)
    } catch {
      setError('Portfolio load nahi hua')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchPortfolio() }, [])

  const handleAdd = async (stockData) => {
    try {
      await addStockAPI(stockData, user.token)
      fetchPortfolio()
    } catch (err) {
      alert(err.response?.data?.message || 'Stock add nahi hua')
    }
  }

  const handleRemove = async (id) => {
    try {
      await removeStockAPI(id, user.token)
      setHoldings(holdings.filter(h => h._id !== id))
    } catch {
      alert('Remove nahi hua')
    }
  }

  return (
    <div style={{ minHeight: '100vh', background: '#0f0f13' }}>
      <Navbar />
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '2rem 1rem' }}>

        {/* Summary Cards */}
        <div style={styles.cards}>
          <div style={styles.card}>
            <div style={styles.cardLabel}>Total Invested</div>
            <div style={styles.cardValue}>${totalInvested.toFixed(2)}</div>
          </div>
          <div style={styles.card}>
            <div style={styles.cardLabel}>Current Value</div>
            <div style={styles.cardValue}>${totalCurrent.toFixed(2)}</div>
          </div>
          <div style={{ ...styles.card, borderColor: isProfit ? '#10b981' : '#ef4444' }}>
            <div style={styles.cardLabel}>Total P&L</div>
            <div style={{ ...styles.cardValue, color: isProfit ? '#10b981' : '#ef4444' }}>
              {isProfit ? '+' : ''}${totalPL.toFixed(2)}
            </div>
          </div>
          <div style={styles.card}>
            <div style={styles.cardLabel}>Holdings</div>
            <div style={styles.cardValue}>{holdings.length}</div>
          </div>
        </div>

        {error && <div style={styles.error}>{error}</div>}

        <SearchBar onAdd={handleAdd} />
        <Charts holdings={holdings} />
        {loading
          ? <div style={styles.loading}>📊 Loading portfolio...</div>
          : <PortfolioTable holdings={holdings} onRemove={handleRemove} />
        }
      </div>
    </div>
  )
}

const styles = {
  cards: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
    marginBottom: '1.5rem'
  },
  card: {
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '12px',
    padding: '1.25rem 1.5rem'
  },
  cardLabel: { color: '#888', fontSize: '0.85rem', marginBottom: '0.5rem' },
  cardValue: { color: '#fff', fontSize: '1.6rem', fontWeight: '700' },
  error: {
    background: '#ff444420',
    border: '1px solid #ff4444',
    color: '#ff4444',
    padding: '0.75rem',
    borderRadius: '8px',
    marginBottom: '1rem'
  },
  loading: { color: '#888', textAlign: 'center', padding: '3rem' }
}

export default Dashboard