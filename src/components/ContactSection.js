import React, { useRef, useState } from 'react';
import './ContactSection.css';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const formRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="contact-section" id="contact">
      <div className="contact-inner">
        <div className="contact-left">
          <div className="section-label">GET IN TOUCH</div>
          <h2 className="section-title">Join Our<br />Celebration</h2>
          <div className="gold-line" style={{ justifyContent: 'flex-start', margin: '1.5rem 0' }}>
            <div className="gold-dot" />
            <div style={{ flex: 1, maxWidth: 80, height: 1, background: 'linear-gradient(90deg,#c9872a,transparent)' }} />
          </div>
          <p className="contact-desc">
            Be part of our 15th anniversary story. We'd love to hear from you and celebrate this milestone together.
          </p>
          <div className="contact-info-list">
            {[
              { label: 'Email', value: 'hello@yourbrand.com' },
              { label: 'Phone', value: '+1 (800) 123-4567' },
              { label: 'Location', value: 'San Francisco, CA' },
            ].map((c, i) => (
              <div key={i} className="contact-info-item">
                <span className="info-label">{c.label}</span>
                <span className="info-value">{c.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="contact-right">
          <form ref={formRef} onSubmit={handleSubmit} className="contact-form">
            <div className="form-row">
              <div className="form-group">
                <label>Your Name</label>
                <input type="text" placeholder="John Doe" required />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="john@example.com" required />
              </div>
            </div>
            <div className="form-group">
              <label>Subject</label>
              <input type="text" placeholder="Anniversary Celebration" required />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea rows={5} placeholder="Your message..." required />
            </div>
            <button type="submit" className={`form-submit ${submitted ? 'sent' : ''}`}>
              {submitted ? '✓ Message Sent!' : 'Send Message →'}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
