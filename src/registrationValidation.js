export function validateRegistration(input) {
  const values = {};
  const errors = {};
  for (const field of ['name', 'email', 'course', 'location']) {
    values[field] = typeof input?.[field] === 'string' ? input[field].trim() : '';
    if (!values[field]) errors[field] = `${field[0].toUpperCase() + field.slice(1)} is required.`;
    else if (values[field].length > 255) errors[field] = 'Please use 255 characters or fewer.';
  }
  if (values.email && !errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = 'Enter a valid email address.';
  return { values, errors };
}
