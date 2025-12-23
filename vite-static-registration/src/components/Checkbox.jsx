export default function Checkbox({ label, checked, onChange }) {
  return (
    <div className="form-check mb-2">
      <input
        className="form-check-input"
        type="checkbox"
        checked={checked}
        onChange={e => onChange?.(e.target.checked)}
      />
      <label className="form-check-label">{label}</label>
    </div>
  );
}
