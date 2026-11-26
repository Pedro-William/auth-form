export default function SocialButton({ label, children }) {
  return (
    <button className="auth-social-button" type="button" aria-label={label}>
      {children}
    </button>
  )
}
