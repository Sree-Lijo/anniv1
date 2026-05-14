import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-glow" />
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-logo">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L8 8H4L7 13L4 18H8L12 22L16 18H20L17 13L20 8H16L12 2Z" fill="#c9872a" opacity="0.9"/>
                <path d="M12 6L9.5 10H7L9 13L7 16H9.5L12 20L14.5 16H17L15 13L17 10H14.5L12 6Z" fill="#ffd700" opacity="0.7"/>
              </svg>
              <span className="footer-brand-name">YourBrand</span>
            </div>
            <p className="footer-tagline">15 Years of Trust, Excellence & Growth</p>
            <div className="footer-socials">
              {['Facebook', 'Twitter', 'LinkedIn', 'Instagram'].map((s, i) => (
                <a key={i} href="#" className="footer-social">{s[0]}</a>
              ))}
            </div>
          </div>

          <div className="footer-links-col">
            <div className="footer-col-title">Navigation</div>
            {['Home', 'About Us', 'Our Journey', 'Milestones', 'Gallery', 'Contact'].map((l, i) => (
              <a key={i} href="#" className="footer-link">{l}</a>
            ))}
          </div>

          <div className="footer-links-col">
            <div className="footer-col-title">Company</div>
            {['Our Story', 'Team', 'Careers', 'Press', 'Partners', 'Privacy Policy'].map((l, i) => (
              <a key={i} href="#" className="footer-link">{l}</a>
            ))}
          </div>

          <div className="footer-newsletter">
            <div className="footer-col-title">Stay Connected</div>
            <p className="newsletter-desc">Subscribe to celebrate with us and receive exclusive anniversary updates.</p>
            <div className="newsletter-form">
              <input type="email" placeholder="your@email.com" />
              <button>→</button>
            </div>
          </div>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <div className="footer-copy">
            © 2024 YourBrand. All rights reserved. Celebrating 15 years of excellence.
          </div>
          <div className="footer-anniversary-badge">
            <span className="badge-num">15</span>
            <span className="badge-text">TH ANNIVERSARY</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
