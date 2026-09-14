'use client';

import React from 'react';
import { Button } from '@/components/ui/button';
import { useActiveSection } from '@/context/ActiveSectionContext';
import {
  SiApple,
  SiSamsung,
  SiGoogle,
  SiIntel,
  SiNvidia,
  SiDell,
  SiHp,
  SiLenovo,
  SiAsus,
  SiAmd,
  SiOneplus,
  SiXiaomi,
  SiAcer,
  SiSony,
} from 'react-icons/si';
import { FaWindows } from 'react-icons/fa';
import { CircuitBoard, Phone } from 'lucide-react';

// Real Mobile & Laptop Brand Icons
const realBrandConfigs = [
  // Orbit 1 (Innermost: Flagship Mobile & Silicon)
  { Icon: SiApple, name: 'Apple (iPhone & MacBook)', color: '#111827' },
  { Icon: SiSamsung, name: 'Samsung Galaxy & Book', color: '#1428A0' },
  { Icon: SiGoogle, name: 'Google Pixel', color: '#4285F4' },
  { Icon: SiIntel, name: 'Intel Core & Arc', color: '#0071C5' },
  { Icon: SiNvidia, name: 'Nvidia GeForce RTX', color: '#76B900' },

  // Orbit 2 (Middle: Laptop Giants & Processors)
  { Icon: SiDell, name: 'Dell XPS & Alienware', color: '#007DB8' },
  { Icon: SiHp, name: 'HP Spectre & Omen', color: '#0096D6' },
  { Icon: SiLenovo, name: 'Lenovo ThinkPad & Legion', color: '#E2231A' },
  { Icon: SiAsus, name: 'Asus ROG & ZenBook', color: '#00539B' },
  { Icon: SiAmd, name: 'AMD Ryzen & Radeon', color: '#ED1C24' },

  // Orbit 3 (Outer: Flagship Mobile & Hardware)
  { Icon: SiOneplus, name: 'OnePlus Flagships', color: '#F5010C' },
  { Icon: SiXiaomi, name: 'Xiaomi & Redmi', color: '#FF6900' },
  { Icon: SiAcer, name: 'Acer Predator & Swift', color: '#83B81A' },
  { Icon: SiSony, name: 'Sony Xperia & PlayStation', color: '#111827' },
  { Icon: FaWindows, name: 'Microsoft Surface', color: '#0078D4' },
];

export default function FeatureSection() {
  const { openBookingModal, scrollToSection } = useActiveSection();
  const orbitCount = 3;
  const orbitGap = 10; // rem between orbits
  const iconsPerOrbit = Math.ceil(realBrandConfigs.length / orbitCount);

  return (
    <section
      className="section-hero-open"
      id="hero"
      data-section="hero"
    >
      <div className="container hero-orbit-container">
        {/* Left side: Heading and Text */}
        <div className="orbit-hero-left">
          <div className="hero-status-pill">
            <span className="pill-dot" />
            <span>CERTIFIED SERVICE LAB • ALL MAJOR BRANDS</span>
          </div>

          <h1 className="orbit-hero-title">
            Mobile &amp; Laptop Service in <span className="gradient-live-text">Coimbatore</span>
          </h1>

          <p className="orbit-hero-desc">
            Certified device care lab in Singanallur. Express 30-minute screen replacements, OEM battery upgrades, MacBook logic board micro-soldering, and free diagnostics.
          </p>

          <div className="orbit-hero-actions">
            <a
              href="tel:+919042255557"
              className="hero-btn-primary inline-flex items-center justify-center gap-2"
              title="Call Direct Helpline: +91 90422 55557"
            >
              <Phone size={18} />
              <span>Call +91 90422 55557</span>
            </a>
            <Button
              variant="outline"
              type="button"
              className="hero-btn-secondary"
              onClick={() => scrollToSection?.('mobile-service')}
            >
              Explore Spares &amp; Services
            </Button>
          </div>
        </div>

        {/* Right side: Cropped Half Orb Animation */}
        <div className="orbit-hero-right half-orb-view">
          <div className="orbit-track-wrapper">
            {/* Center Circle Node pinned to the right edge */}
            <div className="orbit-center-node white-orbit-center">
              <div className="center-icon-glow" />
              <CircuitBoard className="center-core-icon" />
              <span className="center-node-label">OEM LAB</span>
            </div>

            {/* Generate Orbits with Real Mobile & Laptop Brand Icons */}
            {['14rem', '24.5rem', '35.5rem'].map((size, orbitIdx) => {
              const angleStep = (2 * Math.PI) / iconsPerOrbit;

              return (
                <div
                  key={orbitIdx}
                  className="orbit-ring white-orbit-ring"
                  style={{
                    width: size,
                    height: size,
                    animation: `spinOrbit ${16 + orbitIdx * 8}s linear infinite`,
                  }}
                >
                  {realBrandConfigs
                    .slice(
                      orbitIdx * iconsPerOrbit,
                      orbitIdx * iconsPerOrbit + iconsPerOrbit,
                    )
                    .map((cfg, iconIdx) => {
                      const angle = iconIdx * angleStep;
                      // Fixed to 2 decimal places to guarantee identical SSR & Client hydration
                      const x = (50 + 50 * Math.cos(angle)).toFixed(2);
                      const y = (50 + 50 * Math.sin(angle)).toFixed(2);

                      return (
                        <div
                          key={iconIdx}
                          className="orbit-icon-badge white-spare-badge group"
                          title={cfg.name}
                          style={{
                            left: `${x}%`,
                            top: `${y}%`,
                            transform: 'translate(-50%, -50%)',
                          }}
                        >
                          <cfg.Icon
                            className="spare-icon-svg real-brand-icon"
                            style={{ color: cfg.color }}
                          />
                          <span className="spare-tooltip" aria-hidden="true">
                            {cfg.name}
                          </span>
                        </div>
                      );
                    })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
