export function passwordChecks(password = '') { return [
  { label: 'Ít nhất 8 ký tự', valid: password.length >= 8 },
  { label: 'Có một chữ hoa', valid: /[A-Z]/.test(password) },
  { label: 'Có một chữ số', valid: /\d/.test(password) },
]; }
export function isStrongPassword(password) { return passwordChecks(password).every((check) => check.valid); }
