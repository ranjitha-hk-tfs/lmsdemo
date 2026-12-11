import React, { useState } from 'react';
import axios from 'axios';
import { courses } from './courseData';
import { validateRegistration } from './registrationValidation';

const emptyForm = { name: '', email: '', course: '', location: '' };
const courseOptions = [...new Set(['MEAN Stack', 'MERN Stack', 'Full Stack', ...courses.map(course => course.title)])];

export default function Registration() {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const change = event => {
    const { name, value } = event.target;
    setForm(current => ({ ...current, [name]: value }));
    setErrors(current => ({ ...current, [name]: '' }));
    setStatus({ type: '', message: '' });
  };
  const submit = async event => {
    event.preventDefault();
    if (submitting) return;
    const { values, errors: validationErrors } = validateRegistration(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length) { setStatus({ type: 'error', message: 'Please correct the highlighted fields.' }); return; }
    setSubmitting(true);
    setStatus({ type: '', message: '' });
    try {
      await axios.post('/api/registrations', values);
      setForm(emptyForm);
      setStatus({ type: 'success', message: 'Your registration was submitted successfully.' });
    } catch (error) {
      if (error.response?.data?.errors) setErrors(error.response.data.errors);
      setStatus({ type: 'error', message: error.response?.data?.message || 'Could not submit your registration. Please try again.' });
    } finally { setSubmitting(false); }
  };
  const field = (name, label, type = 'text', autoComplete) => <label htmlFor={`registration-${name}`}>{label}<input id={`registration-${name}`} name={name} type={type} value={form[name]} onChange={change} autoComplete={autoComplete} maxLength={255} required aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `registration-${name}-error` : undefined} disabled={submitting} />{errors[name] && <span className="registration-field-error" id={`registration-${name}-error`}>{errors[name]}</span>}</label>;
  return <section className="page narrow"><div className="page-heading"><span className="section-label">YOUR NEXT CHAPTER</span><h1>Register your interest.</h1><p>Tell us which course you’re interested in and where you’re located.</p></div><div className="form-card"><p className="registration-intro">All fields are required. Submitting this form does not create an account or grant course access.</p><form onSubmit={submit} noValidate>
    {field('name', 'Name', 'text', 'name')}
    {field('email', 'Email', 'email', 'email')}
    <label htmlFor="registration-course">Course<select id="registration-course" name="course" value={form.course} onChange={change} required aria-invalid={Boolean(errors.course)} aria-describedby={errors.course ? 'registration-course-error' : undefined} disabled={submitting}><option value="">Choose a course</option>{courseOptions.map(course => <option key={course} value={course}>{course}</option>)}</select>{errors.course && <span className="registration-field-error" id="registration-course-error">{errors.course}</span>}</label>
    {field('location', 'Location', 'text', 'address-level2')}
    {status.message && <div className={`registration-status ${status.type}`} role={status.type === 'error' ? 'alert' : 'status'}>{status.message}</div>}
    <button className="keycap" type="submit" disabled={submitting}>{submitting ? 'Submitting…' : 'Submit registration'} <span aria-hidden="true">↗</span></button>
  </form></div></section>;
}
