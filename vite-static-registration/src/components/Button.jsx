export default function Button({ children, variant = 'primary', onClick, type = 'button', disabled }) {
  const cls = ['btn'];
  if (variant === 'secondary') cls.push('secondary');
  if (variant === 'danger') cls.push('danger');
  if (variant === 'success') cls.push('success');
  return (
    <button className={cls.join(' ')} onClick={onClick} type={type} disabled={disabled}>
      {children}
    </button>
  );
}
