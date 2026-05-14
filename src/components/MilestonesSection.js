import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './MilestonesSection.css';

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  {
    year: '2009',
    icon: '🚀',
    title: 'The Beginning',
    desc: 'Our incredible journey begins with a vision.',
    color: '#c9872a',
    active: false,
  },
  {
    year: '2012',
    icon: '🤝',
    title: 'Growing Together',
    desc: 'Expanding our team and strengthening our roots.',
    color: '#b06820',
    active: false,
  },
  {
    year: '2016',
    icon: '🏆',
    title: 'New Heights',
    desc: 'Achieved remarkable milestones and awards.',
    color: '#d4a020',
    active: true,
  },
  {
    year: '2020',
    icon: '🌐',
    title: 'Going Global',
    desc: 'Expanding our reach across the world.',
    color: '#b06820',
    active: false,
  },
  {
    year: '2024',
    icon: '⭐',
    title: '15 Years of Excellence',
    desc: 'Celebrating 15 years of trust and success.',
    color: '#c9872a',
    active: false,
  },
];

function MilestoneCard({ item, index }) {
  const cardRef = useRef(null);
  const glowRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    gsap.to(card, {
      rotateX: -y * 8,
      rotateY: x * 8,
      duration: 0.3,
      ease: 'power2.out',
      transformPerspective: 600,
    });
    gsap.to(glowRef.current, {
      x: (x + 1) * 50 + '%',
      y: (y + 1) * 50 + '%',
      opacity: 0.5,
      duration: 0.3,
    });
  };

  const handleMouseLeave = () => {
    gsap.to(cardRef.current, { rotateX: 0, rotateY: 0, duration: 0.6, ease: 'elastic.out(1,0.6)' });
    gsap.to(glowRef.current, { opacity: 0, duration: 0.4 });
  };

  return (
    <div
      ref={cardRef}
      className={`milestone-card ${item.active ? 'active' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ '--card-color': item.color }}
    >
      <div ref={glowRef} className="card-glow" />
      <div className="card-icon-wrap">
        <span className="card-icon">{item.icon}</span>
      </div>
      <div className="card-year" style={{ color: item.color }}>{item.year}</div>
      <div className="card-title">{item.title}</div>
      <div className="card-desc">{item.desc}</div>
      {item.active && <div className="card-active-badge">Featured</div>}
    </div>
  );
}

export default function MilestonesSection() {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const timelineRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current.children,
        { opacity: 0, y: 50 },
        {
          opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: titleRef.current, start: 'top 80%' }
        }
      );

      gsap.fromTo(timelineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1, duration: 1.5, ease: 'power3.out',
          scrollTrigger: { trigger: timelineRef.current, start: 'top 85%' }
        }
      );

      gsap.fromTo(cardsRef.current.children,
        { opacity: 0, y: 60, scale: 0.9 },
        {
          opacity: 1, y: 0, scale: 1, duration: 0.8, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: cardsRef.current, start: 'top 80%' }
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="milestones-section" id="milestones">
      <div className="milestones-inner">
        <div ref={titleRef} className="milestones-header">
          <div className="section-label">OUR JOURNEY</div>
          <h2 className="section-title">A Journey of Milestones</h2>
          <div className="gold-divider" />
        </div>

        {/* Timeline line */}
        <div className="timeline-wrap">
          <div ref={timelineRef} className="timeline-line" />
          <div className="timeline-dots">
            {milestones.map((m, i) => (
              <div key={i} className={`timeline-dot ${m.active ? 'active' : ''}`} style={{ '--c': m.color }} />
            ))}
          </div>
        </div>

        {/* Cards */}
        <div ref={cardsRef} className="milestones-grid">
          {milestones.map((m, i) => (
            <MilestoneCard key={i} item={m} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
