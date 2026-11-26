export default function Button({ children, type = 'button', disabled = false }) {
  return (
    <button className="auth-button" type={type} disabled={disabled}>
      {children}
    </button>
  )
}
