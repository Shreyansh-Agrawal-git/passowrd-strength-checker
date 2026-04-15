import { useState, useEffect, useCallback } from 'react'
import { analyzePassword } from './api'
import ScoreRing from './components/ScoreRing'
import EntropyBar from './components/EntropyBar'
import BreakdownRow from './components/BreakdownRow'
import ContextSelector, { CONTEXT_CONFIG } from './components/ContextSelector'

export default function App() {
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [context, setContext] = useState('general')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const analyze = useCallback(async (pwd, ctx) => {
    if (!pwd) { setResult(null); return }
    setLoading(true)
    setError(null)
    try {
      const data = await analyzePassword(pwd, ctx)
      setResult(data)
    } catch (e) {
      setError('Could not reach the backend. Make sure FastAPI is running on port 8000.')
      setResult(null)
    }
    setLoading(false)
  }, [])

  useEffect(() => {
    const t = setTimeout(() => analyze(password, context), 320)
    return () => clearTimeout(t)
  }, [password, context, analyze])

  const labelColor = result?.color || '#555'

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@400;600;700;800&display=swap');
        .ctx-btn:hover { transform: translateY(-1px); }
        .fade-in { animation: fadeIn 0.35s ease forwards; }
        @keyframes fadeIn { from { opacity:0; transform:translateY(6px); } to { opacity:1; transform:translateY(0); } }
        .spin { animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>

      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 16px 80px' }}>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{
            display: 'inline-block',
            background: 'linear-gradient(135deg, #1a1a2e, #16213e)',
            border: '1px solid #2a2a4e', borderRadius: 14,
            padding: '6px 18px', fontSize: 11, letterSpacing: 3,
            color: '#5a5af0', textTransform: 'uppercase', marginBottom: 16,
            fontFamily: "'Space Mono', monospace",
          }}>
            Security Tool
          </div>
          <h1 style={{
            fontSize: 'clamp(28px, 5vw, 48px)', fontWeight: 800, lineHeight: 1.1,
            background: 'linear-gradient(135deg, #fff 40%, #8888ff)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
            marginBottom: 10,
          }}>
            Password Strength Analyzer
          </h1>
          <p style={{ color: '#666', fontSize: 14, maxWidth: 420, margin: '0 auto' }}>
            Professional-grade analysis for company and resume-level security standards
          </p>
        </div>

        {/* Main Card */}
        <div style={{
          width: '100%', maxWidth: 740,
          background: 'linear-gradient(160deg, #12121e 0%, #0f0f1a 100%)',
          border: '1px solid #1e1e35', borderRadius: 20, padding: '32px 28px',
          boxShadow: '0 24px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.03)',
        }}>

          <ContextSelector context={context} setContext={setContext} />

          {/* Password Input */}
          <div style={{ marginBottom: 28 }}>
            <div style={{
              fontSize: 11, color: '#555', letterSpacing: 2,
              textTransform: 'uppercase', marginBottom: 8,
              fontFamily: "'Space Mono', monospace",
            }}>
              Password
            </div>
            <div style={{
              display: 'flex', alignItems: 'center',
              background: '#0a0a12', border: `1px solid ${password ? labelColor + '55' : '#1e1e35'}`,
              borderRadius: 12, overflow: 'hidden', transition: 'border-color 0.2s',
            }}>
              <input
                type={show ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter password to analyze…"
                style={{
                  flex: 1, background: 'transparent', border: 'none',
                  color: '#e0e0e0', padding: '14px 16px', fontSize: 16,
                  fontFamily: "'Space Mono', monospace",
                  letterSpacing: show ? 0 : 2,
                }}
              />
              {loading && (
                <div className="spin" style={{ padding: '0 10px', color: '#5a5af0', fontSize: 18 }}>⟳</div>
              )}
              <button
                onClick={() => setShow(!show)}
                style={{
                  padding: '0 16px', color: '#555', fontSize: 18,
                  lineHeight: '50px', height: 50, transition: 'color 0.2s',
                }}
              >
                {show ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {/* Error Banner */}
          {error && (
            <div style={{
              background: 'rgba(244,67,54,0.1)', border: '1px solid rgba(244,67,54,0.3)',
              borderRadius: 10, padding: '12px 16px', marginBottom: 20,
              fontSize: 13, color: '#ff7043',
            }}>
              ⚠ {error}
            </div>
          )}

          {/* Results */}
          {result && (
            <div className="fade-in">

              {/* Score Row */}
              <div style={{
                display: 'flex', gap: 24, alignItems: 'center',
                background: 'rgba(255,255,255,0.02)', border: '1px solid #1e1e35',
                borderRadius: 16, padding: '20px 24px', marginBottom: 20,
              }}>
                <ScoreRing score={result.score} />
                <div style={{ flex: 1 }}>
                  <div style={{
                    fontSize: 28, fontWeight: 800, color: labelColor, lineHeight: 1,
                    marginBottom: 4, textShadow: `0 0 20px ${labelColor}55`,
                  }}>
                    {result.label}
                  </div>
                  <div style={{ fontSize: 13, color: '#666', marginBottom: 12 }}>
                    {CONTEXT_CONFIG[context].icon} {CONTEXT_CONFIG[context].label} standard
                  </div>
                  <EntropyBar entropy={result.entropy} />
                </div>
              </div>

              {/* Issues + Strengths */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 20 }}>
                <div style={{
                  background: 'rgba(244,67,54,0.04)', border: '1px solid rgba(244,67,54,0.12)',
                  borderRadius: 12, padding: '16px 14px',
                }}>
                  <div style={{
                    fontSize: 11, color: '#f44336', letterSpacing: 2,
                    textTransform: 'uppercase', marginBottom: 12,
                    fontFamily: "'Space Mono', monospace",
                  }}>
                    ⚠ Issues ({result.issues.length})
                  </div>
                  {result.issues.length === 0
                    ? <div style={{ color: '#555', fontSize: 12, fontStyle: 'italic' }}>No issues found 🎉</div>
                    : result.issues.map((issue, i) => (
                      <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'flex-start' }}>
                        <span style={{ color: '#f44336', fontSize: 12, flexShrink: 0, marginTop: 1 }}>●</span>
                        <span style={{ fontSize: 12, color: '#cc9999', lineHeight: 1.5 }}>{issue}</span>
                      </div>
                    ))
                  }
                </div>

                <div style={{
                  background: 'rgba(0,230,118,0.04)', border: '1px solid rgba(0,230,118,0.12)',
                  borderRadius: 12, padding: '16px 14px',
                }}>
                  <div style={{
                    fontSize: 11, color: '#00e676', letterSpacing: 2,
                    textTransform: 'uppercase', marginBottom: 12,
                    fontFamily: "'Space Mono', monospace",
                  }}>
                    ✓ Strengths ({result.bonuses.length})
                  </div>
                  {result.bonuses.length === 0
                    ? <div style={{ color: '#555', fontSize: 12, fontStyle: 'italic' }}>No strengths yet</div>
                    : result.bonuses.map((b, i) => (
                      <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8, alignItems: 'flex-start' }}>
                        <span style={{ color: '#00e676', fontSize: 12, flexShrink: 0, marginTop: 1 }}>●</span>
                        <span style={{ fontSize: 12, color: '#99cc99', lineHeight: 1.5 }}>{b}</span>
                      </div>
                    ))
                  }
                </div>
              </div>

              {/* Suggestions */}
              {result.suggestions.length > 0 && (
                <div style={{
                  background: 'rgba(249,215,28,0.04)', border: '1px solid rgba(249,215,28,0.15)',
                  borderRadius: 12, padding: '16px 14px', marginBottom: 20,
                }}>
                  <div style={{
                    fontSize: 11, color: '#f9d71c', letterSpacing: 2,
                    textTransform: 'uppercase', marginBottom: 12,
                    fontFamily: "'Space Mono', monospace",
                  }}>
                    💡 Improvement Suggestions
                  </div>
                  {result.suggestions.map((s, i) => (
                    <div key={i} style={{
                      display: 'flex', gap: 10, padding: '8px 10px', borderRadius: 8,
                      background: 'rgba(249,215,28,0.05)', marginBottom: 6,
                      border: '1px solid rgba(249,215,28,0.08)',
                    }}>
                      <span style={{ color: '#f9d71c', fontWeight: 700, fontSize: 12, flexShrink: 0 }}>
                        {i + 1}.
                      </span>
                      <span style={{ fontSize: 12, color: '#cccc99', lineHeight: 1.6 }}>{s}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Breakdown */}
              <div>
                <div style={{
                  fontSize: 11, color: '#555', letterSpacing: 2,
                  textTransform: 'uppercase', marginBottom: 12,
                  fontFamily: "'Space Mono', monospace",
                }}>
                  Detailed Breakdown
                </div>
                {result.breakdown.map((item, i) => <BreakdownRow key={i} item={item} />)}
              </div>

            </div>
          )}

          {/* Empty state */}
          {!result && !loading && !error && (
            <div style={{ textAlign: 'center', padding: '32px 0', color: '#333' }}>
              <div style={{ fontSize: 40, marginBottom: 10 }}>🔐</div>
              <div style={{ fontSize: 13 }}>Enter a password above to begin analysis</div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div style={{
          marginTop: 28, textAlign: 'center', color: '#333',
          fontSize: 11, fontFamily: "'Space Mono', monospace", letterSpacing: 1,
        }}>
          Analysis runs locally via FastAPI · Passwords are never stored or transmitted externally
        </div>
      </div>
    </>
  )
}
