'use client';

import React from 'react';
import { useActiveSection } from '@/context/ActiveSectionContext';
import { Phone, ArrowUp } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
  const { scrollToSection } = useActiveSection();

  const handleNavClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    scrollToSection(id);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="simple-minimal-footer" id="footer" data-section="footer">
      <div className="container">
        {/* Top Row: Brand & Direct Contact */}
        <div className="simple-footer-top">
          <div className="simple-brand-block">
            <div className="simple-brand-logo">
              <div className="simple-logo-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                </svg>
              </div>
              <div className="simple-brand-text">
                <span className="simple-brand-title">NEW TECHNOLOGY</span>
                <span className="simple-brand-sub">MOBILE &amp; LAPTOP SERVICE CENTRE</span>
              </div>
            </div>
            <p className="simple-brand-desc">
              Opp. Singanallur Bus Stand, Trichy Road, Coimbatore - 641015
            </p>
          </div>

          {/* Quick Actions */}
          <div className="simple-footer-actions">
            <a href="tel:+919042255557" className="simple-action-btn phone-btn" title="Call Direct Helpline">
              <Phone size={15} />
              <span>+91 90422 55557</span>
            </a>
            <a
              href="https://wa.me/919042255557?text=Hi%20New%20Technology%2C%20I%20need%20repair%20service"
              target="_blank"
              rel="noopener noreferrer"
              className="simple-action-btn whatsapp-btn"
              title="Chat on WhatsApp"
            >
              <FaWhatsapp size={16} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Minimal Navigation Bar */}
        <nav className="simple-footer-nav" aria-label="Footer Navigation">
          <a href="#hero" onClick={(e) => handleNavClick(e, 'hero')}>Home</a>
          <a href="#mobile-service" onClick={(e) => handleNavClick(e, 'mobile-service')}>Mobile Service</a>
          <a href="#laptop-service" onClick={(e) => handleNavClick(e, 'laptop-service')}>Laptop Service</a>
          <a href="#why-us" onClick={(e) => handleNavClick(e, 'why-us')}>Why Us</a>
          <a href="#testimonials" onClick={(e) => handleNavClick(e, 'testimonials')}>Reviews</a>
          <a href="#faq" onClick={(e) => handleNavClick(e, 'faq')}>FAQ</a>
          <a href="#map" onClick={(e) => handleNavClick(e, 'map')}>Location</a>
        </nav>

        {/* Bottom Strip: Copyright & Back to Top */}
        <div className="simple-footer-bottom">
          <p className="simple-copyright">
            © 2026 NEW TECHNOLOGY. All rights reserved. • Singanallur, Coimbatore - 641015
          </p>

          <button
            type="button"
            className="simple-back-to-top"
            onClick={scrollToTop}
            title="Back to Top"
          >
            <span>Back to Top</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
