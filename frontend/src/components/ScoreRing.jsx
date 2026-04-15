export default function ScoreRing({ score }) {
  const radius = 54
  const circumference = 2 * Math.PI * radius
  const filled = (score / 10) * circumference
  const gap = circumference - filled

  const color =
    score >= 8.5 ? '#00e676'
    : score >= 7  ? '#69f0ae'
    : score >= 5  ? '#f9d71c'
    : score >= 3  ? '#ff9800'
    :               '#f44336'

  return (
    <div style={{ position: 'relative', width: 140, height: 140, flexShrink: 0 }}>
      <svg width="140" height="140" viewBox="0 0 140 140" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="70" cy="70" r={radius} fill="none" stroke="#1e1e2e" strokeWidth="10" />
        <circle
          cx="70" cy="70" r={radius} fill="none"
          stroke={color} strokeWidth="10"
          strokeDasharray={`${filled} ${gap}`}
          strokeLinecap="round"
          style={{ transition: 'stroke-dasharray 0.6s cubic-bezier(0.4,0,0.2,1), stroke 0.4s' }}
        />
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
      }}>
        <span style={{
          fontSize: 36, fontWeight: 800, color,
          fontFamily: "'Space Mono', monospace", lineHeight: 1,
        }}>
          {score.toFixed(1)}
        </span>
        <span style={{ fontSize: 11, color: '#888', letterSpacing: 2, textTransform: 'uppercase' }}>
          /10
        </span>
      </div>
    </div>
  )
}
