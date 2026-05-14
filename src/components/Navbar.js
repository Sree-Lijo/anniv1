import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(navRef.current,
      { y: -80, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: 'power3.out', delay: 0.5 }
    );
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = ['Home', 'About Us', 'Journey', 'Milestones', 'Gallery', 'Contact'];

  return (
    <nav ref={navRef} className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-logo">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M12 2L8 8H4L7 13L4 18H8L12 22L16 18H20L17 13L20 8H16L12 2Z" fill="#c9872a" opacity="0.9"/>
          <path d="M12 6L9.5 10H7L9 13L7 16H9.5L12 20L14.5 16H17L15 13L17 10H14.5L12 6Z" fill="#ffd700" opacity="0.7"/>
        </svg>
        <span className="logo-text">YourBrand</span>
      </div>

      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {links.map((link, i) => (
          <li key={i}>
            <a href={`#${link.toLowerCase().replace(' ', '-')}`} className={i === 0 ? 'active' : ''}>
              {link}
            </a>
          </li>
        ))}
      </ul>

      <button className="nav-cta">
        Join Celebration <span>+</span>
      </button>

      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        <span /><span /><span />
      </button>

      <div className="nav-socials">
        {['f', 't', 'in', '◎'].map((s, i) => (
          <a key={i} href="#" className="social-icon">{s}</a>
        ))}
        <div className="social-line" />
      </div>
    </nav>
  );
}
