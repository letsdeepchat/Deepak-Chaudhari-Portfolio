'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import { profile } from '@/content/profile';

const RECIPIENT = profile.email || 'deepakchaudhari705@gmail.com';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const SUBMIT_COOLDOWN_MS = 2500;

type Fields = { name: string; email: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;
type Status = { kind: 'idle' | 'opened' | 'blocked'; links?: { gmail: string; mailto: string } };

function validate({ name, email, message }: Fields): Errors {
  const errors: Errors = {};
  if (!name.trim()) errors.name = 'Please enter your name.';
  if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Please enter a valid email address.';
  if (!message.trim()) errors.message = 'Please write a short message.';
  return errors;
}

function buildLinks({ name, email, message }: Fields) {
  const subject = `Portfolio Inquiry from ${name.trim()}`;
  const body = [`Name: ${name.trim()}`, `Email: ${email.trim()}`, '', 'Message:', message.trim()].join('\n');
  const gmail =
    'https://mail.google.com/mail/?view=cm&fs=1' +
    `&to=${encodeURIComponent(RECIPIENT)}` +
    `&su=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(body)}`;
  const mailto = `mailto:${RECIPIENT}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return { gmail, mailto };
}

export default function ContactForm() {
  const [values, setValues] = useState<Fields>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const [coolingDown, setCoolingDown] = useState(false);
  const [copied, setCopied] = useState(false);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach((id) => window.clearTimeout(id));
  }, []);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const update = (field: keyof Fields) => (event: { target: { value: string } }) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  };

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (coolingDown) return;

    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) return;

    const links = buildLinks(values);
    // Opened synchronously inside the submit handler so the browser treats it as a user action.
    // Without `noopener` in the features string we get a handle back, which lets us detect a blocked popup;
    // the opener link is cut immediately afterwards.
    const tab = window.open(links.gmail, '_blank');
    if (tab) tab.opener = null;
    setStatus({ kind: tab ? 'opened' : 'blocked', links });

    setCoolingDown(true);
    later(() => setCoolingDown(false), SUBMIT_COOLDOWN_MS);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(RECIPIENT);
      setCopied(true);
      later(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit} noValidate>
      <label>
        <span>Your name</span>
        <input
          name="name"
          autoComplete="name"
          value={values.name}
          onChange={update('name')}
          placeholder="Jane Smith"
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'name-error' : undefined}
        />
        {errors.name && <em id="name-error" className="field-error">{errors.name}</em>}
      </label>
      <label>
        <span>Email address</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={update('email')}
          placeholder="jane@company.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'email-error' : undefined}
        />
        {errors.email && <em id="email-error" className="field-error">{errors.email}</em>}
      </label>
      <label>
        <span>Tell me about the opportunity</span>
        <textarea
          name="message"
          value={values.message}
          onChange={update('message')}
          placeholder="A little context goes a long way…"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : undefined}
        />
        {errors.message && <em id="message-error" className="field-error">{errors.message}</em>}
      </label>

      <button className="button button-primary" type="submit" disabled={coolingDown}>
        Send message <span aria-hidden="true">↗</span>
      </button>

      <div className="form-status" role="status" aria-live="polite">
        {status.kind === 'opened' && <p>Opening Gmail compose window with your message pre-filled…</p>}
        {status.kind === 'blocked' && (
          <p className="error">Your browser blocked the Gmail tab. Use one of the options below.</p>
        )}
        {status.links && (
          <div className="form-fallbacks">
            <a href={status.links.gmail} target="_blank" rel="noopener noreferrer">Open Gmail</a>
            <a href={status.links.mailto}>Open default mail app</a>
            <button type="button" onClick={copyEmail}>{copied ? 'Email copied' : 'Copy email'}</button>
          </div>
        )}
      </div>
    </form>
  );
}
