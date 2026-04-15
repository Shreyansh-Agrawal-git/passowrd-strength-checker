export default function EntropyBar({ entropy }) {
  const pct = Math.min(100, (entropy / 128) * 100)
  const color =
    entropy >= 80 ? '#00e676'
    : entropy >= 60 ? '#69f0ae'
    : entropy >= 40 ? '#f9d71c'
    : entropy >= 25 ? '#ff9800'
    :                 '#f44336'

  return (
    <div style={{ marginTop: 6 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
        <span style={{ fontSize: 11, color: '#777', letterSpacing: 1, textTransform: 'uppercase' }}>
          Entropy
        </span>
        <span style={{ fontSize: 11, color, fontFamily: "'Space Mono', monospace" }}>
          {entropy} bits
        </span>
      </div>
      <div style={{ height: 4, background: '#1e1e2e', borderRadius: 2, overflow: 'hidden' }}>
        <div style={{
          height: '100%', width: `${pct}%`, background: color,
          borderRadius: 2, transition: 'width 0.6s cubic-bezier(0.4,0,0.2,1)',
        }} />
      </div>
    </div>
  )
}
