import { useState } from 'react'
import { login, register } from '../controllers/authController'

function LoginView({ onLogin }) {
  const [mode, setMode] = useState('login') // 'login' | 'register'
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // Seed localUsers in localStorage from /data/users.json if none exist
  useEffect(() => {
    try {
      const raw = localStorage.getItem('localUsers')
      if (!raw) {
        fetch('/data/users.json')
          .then((r) => {
            if (!r.ok) return null
            return r.json()
          })
          .then((data) => {
            if (data && Array.isArray(data) && data.length > 0) {
              localStorage.setItem('localUsers', JSON.stringify(data))
            }
          })
          .catch(() => {})
      }
    } catch (e) {}
  }, [])


  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    // Basic validation
    if (!username || !password) {
      setError('Username and password are required')
      setLoading(false)
      return
    }
    if (mode === 'register') {
      if (!name) {
        setError('Full name is required for registration')
        setLoading(false)
        return
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters')
        setLoading(false)
        return
      }
    }
    try {
      if (mode === 'login') {
        const data = await login({ username, password })
        if (onLogin) onLogin(data.user || null)
      } else {
        const data = await register({ username, password, name })
        if (onLogin) onLogin(data.user || null)
      }
    } catch (err) {
      setError(err.message || (mode === 'login' ? 'Login failed' : 'Registration failed'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="login">
      <h2>{mode === 'login' ? 'Sign in' : 'Create account'}</h2>
      <form onSubmit={handleSubmit}>
        {mode === 'register' && (
          <input
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}
        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? (mode === 'login' ? 'Signing in...' : 'Creating...') : (mode === 'login' ? 'Sign in' : 'Register')}
        </button>
      </form>
      {error && <div className="error">{error}</div>}
      <div style={{ marginTop: 8 }}>
        {mode === 'login' ? (
          <>
            <span>Don't have an account? </span>
            <button onClick={() => setMode('register')}>Register</button>
          </>
        ) : (
          <>
            <span>Already have an account? </span>
            <button onClick={() => setMode('login')}>Sign in</button>
          </>
        )}
      </div>
    </section>
  )
}

export default LoginView
