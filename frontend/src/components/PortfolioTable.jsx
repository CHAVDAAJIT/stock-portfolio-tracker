const PortfolioTable = ({ holdings, onRemove }) => {
  if (holdings.length === 0) {
    return (
      <div style={styles.empty}>
        <p>📭No holdings yet — search and add stocks above.</p>
      </div>
    )
  }

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>My Portfolio</h3>
      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              {['Symbol', 'Company', 'Qty', 'Buy Price', 'Current', 'Change', 'P&L', 'Action'].map(h => (
                <th key={h} style={styles.th}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {holdings.map((h) => {
              const isProfit = parseFloat(h.profitLoss) >= 0
              return (
                <tr key={h._id} style={styles.tr}>
                  <td style={styles.td}>
                    <span style={styles.symbol}>{h.symbol}</span>
                  </td>
                  <td style={styles.td}>
                    <span style={styles.company}>{h.companyName}</span>
                  </td>
                  <td style={styles.td}>{h.quantity}</td>
                  <td style={styles.td}>${h.buyPrice}</td>
                  <td style={styles.td}>${h.currentPrice?.toFixed(2) || '—'}</td>
                  <td style={{ ...styles.td, color: isProfit ? '#10b981' : '#ef4444' }}>
                    {h.changePercent || '—'}
                  </td>
                  <td style={{ ...styles.td, color: isProfit ? '#10b981' : '#ef4444', fontWeight: '600' }}>
                    {isProfit ? '+' : ''}${h.profitLoss}
                    <span style={{ fontSize: '0.8rem', marginLeft: '4px' }}>
                      ({h.profitLossPercent}%)
                    </span>
                  </td>
                  <td style={styles.td}>
                    <button onClick={() => onRemove(h._id)} style={styles.removeBtn}>
                      🗑️
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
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
  tableWrapper: { overflowX: 'auto' },
  table: { width: '100%', borderCollapse: 'collapse' },
  th: {
    color: '#888',
    fontSize: '0.8rem',
    textTransform: 'uppercase',
    padding: '0.75rem 1rem',
    textAlign: 'left',
    borderBottom: '1px solid #2a2a4a'
  },
  tr: { borderBottom: '1px solid #1a1a2e' },
  td: { padding: '0.875rem 1rem', color: '#fff', fontSize: '0.9rem' },
  symbol: {
    background: '#4f46e520',
    color: '#4f46e5',
    padding: '2px 8px',
    borderRadius: '4px',
    fontWeight: '700',
    fontSize: '0.85rem'
  },
  company: { color: '#aaa', fontSize: '0.85rem' },
  removeBtn: {
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1rem'
  },
  empty: {
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '12px',
    padding: '3rem',
    textAlign: 'center',
    color: '#888'
  }
}

export default PortfolioTable