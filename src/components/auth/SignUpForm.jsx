import { useState } from 'react'
import Input from '../ui/Input.jsx'
import Button from '../ui/Button.jsx'
import AuthDivider from './AuthDivider.jsx'
import SocialLogin from './SocialLogin.jsx'

export default function SignUpForm({ onSwitchForm }) {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
    setErrors((previous) => ({ ...previous, [name]: '' }))
  }

  function validateForm() {
    const nextErrors = {}

    if (!formData.name.trim()) nextErrors.name = 'Full name is required.'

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
      window.alert('Cadastro demonstrativo realizado. Nenhum dado foi enviado.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section className="auth-card">
      <header className="auth-header">
        <h1 className="auth-title">Create Account</h1>
        <p className="auth-subtitle">Join our community today</p>
      </header>

      <form className="auth-form" noValidate onSubmit={handleSubmit}>
        <Input
          id="signup-name"
          name="name"
          label="Full Name"
          type="text"
          placeholder="Your full name"
          autoComplete="name"
          value={formData.name}
          onChange={handleChange}
          error={errors.name}
        />
        <Input
          id="signup-email"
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
          id="signup-password"
          name="password"
          label="Password"
          type="password"
          placeholder="••••••••"
          autoComplete="new-password"
          value={formData.password}
          onChange={handleChange}
          error={errors.password}
        />
        <Button type="submit" disabled={isLoading}>
          {isLoading ? 'Creating account...' : 'Create Account'}
        </Button>
      </form>

      <AuthDivider />
      <SocialLogin />

      <p className="auth-footer">
        Already have an account?{' '}
        <button className="auth-link" type="button" onClick={onSwitchForm}>
          Sign In
        </button>
      </p>
    </section>
  )
}
