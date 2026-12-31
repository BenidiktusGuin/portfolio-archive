import { useState } from 'react';
import { PROFILE } from '../data/profile';

const STATUS_LABELS = {
  idle: 'IDLE',
  transmitting: 'TRANSMITTING...',
  sent: 'MESSAGE SENT',
  error: 'ERROR',
};

export default function ContactView({ onBack }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState('idle');
  const [errorNote, setErrorNote] = useState('');

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status === 'sent' || status === 'error') {
      setStatus('idle');
      setErrorNote('');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'transmitting') return;

    const endpoint = PROFILE.formEndpoint?.trim() ?? '';
    if (!endpoint || endpoint.includes('YOUR_FORM_ID')) {
      setStatus('error');
      setErrorNote('Endpoint Formspree belum diisi di src/data/profile.js.');
      return;
    }

    setStatus('transmitting');
    setErrorNote('');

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
      setErrorNote('Gagal mengirim pesan. Coba lagi nanti.');
    }
  };

  return (
    <div className="contact-screen-view" role="region" aria-label="Contact Me">
      {/* Pinned top bar inside TV screen */}
      <div className="contact-topbar">
        <span className="contact-channel-label">{PROFILE.channelLabel}</span>
        <button
          type="button"
          className="contact-back-btn"
          onClick={onBack}
          aria-label="Kembali ke beranda"
        >
          [ &lt; BACK ]
        </button>
      </div>

      {/* Body area (no scrollbar on desktop, scrollable on short mobile) */}
      <div className="contact-scroll-body">
        <form className="contact-form-panel" onSubmit={handleSubmit}>
          <div className="contact-field">
            <label htmlFor="contactName" className="contact-label">
              &gt; NAMA
            </label>
            <input
              id="contactName"
              name="name"
              type="text"
              required
              autoComplete="name"
              value={form.name}
              onChange={handleFieldChange}
              placeholder="Nama lengkap"
              className="contact-input"
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contactEmail" className="contact-label">
              &gt; EMAIL
            </label>
            <input
              id="contactEmail"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={form.email}
              onChange={handleFieldChange}
              placeholder="nama@email.com"
              className="contact-input"
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contactMessage" className="contact-label">
              &gt; PESAN
            </label>
            <textarea
              id="contactMessage"
              name="message"
              rows={4}
              required
              value={form.message}
              onChange={handleFieldChange}
              placeholder="Tulis pesan..."
              className="contact-input contact-textarea"
            />
          </div>

          <div className="contact-form-footer">
            <div
              className={`contact-status is-${status}`}
              role="status"
              aria-live="polite"
            >
              <span className="contact-status-prefix">STATUS:</span>{' '}
              <span>{STATUS_LABELS[status]}</span>
              {errorNote && (
                <span className="contact-error-note">{errorNote}</span>
              )}
            </div>

            <button
              type="submit"
              className="contact-transmit-btn"
              disabled={status === 'transmitting'}
            >
              [ &gt; SEND MESSAGE ]
            </button>
          </div>

          <p className="contact-direct-email">
            OR DIRECT EMAIL: {PROFILE.email}
          </p>
        </form>
      </div>
    </div>
  );
}
