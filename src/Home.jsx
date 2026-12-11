import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Home({ username, setUsername }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  async function authenticate(action) {
    if (!email.trim() || !password) {
      setMessage('Please enter your email and password.')
      return
    }

    try {
      const response = await fetch(`/api/auth/${action}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        setMessage(data.msg || 'Authentication failed.')
        return
      }

      localStorage.setItem('simonUsername', data.email)
      setUsername(data.email)
      navigate('/play')
    } catch {
      setMessage('Unable to connect to server.')
    }
  }

  async function logout() {
    try {
      const response = await fetch('/api/auth/logout', {
        method: 'DELETE',
      })

      if (!response.ok) {
        setMessage('Logout failed.')
        return
      }

      localStorage.removeItem('simonUsername')
      setUsername('')
      setMessage('Logged out successfully.')
    } catch {
      setMessage('Unable to connect to server.')
    }
  }

  return (
    <main className="home">
      <h1>Welcome to Simon</h1>
      <p>Test your memory with the classic Simon game!</p>

      {username ? (
        <div>
          <p>Logged in as {username}</p>
          <button onClick={() => navigate('/play')}>
            Play
          </button>
          <button onClick={logout}>Logout</button>
        </div>
      ) : (
        <form onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="form-buttons">
            <button type="button"
              onClick={() => authenticate('login')}>
              Login
            </button>

            <button type="button"
              onClick={() => authenticate('create')}>
              Create
            </button>
          </div>
        </form>
      )}

      <p>{message}</p>
    </main>
  )
}

export default Home
