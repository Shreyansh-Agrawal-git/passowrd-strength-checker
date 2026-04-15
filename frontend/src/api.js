const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:8000'

/**
 * Analyze a password against the backend.
 * @param {string} password
 * @param {'general'|'company'|'resume'} context
 * @returns {Promise<Object>}
 */
export async function analyzePassword(password, context = 'general') {
  const res = await fetch(`${API_BASE}/check`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password, context }),
  })
  if (!res.ok) throw new Error(`API error: ${res.status}`)
  return res.json()
}
