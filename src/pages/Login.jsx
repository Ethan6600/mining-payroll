import { useState } from 'react'

const USERS = [
  { username: 'admin',   password: 'admin123',   role: 'admin',   name: 'Admin User' },
  { username: 'encoder', password: 'encode123',  role: 'encoder', name: 'Slip Encoder' },
]

export default function Login({ onLogin }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error,    setError]    = useState('')

  function handleLogin() {
    const found = USERS.find(u => u.username === username && u.password === password)
    if (found) {
      onLogin(found)
    } else {
      setError('Invalid username or password.')
    }
  }

  return (
    <div className="min-h-screen bg-base flex items-center justify-center">
      <div className="w-full max-w-sm">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-4xl mb-3">⛏</div>
          <h1 className="text-2xl font-bold text-text tracking-tight">MINECORE</h1>
          <p className="text-muted text-sm mt-1 tracking-widest uppercase">Payroll Management System</p>
        </div>

        {/* Card */}
        <div className="bg-surface border border-border rounded-lg p-8">
          <h2 className="text-base font-semibold text-text mb-6">Sign In</h2>

          <div className="space-y-4">
            <div>
              <label className="block text-xs text-muted uppercase tracking-wider mb-1.5">Username</label>
              <input
                type="text"
                value={username}
                onChange={e => { setUsername(e.target.value); setError('') }}
                onKeyDown={e => e.key === 'Enter' && handleLogin()}
                placeholder="Enter username"
                className="w-full bg-base border border-border rounded px-3 py-2.5 text-sm text-text placeholder-muted/50 focus:outline-none focus:border-gold transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs text-muted uppercase tracking-wider mb-1.5">Password</label>
              <input
                type="password"
                value={password}
                onChange={e => { setPassword(e.target.value); setError('') }}
                onKeyDown={e => e.key === 'Enter' && handleLogin()}
                placeholder="Enter password"
                className="w-full bg-base border border-border rounded px-3 py-2.5 text-sm text-text placeholder-muted/50 focus:outline-none focus:border-gold transition-colors"
              />
            </div>

            {error && (
              <p className="text-red-400 text-xs">{error}</p>
            )}

            <button
              onClick={handleLogin}
              className="w-full bg-gold hover:bg-goldlt text-base font-semibold py-2.5 rounded text-sm transition-colors mt-2"
              style={{ color: '#0F1923' }}
            >
              Sign In
            </button>
          </div>

          <div className="mt-6 pt-5 border-t border-border">
            <p className="text-xs text-muted mb-2">Demo credentials:</p>
            <div className="space-y-1 font-mono text-xs text-muted/70">
              <div>admin / admin123 — Full access</div>
              <div>encoder / encode123 — Encoder only</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}