export default function Input({
  id,
  label,
  type = 'text',
  name,
  placeholder,
  value,
  onChange,
  error,
  autoComplete,
}) {
  return (
    <div className="auth-field">
      <label className="auth-label" htmlFor={id}>
        {label}
      </label>

      <input
        className="auth-input"
        id={id}
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? id + '-error' : undefined}
      />

      {error && (
        <p className="auth-error" id={id + '-error'}>
          {error}
        </p>
      )}
    </div>
  )
}
