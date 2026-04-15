export default function BreakdownRow({ item }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '10px 14px', borderRadius: 8,
      background: item.ok ? 'rgba(0,230,118,0.05)' : 'rgba(244,67,54,0.06)',
      border: `1px solid ${item.ok ? 'rgba(0,230,118,0.15)' : 'rgba(244,67,54,0.15)'}`,
      marginBottom: 6,
    }}>
      <span style={{ fontSize: 16 }}>{item.ok ? '✅' : '❌'}</span>
      <div style={{ flex: 1 }}>
        <span style={{ fontSize: 12, fontWeight: 600, color: '#ccc', letterSpacing: 0.5 }}>
          {item.category}
        </span>
      </div>
      <span style={{
        fontSize: 12, color: item.ok ? '#69f0ae' : '#ff7043',
        fontFamily: "'Space Mono', monospace", whiteSpace: 'nowrap',
      }}>
        {item.detail}
      </span>
    </div>
  )
}
