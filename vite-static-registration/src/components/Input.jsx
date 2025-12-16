export default function Input({ label, type = 'text', value, onChange, placeholder, error, rightIcon, ...props }) {
  return (
    <div>
      {label && <label className="label">{label}</label>}
      <div className="inline" style={{ justifyContent: 'space-between' }}>
        <input
          className="input"
          type={type}
          value={value}
          onChange={e => onChange?.(e.target.value)}
          placeholder={placeholder}
          {...props}
        />
        {rightIcon}
      </div>
      {error && <div className="error">{error}</div>}
    </div>
  );
}
