'use client';

import React, { useState, useEffect } from 'react';
import { useActiveSection } from '@/context/ActiveSectionContext';
import { Phone } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'why-us', label: 'Why Us' },
  { id: 'mobile-service', label: 'Mobile Service' },
  { id: 'laptop-service', label: 'Laptop Service' },
  { id: 'testimonials', label: 'Reviews' },
  { id: 'faq', label: 'FAQ' },
  { id: 'map', label: 'Store & Map' },
];

export default function Header() {
  const { activeSection, scrollToSection, openBookingModal } = useActiveSection();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    scrollToSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`} id="siteHeader">
      <div className="header-container">
        <button
          type="button"
          onClick={() => handleNavClick('hero')}
          className="brand-logo"
          aria-label="NEW TECHNOLOGY Home"
        >
          <div className="logo-icon-wrap">
            <svg className="logo-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
            </svg>
          </div>
          <div className="brand-text">
            <span className="brand-name">NEW TECHNOLOGY</span>
            <span className="brand-sub">MOBILE & LAPTOP SERVICE CENTRE</span>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav className="desktop-nav" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="header-actions">
          <a href="tel:+919042255557" className="phone-badge" title="Direct Helpline">
            <span className="phone-pulse" />
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <span className="phone-text">+91 90422 55557</span>
          </a>

          <a
            href="tel:+919042255557"
            className="btn btn-primary"
            title="Call +91 90422 55557"
          >
            <Phone size={15} />
            <span>Call Now</span>
          </a>

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-toggle"
            type="button"
            aria-label="Toggle Navigation Menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span className="toggle-bar" />
            <span className="toggle-bar" />
            <span className="toggle-bar" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'is-open' : ''}`}>
        <nav className="mobile-nav">
          <button type="button" onClick={() => handleNavClick('hero')} className="mobile-link">Home</button>
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNavClick(item.id)}
              className="mobile-link"
            >
              {item.label}
            </button>
          ))}
          <div className="mobile-drawer-cta">
            <a
              href="tel:+919042255557"
              className="btn btn-primary btn-block"
              onClick={() => setMobileMenuOpen(false)}
            >
              <Phone size={16} />
              <span>Call +91 90422 55557</span>
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
