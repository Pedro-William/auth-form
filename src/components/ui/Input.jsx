export default function Input({ id, label, type = 'text', placeholder }) {
  return (
    <div className="auth-field">
      <label className="auth-label" htmlFor={id}>
        {label}
      </label>
      <input
        className="auth-input"
        id={id}
        type={type}
        placeholder={placeholder}
      />
    </div>
  )
}
