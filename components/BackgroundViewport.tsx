'use client';

import React from 'react';
import { useActiveSection } from '@/context/ActiveSectionContext';

const ICONS = [
  { target: 'hero', label: 'hero', icon: 'phone' },
  { target: 'why-us', label: 'why-us', icon: 'shield' },
  { target: 'mobile-service', label: 'mobile-service', icon: 'smartphone' },
  { target: 'laptop-service', label: 'laptop-service', icon: 'laptop' },
  { target: 'cost', label: 'cost', icon: 'calculator' },
  { target: 'testimonials', label: 'testimonials', icon: 'stars' },
  { target: 'map', label: 'map', icon: 'map' },
  { target: 'footer', label: 'footer', icon: 'pulse' },
];

function BackgroundIcon({ type }: { type: string }) {
  const commonProps = {
    viewBox: '0 0 64 64',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: '2.5',
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  switch (type) {
    case 'phone':
      return (
        <svg {...commonProps}>
          <rect x="20" y="8" width="24" height="48" rx="5" />
          <circle cx="32" cy="42" r="3" />
          <path d="M25 16h14M24 48h16" />
        </svg>
      );
    case 'shield':
      return (
        <svg {...commonProps}>
          <path d="M32 10l18 8v12c0 12-8 20-18 24-10-4-18-12-18-24V18l18-8z" />
          <path d="M24 32l6 6 12-14" />
        </svg>
      );
    case 'smartphone':
      return (
        <svg {...commonProps}>
          <rect x="18" y="10" width="28" height="44" rx="5" />
          <path d="M28 16h8M24 48h16" />
          <path d="M27 36h10" />
        </svg>
      );
    case 'laptop':
      return (
        <svg {...commonProps}>
          <rect x="12" y="16" width="40" height="24" rx="3" />
          <path d="M8 44h48l-4 8H12l-4-8z" />
        </svg>
      );
    case 'calculator':
      return (
        <svg {...commonProps}>
          <rect x="18" y="10" width="28" height="44" rx="4" />
          <path d="M26 18h12M26 28h12M26 36h4M34 36h4M26 44h12" />
        </svg>
      );
    case 'stars':
      return (
        <svg {...commonProps}>
          <path d="M32 12l4.7 9.5L47 22l-8 7.5 2 10.5-9-5.5-9 5.5 2-10.5L17 22l10.3-.5L32 12z" />
          <path d="M14 18l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4z" />
        </svg>
      );
    case 'map':
      return (
        <svg {...commonProps}>
          <path d="M22 14l20 8v28l-20-8-10 6V20l10-6z" />
          <path d="M22 14v28M42 22v28" />
        </svg>
      );
    default:
      return (
        <svg {...commonProps}>
          <path d="M32 10c-8 0-14 6-14 14 0 10 14 24 14 24s14-14 14-24c0-8-6-14-14-14z" />
          <circle cx="32" cy="24" r="5" />
        </svg>
      );
  }
}

export default function BackgroundViewport() {
  const { activeSection } = useActiveSection();

  return (
    <div className="bg-viewport-fixed" aria-hidden="true">
      {ICONS.map((slide) => {
        const isActive = activeSection === slide.target;
        return (
          <div key={slide.target} className={`bg-slide ${isActive ? 'is-active' : ''}`} data-section-target={slide.target}>
            <div className="bg-icon-wrap">
              <BackgroundIcon type={slide.icon} />
            </div>
          </div>
        );
      })}

      <div className="bg-ambient-overlay" />
      <div className="bg-grid-overlay" />
    </div>
  );
}
