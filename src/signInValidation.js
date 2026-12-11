export function validateSignIn({ email = '', password = '', userType = '' }) {
  const errors = {};
  if (!email.trim()) errors.email = 'Enter your email address.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Enter a valid email address.';
  if (!password) errors.password = 'Enter your password.';
  if (!['Student', 'Faculty', 'Admin'].includes(userType)) errors.userType = 'Select your user type.';
  return errors;
}
