import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import Field from '../components/Field'

export default function Login() {
  const [message, setMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    // TODO: send these values to your login API:
    // const { username, password } = Object.fromEntries(new FormData(event.target))
    setMessage('Login is not connected to a server yet.')
  }

  return (
    <AuthLayout title="Log in">
      <form onSubmit={handleSubmit}>
        <Field label="Username" name="username" autoComplete="username" />
        <Field label="Password" name="password" type="password" autoComplete="current-password" />
        <p className="message" role="status">{message}</p>
        <button type="submit">Log in</button>
      </form>
      <p className="switch">
        New to OneSphere? <Link to="/signup">Register user</Link>
      </p>
    </AuthLayout>
  )
}
