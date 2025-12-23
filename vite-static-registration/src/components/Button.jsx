export default function Button({
  children,
  variant = 'primary',
  onClick,
  type = 'button',
  disabled
}) {
  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`btn btn-${variant}`}
    >
      {children}
    </button>
  );
}
