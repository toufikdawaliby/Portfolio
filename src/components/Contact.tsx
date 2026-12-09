import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Github,
  Info,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { CONTACT_CONFIG } from '../config/contact';
import { PROFILE } from '../data/profile';
import { Reveal } from './Reveal';
import './Contact.css';

interface FormValues {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

type SubmitState =
  | { kind: 'idle' }
  | { kind: 'submitting' }
  | { kind: 'sent'; detail: string }
  | { kind: 'mailto_opened'; detail: string }
  | { kind: 'error'; detail: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.message.trim().length < 10) {
    errors.message = 'Please enter a message of at least 10 characters.';
  }
  return errors;
}

function buildMailtoHref(values: FormValues): string {
  const subject = encodeURIComponent(`Portfolio Contact from ${values.name.trim()}`);
  const body = encodeURIComponent(
    `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
  );
  return `mailto:${CONTACT_CONFIG.recipientEmail}?subject=${subject}&body=${body}`;
}

export function Contact() {
  const [values, setValues] = useState<FormValues>({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ kind: 'idle' });
  const [copiedEmail, setCopiedEmail] = useState(false);

  const hasEndpoint = Boolean(CONTACT_CONFIG.endpoint);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!hasEndpoint) {
      const mailtoHref = buildMailtoHref(values);
      window.location.href = mailtoHref;
      setSubmitState({
        kind: 'mailto_opened',
        detail: `Opened your default email client with a pre-filled draft addressed to ${CONTACT_CONFIG.recipientEmail}.`,
      });
      return;
    }

    setSubmitState({ kind: 'submitting' });
    try {
      const response = await fetch(CONTACT_CONFIG.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}.`);
      }

      setValues({ name: '', email: '', message: '' });
      setSubmitState({
        kind: 'sent',
        detail: 'Your message was submitted successfully. Thank you for reaching out.',
      });
    } catch (error) {
      const msg = error instanceof Error ? error.message : 'Unable to send message right now.';
      setSubmitState({
        kind: 'error',
        detail: `${msg} You can also email ${CONTACT_CONFIG.recipientEmail} directly.`,
      });
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="section-kicker">Contact</span>
            <h2 className="section-title">Let’s connect</h2>
            <p className="section-subtitle">
              Open to AI engineering, automation systems, and full-stack software development
              opportunities.
            </p>
          </div>
        </Reveal>

        <div className="contact-grid">
          <Reveal delayMs={60}>
            <div className="contact-info-card">
              <h3>Direct Channels</h3>
              <p className="contact-lead">
                Reach out directly by email or connect via LinkedIn and GitHub.
              </p>

              <div className="contact-items">
                <div className="contact-item">
                  <span className="contact-item-icon" aria-hidden="true">
                    <Mail size={18} />
                  </span>
                  <div className="contact-item-body">
                    <span className="contact-item-label">Email</span>
                    <a href={`mailto:${PROFILE.email}`} className="contact-item-value">
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    className="copy-btn"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? (
                      <>
                        <Check size={14} aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item is-link"
                >
                  <span className="contact-item-icon" aria-hidden="true">
                    <Linkedin size={18} />
                  </span>
                  <div className="contact-item-body">
                    <span className="contact-item-label">LinkedIn</span>
                    <span className="contact-item-value">
                      linkedin.com/in/{PROFILE.linkedinHandle}
                    </span>
                  </div>
                  <ExternalLink size={15} className="contact-ext" aria-hidden="true" />
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-item is-link"
                >
                  <span className="contact-item-icon" aria-hidden="true">
                    <Github size={18} />
                  </span>
                  <div className="contact-item-body">
                    <span className="contact-item-label">GitHub</span>
                    <span className="contact-item-value">github.com/{PROFILE.githubHandle}</span>
                  </div>
                  <ExternalLink size={15} className="contact-ext" aria-hidden="true" />
                </a>

                <div className="contact-item">
                  <span className="contact-item-icon" aria-hidden="true">
                    <MapPin size={18} />
                  </span>
                  <div className="contact-item-body">
                    <span className="contact-item-label">Location</span>
                    <span className="contact-item-value">{PROFILE.location}</span>
                  </div>
                </div>
              </div>

              <div className="contact-cv-box">
                <a
                  href={PROFILE.cvUrl}
                  download={PROFILE.cvFileName}
                  className="btn btn-secondary contact-cv-btn"
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Download Full CV (PDF)</span>
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={120}>
            <form className="contact-form-card" onSubmit={handleSubmit} noValidate>
              <h3>Send a Message</h3>

              {!hasEndpoint && (
                <div className="config-notice" role="note">
                  <Info size={16} aria-hidden="true" />
                  <p>
                    No HTTP form endpoint is configured (<code>VITE_CONTACT_ENDPOINT</code> is
                    unset). Submitting validates your input and opens a pre-filled email draft in
                    your mail client. To enable direct in-page delivery, set{' '}
                    <code>VITE_CONTACT_ENDPOINT</code> to a Formspree or Web3Forms endpoint in{' '}
                    <code>.env</code>.
                  </p>
                </div>
              )}

              <div className="form-field">
                <label htmlFor="contact-name">Name</label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                  value={values.name}
                  onChange={(e) => handleFieldChange('name', e.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                />
                {errors.name && (
                  <span id="contact-name-error" className="field-error" role="alert">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                />
                {errors.email && (
                  <span id="contact-email-error" className="field-error" role="alert">
                    {errors.email}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your team, role, or project..."
                  value={values.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                />
                {errors.message && (
                  <span id="contact-message-error" className="field-error" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              {submitState.kind === 'sent' && (
                <div className="form-status is-success" role="status">
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{submitState.detail}</span>
                </div>
              )}

              {submitState.kind === 'mailto_opened' && (
                <div className="form-status is-info" role="status">
                  <Info size={16} aria-hidden="true" />
                  <span>{submitState.detail}</span>
                </div>
              )}

              {submitState.kind === 'error' && (
                <div className="form-status is-error" role="alert">
                  <AlertCircle size={16} aria-hidden="true" />
                  <span>{submitState.detail}</span>
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary submit-btn"
                disabled={submitState.kind === 'submitting'}
              >
                <Send size={16} aria-hidden="true" />
                <span>
                  {submitState.kind === 'submitting'
                    ? 'Sending...'
                    : hasEndpoint
                      ? 'Send Message'
                      : 'Open Pre-filled Email'}
                </span>
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
