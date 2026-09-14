'use client';

import React from 'react';
import type { SimpleIcon } from 'simple-icons';
import type { IconType } from 'react-icons';

export type BrandItem = {
  name: string;
  icon?: SimpleIcon;
  Icon?: IconType | React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color?: string;
};

type BrandMarqueeProps = {
  brands: BrandItem[];
  reverse?: boolean;
  label: string;
};

export default function BrandMarquee({ brands, reverse = false, label }: BrandMarqueeProps) {
  const marqueeBrands = [...brands, ...brands];

  return (
    <div className={`logo-marquee reveal reveal-delay-1${reverse ? ' laptop-logo-marquee' : ''}`} aria-label={label}>
      <div className={`logo-marquee-track${reverse ? ' logo-marquee-track-reverse' : ''}`}>
        {marqueeBrands.map((brand, idx) => {
          const IconComponent = brand.Icon;

          return (
            <div
              className="brand-logo-item brand-wordmark"
              key={`${brand.name}-${idx}`}
              title={brand.name}
              aria-label={brand.name}
            >
              {IconComponent ? (
                <IconComponent
                  className="brand-standalone-logo"
                  style={brand.color ? { color: brand.color } : undefined}
                />
              ) : brand.icon ? (
                <svg
                  viewBox="0 0 24 24"
                  className="brand-standalone-logo"
                  aria-hidden="true"
                  style={brand.color ? { fill: brand.color } : undefined}
                >
                  <path d={brand.icon.path} />
                </svg>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}