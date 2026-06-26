import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'

const COLORS = ['#4f46e5', '#7c3aed', '#10b981', '#f59e0b', '#ef4444', '#06b6d4', '#ec4899', '#84cc16']

const Charts = ({ holdings }) => {
  if (holdings.length === 0) return null

  const pieData = holdings.map((h) => ({
    name: h.symbol,
    value: parseFloat(h.currentValue)
  }))

  const totalValue = holdings.reduce((sum, h) => sum + parseFloat(h.currentValue || 0), 0)

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>Portfolio Breakdown</h3>
      <div style={styles.grid}>

        {/* Pie Chart */}
        <div style={styles.card}>
          <h4 style={styles.cardTitle}>Holdings Distribution</h4>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={110}
                paddingAngle={3}
                dataKey="value"
              >
                {pieData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                formatter={(value) => [`$${value.toFixed(2)}`, 'Value']}
                contentStyle={{ background: '#16213e', border: '1px solid #2a2a4a', borderRadius: '8px', color: '#fff' }}
              />
              <Legend
                formatter={(value) => <span style={{ color: '#aaa', fontSize: '0.85rem' }}>{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Holdings breakdown */}
        <div style={styles.card}>
          <h4 style={styles.cardTitle}>Stock Weightage</h4>
          <div style={styles.weightList}>
            {holdings.map((h, index) => {
              const percent = ((parseFloat(h.currentValue) / totalValue) * 100).toFixed(1)
              return (
                <div key={h._id} style={styles.weightItem}>
                  <div style={styles.weightLeft}>
                    <div style={{ ...styles.colorDot, background: COLORS[index % COLORS.length] }} />
                    <span style={styles.weightSymbol}>{h.symbol}</span>
                  </div>
                  <div style={styles.weightRight}>
                    <div style={styles.weightBar}>
                      <div style={{
                        ...styles.weightFill,
                        width: `${percent}%`,
                        background: COLORS[index % COLORS.length]
                      }} />
                    </div>
                    <span style={styles.weightPercent}>{percent}%</span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

      </div>
    </div>
  )
}

const styles = {
  container: { marginBottom: '1.5rem' },
  title: { color: '#fff', fontSize: '1.1rem', marginBottom: '1rem' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '1rem'
  },
  card: {
    background: '#16213e',
    border: '1px solid #2a2a4a',
    borderRadius: '12px',
    padding: '1.5rem'
  },
  cardTitle: { color: '#aaa', fontSize: '0.9rem', marginBottom: '1rem', fontWeight: '500' },
  weightList: { display: 'flex', flexDirection: 'column', gap: '1rem' },
  weightItem: { display: 'flex', alignItems: 'center', gap: '1rem' },
  weightLeft: { display: 'flex', alignItems: 'center', gap: '8px', minWidth: '110px' },
  colorDot: { width: '10px', height: '10px', borderRadius: '50%', flexShrink: 0 },
  weightSymbol: { color: '#fff', fontSize: '0.85rem', fontWeight: '600' },
  weightRight: { flex: 1, display: 'flex', alignItems: 'center', gap: '0.75rem' },
  weightBar: { flex: 1, background: '#0f0f1a', borderRadius: '999px', height: '8px', overflow: 'hidden' },
  weightFill: { height: '100%', borderRadius: '999px', transition: 'width 0.5s ease' },
  weightPercent: { color: '#aaa', fontSize: '0.85rem', minWidth: '40px', textAlign: 'right' }
}

export default Charts