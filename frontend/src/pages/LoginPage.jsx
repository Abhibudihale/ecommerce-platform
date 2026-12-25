import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router'
import { login } from '../auth.js'

function LoginPage({ user, setUser }) {
  const [error, setError] = useState('')
  const location = useLocation()

  // Runs after a successful login too, because setUser shows this page again
  if (user) {
    return <Navigate to={location.state?.from || '/'} replace />
  }

  async function handleSubmit(event) {
    event.preventDefault() // stop the browser from reloading the page
    const { email } = Object.fromEntries(new FormData(event.target))

    try {
      setUser(await login({ email }))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <form className="box auth" onSubmit={handleSubmit}>
      <h1>Login</h1>
      {error && <p className="error" role="alert">{error}</p>}
      <label className="field">
        Email
        <input required type="email" name="email" autoComplete="email" />
      </label>
      <label className="field">
        Password
        <input required type="password" name="password" autoComplete="current-password" />
      </label>
      <p className="muted">This is a demo. Passwords are not checked yet.</p>
      <button type="submit" className="main-button">Login</button>
      <p>
        New here? <Link to="/register" state={location.state}>Create an account</Link>
      </p>
    </form>
  )
}

export default LoginPage
