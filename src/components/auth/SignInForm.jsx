import { useState } from 'react'
import Input from '../ui/Input.jsx'
import Button from '../ui/Button.jsx'
import AuthDivider from './AuthDivider.jsx'
import SocialLogin from './SocialLogin.jsx'

export default function SignInForm({ onSwitchForm }) {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => ({ ...previous, [name]: '' }))
  }

  function validateForm() {
    const nextErrors = {}

    if (!formData.email.trim()) nextErrors.email = 'Email is required.'
    else if (!formData.email.includes('@') || !formData.email.includes('.')) {
      nextErrors.email = 'Enter a valid email.'
    }

    if (!formData.password) nextErrors.password = 'Password is required.'
    else if (formData.password.length < 6) nextErrors.password = 'Use at least 6 characters.'

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (!validateForm()) return

    setIsLoading(true)
    try {
      await new Promise((resolve) => window.setTimeout(resolve, 900))
      window.alert('Login demonstrativo realizado. Nenhum dado foi enviado.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="auth-card">
      <header className="auth-header">
        <h1 className="auth-title">Welcome Back</h1>
        <p className="auth-subtitle">Sign in to continue your journey</p>
      </header>

      <form className="auth-form" noValidate onSubmit={handleSubmit}>
        <Input
          id="signin-email"
          name="email"
          label="Email Address"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          value={formData.email}
          onChange={handleChange}
          error={errors.email}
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
          error={errors.password}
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

        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Signing in...' : 'Sign In'}
        </Button>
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
