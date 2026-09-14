'use client';

const LOCATION_MAP_URL = 'https://www.google.com/maps/search/?api=1&query=NEW+TECHNOLOGY+Service+Centre%2C+1st+Floor+SRK+Building%2C+Near+IndusInd+Bank%2C+Opposite+Singanallur+Bus+Stand%2C+Trichy+Road%2C+Coimbatore+641015';

export default function MapSection() {
  return (
    <section className="section section-map" id="map" data-section="map">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">VISIT US</span>
          <h2 className="section-title">Visit Our Service Centre</h2>
          <p className="section-subtitle">
            Walk-ins welcome with free on-site parking and fast diagnostics by trained device specialists.
          </p>
        </div>

        <div className="location-split-grid">
          {/* Left: Clean Store Info */}
          <div className="glass-card store-info-card reveal reveal-delay-1">
            <div className="visit-card-kicker">
              <span className="section-tag">FIND US</span>
              <span className="walk-in-note">Walk-ins welcome</span>
            </div>

            <h3 className="store-name">NEW TECHNOLOGY Service Centre</h3>
            <p className="store-intro">Easy to reach, easy to talk to, and ready to check your device.</p>

            <div className="info-list">
              <div className="info-item">
                <div className="info-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div className="info-detail">
                  <strong>1st Floor, SRK Building</strong>
                  <span>Near IndusInd Bank, Opp. Singanallur Bus Stand</span>
                  <span className="sub-text">Trichy Road, Singanallur, Coimbatore - 641015</span>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div className="info-detail">
                  <strong>Hours</strong>
                  <span>Mon – Sat: 8:00 AM – 8:30 PM</span>
                  <span>Sunday: 10:00 AM – 6:00 PM</span>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div className="info-detail">
                  <strong>Direct Helpdesk</strong>
                  <a href="tel:+919042255557" className="link-highlight">+91 90422 55557</a>
                </div>
              </div>
            </div>

            <div className="store-actions">
              <a
                href={LOCATION_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Get directions <span aria-hidden="true">↗</span>
              </a>
              <a href="tel:+919042255557" className="btn call-action" aria-label="Call NEW TECHNOLOGY Service Centre">
                <span className="call-action-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.8 19.8 0 0 1 3.07 4.18 2 2 0 0 1 5.06 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.63 2.63a2 2 0 0 1-.45 2.11L9 9.73a16 16 0 0 0 5.27 5.27l1.27-1.24a2 2 0 0 1 2.11-.45c.85.3 1.73.51 2.63.63A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span className="call-action-copy">
                  <strong>Call now</strong>
                  <small>+91 90422 55557</small>
                </span>
              </a>
            </div>
          </div>

          {/* Right: Clean Map Canvas */}
          <div className="glass-card map-canvas-card reveal reveal-delay-2">
            <div className="map-view-header">
              <div className="map-location-tag">
                <span className="live-dot" />
                <span>Singanallur, Coimbatore</span>
              </div>
              <a
                href={LOCATION_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-xs"
              >
                Open in Google Maps ↗
              </a>
            </div>

            <div className="stylized-map" id="stylizedMap">
              <iframe
                className="google-map-embed"
                title="NEW TECHNOLOGY Service Centre location on Google Maps"
                src="https://www.google.com/maps?q=NEW+TECHNOLOGY+Service+Centre%2C+Singanallur%2C+Coimbatore+641015&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
