import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router'
import { register } from '../auth.js'

function RegisterPage({ user, setUser }) {
  const [error, setError] = useState('')
  const location = useLocation()

  // Runs after a successful registration too, because setUser shows this page again
  if (user) {
    return <Navigate to={location.state?.from || '/'} replace />
  }

  async function handleSubmit(event) {
    event.preventDefault() // stop the browser from reloading the page
    const form = Object.fromEntries(new FormData(event.target))

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    try {
      setUser(await register({ name: form.name, email: form.email }))
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <form className="box auth" onSubmit={handleSubmit}>
      <h1>Create an account</h1>
      {error && <p className="error" role="alert">{error}</p>}
      <label className="field">
        Full name
        {/* The pattern does not accept spaces alone */}
        <input required name="name" pattern=".*\S.*" autoComplete="name" />
      </label>
      <label className="field">
        Email
        <input required type="email" name="email" autoComplete="email" />
      </label>
      <label className="field">
        Password (at least 8 characters)
        <input
          required
          type="password"
          name="password"
          minLength={8}
          autoComplete="new-password"
        />
      </label>
      <label className="field">
        Confirm password
        <input required type="password" name="confirmPassword" autoComplete="new-password" />
      </label>
      <p className="muted">This is a demo. Your password is not saved.</p>
      <button type="submit" className="main-button">Register</button>
      <p>
        Already have an account? <Link to="/login" state={location.state}>Login</Link>
      </p>
    </form>
  )
}

export default RegisterPage
