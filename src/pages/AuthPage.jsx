import BackgroundEffects from '../components/layout/BackgroundEffects.jsx'
import AuthBadge from '../components/ui/AuthBadge.jsx'
import SignUpForm from '../components/auth/SignUpForm.jsx'

export default function AuthPage() {
  return (
    <main className="auth-page">
      <BackgroundEffects />
      <AuthBadge />

      <span className="absolute right-5 top-[58px] z-20 text-xs font-bold text-auth-slate">
        SIGN UP
      </span>

      <div className="relative z-10">
        <SignUpForm />
      </div>
    </main>
  )
}
