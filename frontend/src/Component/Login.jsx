import { useState } from 'react'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    setMessage(`Login submitted for ${email}`)
  }

  return (
    <main className="login-shell">
      <section className="login-card">
        <div className="login-header">
          <p className="login-tag">Welcome back</p>
          <h1>Sign in to your account</h1>
          <p className="login-help">Use your email and password to access the dashboard.</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          <label className="login-label">
            Email address
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              required
            />
          </label>

          <label className="login-label">
            Password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              required
            />
          </label>

          <button type="submit" className="login-button">
            Sign in
          </button>
        </form>

        {message && <p className="login-message">{message}</p>}
      </section>
    </main>
  )
}

export default Login
