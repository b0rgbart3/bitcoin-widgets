import { BitcoinPrice, BlockHeight, HalvingCountdown } from 'bitcoin-widgets'

const styles = {
  app: { fontFamily: 'monospace', maxWidth: 600, margin: '2rem auto', padding: '0 1rem' },
  card: { border: '1px solid #ccc', borderRadius: 8, padding: '1rem', marginBottom: '1rem' },
  label: { fontSize: 12, color: '#888', marginBottom: 4 },
}

export default function App() {
  return (
    <div style={styles.app}>
      <h1>bitcoin-widgets demo</h1>

      <div style={styles.card}>
        <div style={styles.label}>BitcoinPrice</div>
        <BitcoinPrice />
      </div>

      <div style={styles.card}>
        <div style={styles.label}>BlockHeight</div>
        <BlockHeight />
      </div>

      <div style={styles.card}>
        <div style={styles.label}>HalvingCountdown</div>
        <HalvingCountdown />
      </div>
    </div>
  )
}
