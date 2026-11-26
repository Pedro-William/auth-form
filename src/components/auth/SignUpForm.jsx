import { useState } from 'react'
import Input from '../ui/Input.jsx'
import Button from '../ui/Button.jsx'
import AuthDivider from './AuthDivider.jsx'
import SocialLogin from './SocialLogin.jsx'

export default function SignUpForm({ onSwitchForm }) {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' })

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((previous) => ({ ...previous, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    window.alert('Cadastro demonstrativo realizado. Nenhum dado foi enviado.')
  }

  return (
    <section className="auth-card">
      <header className="auth-header">
        <h1 className="auth-title">Create Account</h1>
        <p className="auth-subtitle">Join our community today</p>
      </header>

      <form className="auth-form" onSubmit={handleSubmit}>
        <Input
          id="signup-name"
          name="name"
          label="Full Name"
          type="text"
          placeholder="Your full name"
          autoComplete="name"
          value={formData.name}
          onChange={handleChange}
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
        />
        <Button type="submit">Create Account</Button>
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
