'use client';

import { useState, FormEvent } from 'react';

export default function ReservationForm() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // Replace this with a real submission handler —
    // e.g. POST to /api/reservations, or a service like Formspree/Resend.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div style={{ marginTop: 64, marginBottom: 40 }}>
        <p style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: '1.3rem' }}>
          Thank you{name ? `, ${name}` : ''}.
        </p>
        <p style={{ color: 'var(--travertine-dim)', marginTop: 12 }}>
          Your request has been noted. Our host team will confirm
          availability by email within 48 hours.
        </p>
      </div>
    );
  }

  return (
    <form className="res-form" onSubmit={handleSubmit} style={{ marginTop: 64, marginBottom: 40 }}>
      <div className="row-2">
        <div className="field">
          <label htmlFor="name">Full name</label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required />
        </div>
      </div>

      <div className="row-2">
        <div className="field">
          <label htmlFor="date">Preferred date</label>
          <input id="date" name="date" type="date" required />
        </div>
        <div className="field">
          <label htmlFor="guests">Party size</label>
          <select id="guests" name="guests" defaultValue="2" required>
            <option value="1">1 guest</option>
            <option value="2">2 guests</option>
            <option value="3">3 guests</option>
            <option value="4">4 guests</option>
            <option value="5+">5+ guests (please specify below)</option>
          </select>
        </div>
      </div>

      <div className="field">
        <label htmlFor="notes">Dietary notes or occasion (optional)</label>
        <textarea id="notes" name="notes" rows={3} />
      </div>

      <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start' }}>
        Submit request
      </button>
    </form>
  );
}
