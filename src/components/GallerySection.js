import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './GallerySection.css';

gsap.registerPlugin(ScrollTrigger);

const galleryItems = [
  { label: '2009 — Foundation Day', span: 'tall' },
  { label: '2012 — Team Milestones', span: 'wide' },
  { label: '2016 — Award Ceremony', span: '' },
  { label: '2018 — Global Launch', span: '' },
  { label: '2020 — Virtual Summit', span: 'wide' },
  { label: '2024 — 15th Gala', span: 'tall' },
];

const gradients = [
  'linear-gradient(135deg, #3a1a00, #7a3800)',
  'linear-gradient(135deg, #1a0d00, #4a2000)',
  'linear-gradient(135deg, #2a1200, #6a3000)',
  'linear-gradient(135deg, #1a0800, #5a2500)',
  'linear-gradient(135deg, #200c00, #5a2a00)',
  'linear-gradient(135deg, #2a1000, #7a3500)',
];

export default function GallerySection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.gallery-item',
        { opacity: 0, scale: 0.92 },
        {
          opacity: 1, scale: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: '.gallery-grid', start: 'top 80%' }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="gallery-section" id="gallery">
      <div className="gallery-inner">
        <div className="gallery-header">
          <div className="section-label">OUR MEMORIES</div>
          <h2 className="section-title">Moments That Define Us</h2>
          <div className="gold-divider" />
        </div>

        <div className="gallery-grid">
          {galleryItems.map((item, i) => (
            <div key={i} className={`gallery-item ${item.span}`} style={{ background: gradients[i] }}>
              <div className="gallery-overlay" />
              <div className="gallery-content">
                <div className="gallery-year-badge">{item.label.split('—')[0].trim()}</div>
                <div className="gallery-label">{item.label.split('—')[1]?.trim()}</div>
              </div>
              <div className="gallery-corner tl" />
              <div className="gallery-corner tr" />
              <div className="gallery-corner bl" />
              <div className="gallery-corner br" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
