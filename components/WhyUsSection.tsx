'use client';

import React, { useCallback } from 'react';

const FEATURES = [
  {
    id: '01',
    title: 'Certified Master Techs',
    text: 'IPC and manufacturer-certified engineers for chip-level repair.',
    badge: 'Certified',
    theme: 'cyan',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    id: '02',
    title: '100% Genuine OEM Parts',
    text: 'Factory-grade parts that preserve original color, TrueTone, and touch response.',
    badge: 'Grade-A+',
    theme: 'indigo',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
  },
  {
    id: '03',
    title: 'Free Diagnostic',
    text: 'Zero fees to inspect your device. If we cannot fix it, you pay nothing.',
    badge: 'No Fix, No Fee',
    theme: 'emerald',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
  },
];

export default function WhyUsSection() {
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--spotlight-x', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--spotlight-y', `${e.clientY - rect.top}px`);
  }, []);

  return (
    <section className="section section-why-us" id="why-us" data-section="why-us">
      {/* Background ambient lighting */}
      <div className="why-us-ambient-glow" aria-hidden="true" />

      <div className="container relative z-10">
        <div className="section-header reveal">
          <div className="hero-status-pill section-badge-pill">
            <span className="pill-dot" />
            <span className="section-tag-text">WHY CHOOSE US</span>
          </div>
          <h2 className="section-title why-us-title">
            Built on <span className="why-us-gradient-text">Trust &amp; Speed</span>
          </h2>
          <p className="section-subtitle why-us-subtitle">
            Cleanroom workstations, certified micro-soldering tools, and transparent service.
          </p>
        </div>

        <div className="why-us-grid">
          {FEATURES.map((item, idx) => (
            <div
              key={idx}
              className={`why-us-card theme-${item.theme} reveal reveal-delay-${idx + 1}`}
              onMouseMove={handleMouseMove}
            >
              {/* Interactive Spotlight Overlay */}
              <div className="card-spotlight-layer" aria-hidden="true" />

              {/* Background Engineering Blueprint Pattern & Texture */}
              <div className="card-texture-layer" aria-hidden="true">
                <div className="tech-corner-marks">+ &nbsp; +</div>
              </div>

              {/* Background Index Watermark */}
              <span className="why-us-watermark" aria-hidden="true">
                {item.id}
              </span>

              {/* Top Row: Icon Pod and Status Badge */}
              <div className="why-us-card-top">
                <div className={`why-us-icon-pod pod-${item.theme}`}>
                  {item.icon}
                  <div className="pod-ambient-glow" aria-hidden="true" />
                </div>
                <div className={`why-us-pill pill-${item.theme}`}>
                  <span className="pill-status-dot" />
                  <span className="pill-text">{item.badge}</span>
                </div>
              </div>

              {/* Content Details */}
              <div className="why-us-card-body">
                <h3 className="why-us-card-title">{item.title}</h3>
                <p className="why-us-card-text">{item.text}</p>
              </div>

              {/* Bottom Interactive Laser Highlight Bar */}
              <div className="why-us-laser-bar" aria-hidden="true" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
