'use client';

import { FormEvent, useState } from 'react';
import { profile } from '@/content/profile';

type Status = { loading: boolean; message: string; error: boolean };

export default function ContactForm() {
  const [values, setValues] = useState({ fullname: '', email: '', message: '' });
  const [status, setStatus] = useState<Status>({ loading: false, message: '', error: false });

  const update = (field: keyof typeof values) => (event: { target: { value: string } }) =>
    setValues({ ...values, [field]: event.target.value });

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!values.fullname.trim() || !values.email.trim() || !values.message.trim()) {
      setStatus({ loading: false, message: 'Please complete all three fields.', error: true });
      return;
    }
    setStatus({ loading: true, message: '', error: false });
    try {
      const response = await fetch('/api/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error();
      setValues({ fullname: '', email: '', message: '' });
      setStatus({ loading: false, message: 'Message sent. I’ll be in touch soon.', error: false });
    } catch {
      // Static hosts (e.g. GitHub Pages) have no API route: fall back to the visitor's mail app.
      const subject = encodeURIComponent(`Portfolio enquiry from ${values.fullname}`);
      const body = encodeURIComponent(`${values.message}\n\n${values.fullname} (${values.email})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus({ loading: false, message: 'Opening your email app to send this message…', error: false });
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <label>
        <span>Your name</span>
        <input name="fullname" autoComplete="name" value={values.fullname} onChange={update('fullname')} placeholder="Jane Smith" />
      </label>
      <label>
        <span>Email address</span>
        <input name="email" type="email" autoComplete="email" value={values.email} onChange={update('email')} placeholder="jane@company.com" />
      </label>
      <label>
        <span>Tell me about the opportunity</span>
        <textarea name="message" value={values.message} onChange={update('message')} placeholder="A little context goes a long way…" />
      </label>
      {status.message && (
        <p className={status.error ? 'form-status error' : 'form-status'} role="status">
          {status.message}
        </p>
      )}
      <button className="button button-primary" type="submit" disabled={status.loading}>
        {status.loading ? 'Sending…' : 'Send message'} <span aria-hidden="true">↗</span>
      </button>
    </form>
  );
}
