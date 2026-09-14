'use client';

import React from 'react';
import { useActiveSection } from '@/context/ActiveSectionContext';

const INDICATORS = [
  { id: 'hero', label: 'Home' },
  { id: 'why-us', label: 'Why Us' },
  { id: 'mobile-service', label: 'Mobile' },
  { id: 'laptop-service', label: 'Laptop' },
  { id: 'testimonials', label: 'Reviews' },
  { id: 'faq', label: 'FAQ' },
  { id: 'map', label: 'Location' },
];

export default function SectionIndicator() {
  const { activeSection, scrollToSection } = useActiveSection();

  return (
    <nav className="section-indicator" aria-label="Quick Section Navigation">
      {INDICATORS.map((dot) => {
        const isActive = activeSection === dot.id;
        return (
          <button
            key={dot.id}
            type="button"
            className={`indicator-dot ${isActive ? 'is-active' : ''}`}
            aria-label={`${dot.label} Section`}
            title={dot.label}
            onClick={() => scrollToSection(dot.id)}
          >
            <span className="dot-label">{dot.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
