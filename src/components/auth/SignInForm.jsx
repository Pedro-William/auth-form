import Input from '../ui/Input.jsx'
import Button from '../ui/Button.jsx'
import AuthDivider from './AuthDivider.jsx'
import SocialLogin from './SocialLogin.jsx'

export default function SignInForm({ onSwitchForm }) {
  return (
    <section className="auth-card">
      <header className="auth-header">
        <h1 className="auth-title">Welcome Back</h1>
        <p className="auth-subtitle">Sign in to continue your journey</p>
      </header>

      <form className="auth-form">
        <Input id="signin-email" label="Email Address" type="email" placeholder="you@example.com" />
        <Input id="signin-password" label="Password" type="password" placeholder="••••••••" />

        <div className="auth-remember">
          <label>
            <input type="checkbox" />
            Remember me
          </label>
          <button className="auth-link" type="button">
            Forgot password?
          </button>
        </div>

        <Button>Sign In</Button>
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
