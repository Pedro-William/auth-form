import { useState } from 'react'
import Input from '../ui/Input.jsx'
import Button from '../ui/Button.jsx'
import AuthDivider from './AuthDivider.jsx'
import SocialLogin from './SocialLogin.jsx'

export default function SignInForm({ onSwitchForm }) {
  const [formData, setFormData] = useState({ email: '', password: '' })

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    window.alert('Login demonstrativo realizado. Nenhum dado foi enviado.')
  }

  return (
    <section className="auth-card">
      <header className="auth-header">
        <h1 className="auth-title">Welcome Back</h1>
        <p className="auth-subtitle">Sign in to continue your journey</p>
      </header>

      <form className="auth-form" onSubmit={handleSubmit}>
        <Input
          id="signin-email"
          name="email"
          label="Email Address"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={formData.email}
          onChange={handleChange}
        />
        <Input
          id="signin-password"
          name="password"
          label="Password"
          type="password"
          placeholder="••••••••"
          autoComplete="current-password"
          value={formData.password}
          onChange={handleChange}
        />

        <div className="auth-remember">
          <label>
            <input type="checkbox" />
            Remember me
          </label>
          <button className="auth-link" type="button">
            Forgot password?
          </button>
        </div>

        <Button type="submit">Sign In</Button>
      </form>

      <AuthDivider />
      <SocialLogin />

      <p className="auth-footer">
        Don't have an account?{' '}
        <button className="auth-link" type="button" onClick={onSwitchForm}>
          Sign Up
        </button>
      </p>
    </section>
  )
}
