import React, { useState } from 'react';
import { validateSignIn } from './signInValidation';
import axios from 'axios';

export default function SignIn() {
  const [form, setForm] = useState({ email: '', password: '', userType: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const change = event => {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
    setErrors(current => ({ ...current, [name]: '' }));
    setStatus('');
  };
  const submit = async event => {
    event.preventDefault();
    if (submitting) return;
    const validation = validateSignIn(form);
    setErrors(validation);
    if (Object.keys(validation).length) {
      setStatus('Please correct the highlighted fields.');
      return;
    }
    setSubmitting(true);
    setStatus('');
    try {
      await axios.post('/api/auth/login', form);
      window.location.hash = '#account';
    } catch (error) {
      setStatus(error.response?.status === 429 ? 'Too many attempts. Please try again later.' : error.response?.status === 503 ? 'Sign-in is temporarily unavailable. Please try again later.' : 'Invalid email, password, or user type.');
    } finally {
      setForm(current => ({ ...current, password: '' }));
      setSubmitting(false);
    }
  };
  const field = (name, label, type, autoComplete) => <label htmlFor={`signin-${name}`}>{label}<input id={`signin-${name}`} name={name} type={type} autoComplete={autoComplete} value={form[name]} onChange={change} required maxLength={255} aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `signin-${name}-error` : undefined}/>{errors[name] && <span className="registration-field-error" id={`signin-${name}-error`}>{errors[name]}</span>}</label>;
  return <section className="page narrow"><div className="page-heading"><span className="section-label">WELCOME BACK</span><h1>Login screen</h1><p>Sign in to your LMS account.</p></div><div className="form-card"><form onSubmit={submit} noValidate>
    {field('email', 'Email', 'email', 'username')}
    {field('password', 'Password', 'password', 'current-password')}
    <label htmlFor="signin-userType">User type<select id="signin-userType" name="userType" value={form.userType} onChange={change} required aria-invalid={Boolean(errors.userType)} aria-describedby={errors.userType ? 'signin-userType-error' : undefined}><option value="">Choose a user type</option><option>Student</option><option>Faculty</option><option>Admin</option></select>{errors.userType && <span className="registration-field-error" id="signin-userType-error">{errors.userType}</span>}</label>
    {status && <div className="registration-status error" role="alert">{status}</div>}
    <button className="keycap" type="submit" disabled={submitting}>{submitting ? 'Signing in…' : 'Sign In'}</button>
    <p className="registration-intro">Password reset is not available yet.</p>
  </form></div></section>;
}
