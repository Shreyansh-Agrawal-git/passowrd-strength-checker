const CONTEXT_CONFIG = {
  general: { label: 'General Use',           icon: '⚙️',  desc: 'Everyday accounts & logins'      },
  company: { label: 'Company / Enterprise',  icon: '🏢',  desc: 'Corporate, compliance-grade'      },
  resume:  { label: 'Resume / Job Portals',  icon: '📄',  desc: 'LinkedIn, job boards, career sites'},
}

export { CONTEXT_CONFIG }

export default function ContextSelector({ context, setContext }) {
  return (
    <div style={{ marginBottom: 24 }}>
      <div style={{
        fontSize: 11, color: '#555', letterSpacing: 2,
        textTransform: 'uppercase', marginBottom: 10,
        fontFamily: "'Space Mono', monospace",
      }}>
        Evaluation Context
      </div>
      <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
        {Object.entries(CONTEXT_CONFIG).map(([key, val]) => (
          <button
            key={key}
            onClick={() => setContext(key)}
            style={{
              flex: 1, minWidth: 130, padding: '10px 14px', borderRadius: 10,
              background: context === key ? 'rgba(90,90,240,0.18)' : 'rgba(255,255,255,0.03)',
              border: context === key
                ? '1px solid rgba(90,90,240,0.5)'
                : '1px solid rgba(255,255,255,0.07)',
              color: context === key ? '#aaaaff' : '#666',
              textAlign: 'left',
              transition: 'all 0.2s',
              cursor: 'pointer',
            }}
          >
            <div style={{ fontSize: 18, marginBottom: 2 }}>{val.icon}</div>
            <div style={{ fontSize: 12, fontWeight: 700 }}>{val.label}</div>
            <div style={{ fontSize: 10, color: '#555', marginTop: 1 }}>{val.desc}</div>
          </button>
        ))}
      </div>
    </div>
  )
}
