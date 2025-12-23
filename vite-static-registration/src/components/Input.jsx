export default function Input({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  error,
  rightIcon,
  ...props
}) {
  return (
    <div className="mb-3">
      {label && <label className="form-label">{label}</label>}
      <div className="input-group">
        <input
          type={type}
          value={value}
          onChange={e => onChange?.(e.target.value)}
          placeholder={placeholder}
          className={`form-control ${error ? 'is-invalid' : ''}`}
          {...props}
        />
        {rightIcon && (
          <span className="input-group-text" style={{ cursor: 'pointer' }}>
            {rightIcon}
          </span>
        )}
      </div>
      {error && <div className="invalid-feedback d-block">{error}</div>}
    </div>
  );
}
