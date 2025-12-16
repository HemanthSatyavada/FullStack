export function validateName(name, max = 30) {
  if (!name || !name.trim()) return 'Required';
  if (name.length > max) return `Must be ≤ ${max} characters`;
  return '';
}

export function validateLastName(name, max = 20) {
  return validateName(name, max);
}

export function validateEmail(email) {
  if (!email) return 'Required';
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email) ? '' : 'Invalid email format';
}

export function validatePhone(phone) {
  if (!phone) return 'Required';
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) return 'Phone must be 10–15 digits';
  return '';
}

export function validatePassword(pw) {
  if (!pw) return 'Required';
  if (pw.length < 8) return 'Must be at least 8 characters';
  return '';
}

export function validateAddress(addr) {
  if (!addr?.label) return 'Address label required';
  if (!addr?.line1) return 'Address line 1 required';
  if (!addr?.city) return 'City required';
  if (!addr?.country) return 'Country required';
  return '';
}
