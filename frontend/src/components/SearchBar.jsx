import { useState } from 'react'
import { searchStocksAPI } from '../api/stocks'
import { useAuth } from '../hooks/useAuth'

const SearchBar = ({ onAdd }) => {
  const { user } = useAuth()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [loading, setLoading] = useState(false)
  const [selected, setSelected] = useState(null)
  const [form, setForm] = useState({ quantity: '', buyPrice: '' })

  const handleSearch = async () => {
    if (!query.trim()) return
    setLoading(true)
    try {
      const { data } = await searchStocksAPI(query, user.token)
      setResults(data)
    } catch {
      setResults([])
    } finally {
      setLoading(false)
    }
  }

  const handleSelect = (stock) => {
    setSelected(stock)
    setResults([])
    setQuery(stock.symbol)
  }

  const handleAdd = () => {
    if (!selected || !form.quantity || !form.buyPrice) return
    onAdd({
      symbol: selected.symbol,
      companyName: selected.name,
      quantity: Number(form.quantity),
      buyPrice: Number(form.buyPrice)
    })
    setSelected(null)
    setQuery('')
    setForm({ quantity: '', buyPrice: '' })
  }

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Add Stock</h3>

      <div style={styles.searchRow}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          placeholder="Search by name or symbol (e.g. AAPL, Tesla)"
          style={styles.input}
        />
        <button onClick={handleSearch} style={styles.searchBtn} disabled={loading}>
          {loading ? '...' : '🔍 Search'}
        </button>
      </div>

      {results.length > 0 && (
        <div style={styles.results}>
          {results.map((r) => (
            <div key={r.symbol} onClick={() => handleSelect(r)} style={styles.resultItem}>
              <span style={styles.symbol}>{r.symbol}</span>
              <span style={styles.name}>{r.name}</span>
            </div>
          ))}
        </div>
      )}

      {selected && (
        <div style={styles.addForm}>
          <p style={styles.selectedText}>✅ Selected: <strong>{selected.symbol}</strong> — {selected.name}</p>
          <div style={styles.formRow}>
            <input
              type="number"
              placeholder="Quantity (how many shares)"
              value={form.quantity}
              onChange={(e) => setForm({ ...form, quantity: e.target.value })}
              style={styles.input}
            />
            <input
              type="number"
              placeholder="Buy Price ($)"
              value={form.buyPrice}
              onChange={(e) => setForm({ ...form, buyPrice: e.target.value })}
              style={styles.input}
            />
            <button onClick={handleAdd} style={styles.addBtn}>Add to Portfolio</button>
          </div>
        </div>
      )}
    </div>
  )
}

const styles = {
  container: {
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '12px',
    padding: '1.5rem',
    marginBottom: '1.5rem'
  },
  title: { color: '#fff', marginBottom: '1rem', fontSize: '1.1rem' },
  searchRow: { display: 'flex', gap: '0.75rem' },
  input: {
    flex: 1,
    background: '#0f0f1a',
    border: '1px solid #2a2a4a',
    borderRadius: '8px',
    padding: '0.75rem 1rem',
    color: '#fff',
    fontSize: '0.95rem',
    outline: 'none'
  },
  searchBtn: {
    background: '#4f46e5',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    padding: '0.75rem 1.25rem',
    cursor: 'pointer',
    fontWeight: '600',
    whiteSpace: 'nowrap'
  },
  results: {
    background: '#0f0f1a',
    border: '1px solid #2a2a4a',
    borderRadius: '8px',
    marginTop: '0.5rem',
    overflow: 'hidden'
  },
  resultItem: {
    padding: '0.75rem 1rem',
    display: 'flex',
    gap: '1rem',
    cursor: 'pointer',
    borderBottom: '1px solid #2a2a4a',
    transition: 'background 0.2s'
  },
  symbol: { color: '#4f46e5', fontWeight: '700', minWidth: '80px' },
  name: { color: '#aaa', fontSize: '0.9rem' },
  addForm: { marginTop: '1rem' },
  selectedText: { color: '#aaa', fontSize: '0.9rem', marginBottom: '0.75rem' },
  formRow: { display: 'flex', gap: '0.75rem', flexWrap: 'wrap' },
  addBtn: {
    background: '#10b981',
    color: '#fff',
    border: 'none',
    borderRadius: '8px',
    padding: '0.75rem 1.5rem',
    cursor: 'pointer',
    fontWeight: '600'
  }
}

export default SearchBar