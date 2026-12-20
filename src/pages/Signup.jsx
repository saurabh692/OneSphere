import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import Field from '../components/Field'

export default function Signup() {
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    const values = Object.fromEntries(new FormData(event.target))

    if (values.password !== values.confirmPassword) {
      setMessage('Passwords do not match.')
      return
    }
    // TODO: send username, email and password to your signup API
    setMessage('Signup is not connected to a server yet.')
  }

  return (
    <AuthLayout title="Create your account">
      <form onSubmit={handleSubmit}>
        <Field label="Username" name="username" autoComplete="username" />
        <Field label="Email" name="email" type="email" autoComplete="email" />
        <Field
          label="Password (at least 8 characters)"
          name="password"
          type="password"
          minLength={8}
          autoComplete="new-password"
        />
        <Field
          label="Confirm password"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
        />
        <p className="message" role="status">{message}</p>
        <button type="submit">Sign up</button>
      </form>
      <p className="switch">
        Already registered? <Link to="/login">Log in</Link>
      </p>
    </AuthLayout>
  )
}
