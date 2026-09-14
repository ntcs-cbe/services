'use client';

import React, { useState } from 'react';
import { FAQ_DATA, BUSINESS_CONTACT } from '@/lib/structured-data';
import { useActiveSection } from '@/context/ActiveSectionContext';
import { ChevronDown, MapPin, Navigation, Phone, Clock, ShieldCheck } from 'lucide-react';

const NEARBY_AREAS = [
  { name: 'Singanallur Bus Stand', distance: 'Opposite (0 min walk)', highlight: true },
  { name: 'Trichy Road Main', distance: 'At Location', highlight: true },
  { name: 'ESI (Hospital Junction)', distance: '1.1 km (~3 mins drive)' },
  { name: 'Varadharajapuram', distance: '1.4 km (~3 mins drive)' },
  { name: 'Vasantha Mill Area', distance: '1.8 km (~4 mins drive)' },
  { name: 'Irugur', distance: '3.8 km (~8 mins drive)' },
  { name: 'Vellalore', distance: '4.2 km (~9 mins drive)' },
  { name: 'Ondipudur', distance: '2.8 km (~6 mins drive)' },
  { name: 'Ramanathapuram', distance: '3.2 km (~7 mins drive)' },
  { name: 'Chinniampalayam', distance: '6.5 km (~12 mins drive)' },
  { name: 'Peelamedu & Airport Rd', distance: '4.5 km (~10 mins drive)' },
  { name: 'Sulur', distance: '8.5 km (~15 mins drive)' },
];

export default function LocalFAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const { openBookingModal } = useActiveSection();

  const toggleAccordion = (idx: number) => {
    setOpenIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <section className="section section-faq" id="faq" data-section="faq">
      {/* Ambient background glow */}
      <div className="why-us-ambient-glow" aria-hidden="true" />

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="section-header reveal">
          <div className="hero-status-pill section-badge-pill">
            <span className="pill-dot" />
            <span className="section-tag-text">HELP &amp; LOCAL INFO</span>
          </div>
          <h2 className="section-title">
            Frequently Asked <span className="why-us-gradient-text">Questions</span>
          </h2>
          <p className="section-subtitle">
            Everything you need to know about our repair turnaround, genuine OEM parts, 
            warranty policies, and our Singanallur service centre in Coimbatore.
          </p>
        </div>

        <div className="faq-layout-grid">
          {/* Left Column: Interactive Accordion */}
          <div className="faq-accordion-list reveal reveal-delay-1">
            {FAQ_DATA.map((item, idx) => {
              const isOpen = openIdx === idx;

              return (
                <div
                  key={idx}
                  className={`faq-item glass-card ${isOpen ? 'is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="faq-question-btn"
                    onClick={() => toggleAccordion(idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${idx}`}
                    id={`faq-question-${idx}`}
                  >
                    <span className="faq-question-text">{item.question}</span>
                    <span className={`faq-chevron-icon ${isOpen ? 'rotate-180' : ''}`}>
                      <ChevronDown size={20} />
                    </span>
                  </button>

                  <div
                    id={`faq-answer-${idx}`}
                    role="region"
                    aria-labelledby={`faq-question-${idx}`}
                    className={`faq-answer-collapse ${isOpen ? 'expanded' : ''}`}
                  >
                    <div className="faq-answer-content">
                      <p>{item.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Local Service Radius & Quick Contact Box */}
          <div className="faq-side-column reveal reveal-delay-2">
            {/* Service Coverage Card */}
            <div className="glass-card local-coverage-card">
              <div className="coverage-header">
                <div className="coverage-icon-wrap">
                  <MapPin size={22} className="coverage-pin" />
                </div>
                <div>
                  <h3 className="coverage-title">Areas Served in Coimbatore</h3>
                  <p className="coverage-sub">Quick drive or transit from all key hubs</p>
                </div>
              </div>

              <div className="local-areas-grid">
                {NEARBY_AREAS.map((area, aIdx) => (
                  <div
                    key={aIdx}
                    className={`area-pill ${area.highlight ? 'is-hub' : ''}`}
                  >
                    <span className="area-dot" />
                    <div className="area-details">
                      <strong className="area-name">{area.name}</strong>
                      <span className="area-distance">{area.distance}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="coverage-footer">
                <div className="coverage-badge-row">
                  <div className="badge-item">
                    <Clock size={16} />
                    <span>Mon–Sat 8 AM – 8:30 PM</span>
                  </div>
                  <div className="badge-item">
                    <ShieldCheck size={16} />
                    <span>Free Parking On-Site</span>
                  </div>
                </div>

                <div className="coverage-action-buttons">
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=NEW+TECHNOLOGY+Service+Centre%2C+1st+Floor+SRK+Building%2C+Near+IndusInd+Bank%2C+Opposite+Singanallur+Bus+Stand%2C+Trichy+Road%2C+Coimbatore+641015"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm coverage-btn"
                  >
                    <Navigation size={15} />
                    <span>Get Directions</span>
                  </a>
                  <a
                    href="tel:+919042255557"
                    className="btn btn-primary btn-sm coverage-btn"
                    title="Call Direct Helpline: +91 90422 55557"
                  >
                    <Phone size={15} />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Direct Instant Hotline Card */}
            <div className="glass-card local-hotline-card">
              <span className="hotline-badge">NEED IMMEDIATE HELP?</span>
              <h4 className="hotline-title">Speak Directly to a Technician</h4>
              <p className="hotline-desc">
                Explain your phone or laptop problem before visiting for an instant verbal estimate.
              </p>
              <a href={`tel:${BUSINESS_CONTACT.phone}`} className="hotline-call-btn">
                <Phone size={18} />
                <span>{BUSINESS_CONTACT.displayPhone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
