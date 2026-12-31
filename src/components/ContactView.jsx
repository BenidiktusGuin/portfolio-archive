import { useState } from 'react';
import { PROFILE } from '../data/profile';
import { UI_TEXT } from '../data/translations';

export default function ContactView({ language, onBack }) {
  const ui = UI_TEXT[language];
  const text = ui.contact;
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState('idle');
  const [errorKey, setErrorKey] = useState('');

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status === 'sent' || status === 'error') {
      setStatus('idle');
      setErrorKey('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'transmitting') return;

    const endpoint = PROFILE.formEndpoint?.trim() ?? '';
    if (!endpoint || endpoint.includes('YOUR_FORM_ID')) {
      setStatus('error');
      setErrorKey('missingEndpoint');
      return;
    }

    setStatus('transmitting');
    setErrorKey('');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error('Request failed');
      }

      setStatus('sent');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus('error');
      setErrorKey('sendFailed');
    }
  };

  const errorNote = errorKey ? text.errors[errorKey] : '';

  return (
    <div className="contact-screen-view" role="region" aria-label={text.regionLabel}>
      {/* Pinned top bar inside TV screen */}
      <div className="contact-topbar">
        <span className="contact-channel-label">{PROFILE.channelLabel}</span>
        <button
          type="button"
          className="contact-back-btn"
          onClick={onBack}
          aria-label={text.backAria}
        >
          {text.backLabel}
        </button>
      </div>

      {/* Body area (no scrollbar on desktop, scrollable on short mobile) */}
      <div className="contact-scroll-body">
        <form className="contact-form-panel" onSubmit={handleSubmit}>
          <div className="contact-field">
            <label htmlFor="contactName" className="contact-label">
              {text.nameLabel}
            </label>
            <input
              id="contactName"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={form.name}
              onChange={handleFieldChange}
              placeholder={text.namePlaceholder}
              className="contact-input"
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contactEmail" className="contact-label">
              {text.emailLabel}
            </label>
            <input
              id="contactEmail"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={handleFieldChange}
              placeholder={text.emailPlaceholder}
              className="contact-input"
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contactMessage" className="contact-label">
              {text.messageLabel}
            </label>
            <textarea
              id="contactMessage"
              name="message"
              rows={4}
              required
              value={form.message}
              onChange={handleFieldChange}
              placeholder={text.messagePlaceholder}
              className="contact-input contact-textarea"
            />
          </div>

          <div className="contact-form-footer">
            <div
              className={`contact-status is-${status}`}
              role="status"
              aria-live="polite"
            >
              <span className="contact-status-prefix">{text.statusPrefix}</span>{' '}
              <span>{text.statuses[status]}</span>
              {errorNote && (
                <span className="contact-error-note">{errorNote}</span>
              )}
            </div>

            <button
              type="submit"
              className="contact-transmit-btn"
              disabled={status === 'transmitting'}
            >
              {text.sendLabel}
            </button>
          </div>

          <p className="contact-direct-email">
            {text.directEmailLabel} {PROFILE.email}
          </p>
        </form>
      </div>
    </div>
  );
}
