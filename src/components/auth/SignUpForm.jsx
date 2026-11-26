import Input from '../ui/Input.jsx'
import Button from '../ui/Button.jsx'
import AuthDivider from './AuthDivider.jsx'
import SocialLogin from './SocialLogin.jsx'

export default function SignUpForm({ onSwitchForm }) {
  return (
    <section className="auth-card">
      <header className="auth-header">
        <h1 className="auth-title">Create Account</h1>
        <p className="auth-subtitle">Join our community today</p>
      </header>

      <form className="auth-form">
        <Input id="signup-name" label="Full Name" type="text" placeholder="Your full name" />
        <Input id="signup-email" label="Email Address" type="email" placeholder="you@example.com" />
        <Input id="signup-password" label="Password" type="password" placeholder="••••••••" />
        <Button>Create Account</Button>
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
