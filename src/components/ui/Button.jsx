export default function Button({ children, type = 'button' }) {
  return (
    <button className="auth-button" type={type}>
      {children}
    </button>
  )
}
