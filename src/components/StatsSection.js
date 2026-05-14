import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './StatsSection.css';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 15, suffix: '+', label: 'Years of Excellence', icon: '⭐' },
  { value: 500, suffix: '+', label: 'Projects Delivered', icon: '🏗️' },
  { value: 120, suffix: '+', label: 'Team Members', icon: '👥' },
  { value: 98, suffix: '%', label: 'Client Satisfaction', icon: '💎' },
];

function CountUp({ target, suffix, active }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    if (!active) return;
    const obj = { val: 0 };
    gsap.to(obj, {
      val: target,
      duration: 2,
      ease: 'power2.out',
      onUpdate: () => setCount(Math.floor(obj.val)),
    });
  }, [active, target]);

  return (
    <span ref={ref} className="stat-number">
      {count}{suffix}
    </span>
  );
}

export default function StatsSection() {
  const sectionRef = useRef(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top 75%',
        onEnter: () => setActive(true),
      });

      gsap.fromTo('.stat-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="stats-section">
      <div className="stats-bg-glow" />
      <div className="stats-inner">
        <div className="stats-header">
          <div className="section-label">BY THE NUMBERS</div>
          <h2 className="section-title">Our Impact in Numbers</h2>
          <div className="gold-divider" />
        </div>
        <div className="stats-grid">
          {stats.map((s, i) => (
            <div key={i} className="stat-card">
              <div className="stat-icon-ring">
                <span className="stat-icon">{s.icon}</span>
              </div>
              <CountUp target={s.value} suffix={s.suffix} active={active} />
              <div className="stat-label">{s.label}</div>
              <div className="stat-bar">
                <div
                  className="stat-bar-fill"
                  style={{ width: active ? `${(s.value / (s.suffix === '%' ? 100 : s.value)) * 100}%` : '0%' }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
