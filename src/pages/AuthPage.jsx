import { useState } from 'react'
import BackgroundEffects from '../components/layout/BackgroundEffects.jsx'
import AuthBadge from '../components/ui/AuthBadge.jsx'
import SignInForm from '../components/auth/SignInForm.jsx'
import SignUpForm from '../components/auth/SignUpForm.jsx'

export default function AuthPage() {
  const [isSignUp, setIsSignUp] = useState(true)

  return (
    <main className="auth-page">
      <BackgroundEffects />
      <AuthBadge />

      <span className="absolute right-5 top-[58px] z-20 text-xs font-bold text-auth-slate">
        {isSignUp ? 'SIGN UP' : 'SIGN IN'}
      </span>

      <div className="relative z-10">
        {isSignUp ? (
          <SignUpForm onSwitchForm={() => setIsSignUp(false)} />
        ) : (
          <SignInForm onSwitchForm={() => setIsSignUp(true)} />
        )}
      </div>
    </main>
  )
}
