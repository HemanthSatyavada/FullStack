export default function Select({ label, options = [], value, onChange, error, placeholder = 'Select...' }) {
  return (
    <div>
      {label && <label className="label">{label}</label>}
      <select className="select" value={value} onChange={e => onChange?.(e.target.value)}>
        <option value="">{placeholder}</option>
        {options.map(opt => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
      {error && <div className="error">{error}</div>}
    </div>
  );
}
