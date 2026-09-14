'use client';

import React, { useState, useRef } from 'react';
import {
  Star,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  Clock,
  Laptop,
  Smartphone,
  Sparkles,
  Award,
} from 'lucide-react';

const REVIEWS = [
  {
    id: 1,
    initials: 'SK',
    avatarGradient: 'linear-gradient(135deg, #0284c7, #38bdf8)',
    name: 'S. Karthik',
    location: 'Singanallur, Coimbatore',
    badge: 'Local Guide',
    device: 'MacBook Pro M1',
    issue: 'Liquid Damage Recovery',
    category: 'laptop',
    iconType: 'laptop',
    text: 'Spilled coffee directly over my MacBook keyboard. Authorized centre said whole logic board replacement would cost 45k. Brought it to New Technology opposite Singanallur bus stand. They did ultrasonic deoxidation and micro-soldered two corroded ICs. All files intact, saved a fortune!',
    date: '3 days ago',
  },
  {
    id: 2,
    initials: 'PM',
    avatarGradient: 'linear-gradient(135deg, #8b5cf6, #c084fc)',
    name: 'Priya M.',
    location: 'Ramanathapuram, Coimbatore',
    badge: 'Verified Customer',
    device: 'iPhone 14 Pro',
    issue: 'OLED Display Replacement',
    category: 'screen',
    iconType: 'mobile',
    text: 'Shattered my iPhone screen on Trichy Road. Replaced with OEM display in just 35 minutes while I waited in their AC lounge. TrueTone and 120Hz ProMotion work flawlessly. Honest pricing with 90 days warranty.',
    date: '1 week ago',
  },
  {
    id: 3,
    initials: 'AK',
    avatarGradient: 'linear-gradient(135deg, #059669, #34d399)',
    name: 'Arun Kumar',
    location: 'Irugur, Coimbatore',
    badge: 'Verified Customer',
    device: 'ASUS ROG Strix',
    issue: 'Thermal Repaste & Fan Fix',
    category: 'laptop',
    iconType: 'laptop',
    text: 'Gaming laptop was thermal throttling to 95°C and shutting off. They deep cleaned dual heatsinks, repasted with high-conductivity thermal paste, and replaced the noisy blower fan. Temps dropped by 28°C. Very transparent team.',
    date: '2 weeks ago',
  },
  {
    id: 4,
    initials: 'VN',
    avatarGradient: 'linear-gradient(135deg, #d97706, #fbbf24)',
    name: 'Vignesh N.',
    location: 'Vellalore, Coimbatore',
    badge: 'Local Guide',
    device: 'Dell XPS 15',
    issue: 'OEM Battery Replacement',
    category: 'battery',
    iconType: 'laptop',
    text: 'Battery health degraded to 42% and was swelling. Replaced with genuine battery in 25 minutes. Free complete diagnostic check was done on SSD and RAM too. Best service centre near Singanallur.',
    date: '3 weeks ago',
  },
  {
    id: 5,
    initials: 'RS',
    avatarGradient: 'linear-gradient(135deg, #e11d48, #fb7185)',
    name: 'R. Selvi',
    location: 'ESI / Varadharajapuram',
    badge: 'Verified Customer',
    device: 'Samsung Galaxy S23 Ultra',
    issue: 'Type-C Port & Mic Repair',
    category: 'mobile',
    iconType: 'mobile',
    text: 'Phone was not fast charging and microphone had static noise. Other shops asked for whole board replacement. Here they repaired the sub-board pin under microscope in 40 minutes. Works like brand new.',
    date: '1 month ago',
  },
  {
    id: 6,
    initials: 'MP',
    avatarGradient: 'linear-gradient(135deg, #2563eb, #60a5fa)',
    name: 'Manoj P.',
    location: 'Peelamedu, Coimbatore',
    badge: 'Verified Customer',
    device: 'Lenovo ThinkPad',
    issue: 'Power IC & BIOS Repair',
    category: 'laptop',
    iconType: 'laptop',
    text: 'Laptop was totally dead, not powering on with charger. Master engineer diagnosed a blown power rail capacitor and replaced the charging IC. Professional cleanroom lab setup right here in Coimbatore.',
    date: '1 month ago',
  },
];

const CATEGORIES = [
  { id: 'all', label: 'All Reviews (6)' },
  { id: 'laptop', label: 'MacBook & Laptops' },
  { id: 'screen', label: 'Screen & OLED' },
  { id: 'battery', label: 'Battery Upgrades' },
  { id: 'mobile', label: 'Phone Repairs' },
];

const RATING_BREAKDOWN = [
  { stars: 5, pct: 88, count: '3,845' },
  { stars: 4, pct: 10, count: '437' },
  { stars: 3, pct: 1.5, count: '65' },
  { stars: 2, pct: 0.3, count: '13' },
  { stars: 1, pct: 0.2, count: '10' },
];

export default function TestimonialsSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const filteredReviews =
    selectedCategory === 'all'
      ? REVIEWS
      : REVIEWS.filter((r) => r.category === selectedCategory);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const offset = direction === 'left' ? -380 : 380;
      scrollContainerRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  return (
    <section
      className="section section-testimonials"
      id="testimonials"
      data-section="testimonials"
    >
      {/* Background ambient lighting */}
      <div className="why-us-ambient-glow" aria-hidden="true" />

      <div className="container relative z-10">
        {/* Section Header */}
        <div className="section-header reveal">
          <div className="hero-status-pill section-badge-pill">
            <span className="pill-dot" />
            <span className="section-tag-text">GOOGLE VERIFIED • 4,370+ REVIEWS</span>
          </div>
          <h2 className="section-title">
            Rated 4.7 Stars by <span className="why-us-gradient-text">Our Customers</span>
          </h2>
          <p className="section-subtitle">
            Authentic feedback from device owners in Singanallur, Peelamedu, Ramanathapuram, 
            Irugur, and across Coimbatore who trusted us with their urgent repairs.
          </p>
        </div>

        {/* Enhanced Google Rating Dashboard */}
        <div className="google-rating-dashboard glass-card reveal reveal-delay-1">
          {/* Left: Rating Hero */}
          <div className="rating-hero-block">
            <div className="google-icon-capsule">
              {/* Multicolor Official Google G */}
              <svg className="google-svg-logo" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              <span className="google-tag">Google Business</span>
            </div>

            <div className="score-row">
              <span className="big-rating-number">4.7</span>
              <div className="score-meta">
                <div className="star-row-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={i < 4 ? 'star-filled' : 'star-half'}
                    />
                  ))}
                </div>
                <span className="review-tally">4,370+ Verified Reviews</span>
              </div>
            </div>

            <div className="google-badge-verified">
              <CheckCircle2 size={15} className="text-emerald-500" />
              <span>100% Genuine Local Customer Feedback</span>
            </div>
          </div>

          {/* Middle: Star Distribution Bars */}
          <div className="rating-bars-block">
            <h4 className="bars-title">Rating Breakdown</h4>
            <div className="bars-stack">
              {RATING_BREAKDOWN.map((row) => (
                <div key={row.stars} className="bar-row">
                  <span className="bar-star-num">{row.stars} ★</span>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{ width: `${row.pct}%` }}
                      title={`${row.count} reviews (${row.pct}%)`}
                    />
                  </div>
                  <span className="bar-pct">{row.pct}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Actions & Badges */}
          <div className="rating-action-block">
            <div className="satisfaction-chip">
              <Sparkles size={16} className="chip-sparkle" />
              <span>98.4% Customer Satisfaction</span>
            </div>

            <p className="action-tagline">
              Had your smartphone or laptop serviced recently? Share your experience with Coimbatore.
            </p>

            <a
              href="https://www.google.com/maps/search/?api=1&query=NEW+TECHNOLOGY+Service+Centre%2C+1st+Floor+SRK+Building%2C+Near+IndusInd+Bank%2C+Opposite+Singanallur+Bus+Stand%2C+Trichy+Road%2C+Coimbatore+641015"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm review-cta-btn"
            >
              <span>View Google Map Reviews</span>
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        {/* Category Filters & Carousel Navigation Bar */}
        <div className="reviews-toolbar reveal reveal-delay-2">
          <div className="category-filter-pills" role="tablist">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`filter-pill ${selectedCategory === cat.id ? 'is-active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="carousel-nav-arrows">
            <button
              type="button"
              className="arrow-btn"
              onClick={() => scroll('left')}
              aria-label="Previous Reviews"
              title="Previous Reviews"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              className="arrow-btn"
              onClick={() => scroll('right')}
              aria-label="Next Reviews"
              title="Next Reviews"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Dynamic Reviews Carousel Track */}
        <div
          className="enhanced-reviews-viewport reveal reveal-delay-3"
          ref={scrollContainerRef}
        >
          <div className="enhanced-reviews-track">
            {filteredReviews.map((review) => (
              <article key={review.id} className="glass-card enhanced-review-card">
                {/* Top Accent Gradient Border */}
                <div className="card-top-laser" aria-hidden="true" />

                {/* Card Header */}
                <div className="review-card-head">
                  <div className="author-pod">
                    <div
                      className="author-avatar-badge"
                      style={{ background: review.avatarGradient }}
                    >
                      {review.initials}
                    </div>
                    <div className="author-info">
                      <h3 className="author-name">{review.name}</h3>
                      <div className="author-sub-line">
                        <span className="author-location">{review.location}</span>
                        <span className="author-bullet">•</span>
                        <span className="author-role-chip">{review.badge}</span>
                      </div>
                    </div>
                  </div>

                  {/* 5 Gold Stars */}
                  <div className="review-card-stars" aria-label="5 out of 5 stars">
                    {[...Array(5)].map((_, s) => (
                      <Star key={s} size={14} className="star-filled" />
                    ))}
                  </div>
                </div>

                {/* Device & Issue Badge */}
                <div className="review-device-badge">
                  {review.iconType === 'laptop' ? (
                    <Laptop size={14} className="device-icon" />
                  ) : (
                    <Smartphone size={14} className="device-icon" />
                  )}
                  <span className="device-text">{review.device}</span>
                  <span className="device-separator">/</span>
                  <span className="issue-text">{review.issue}</span>
                </div>

                {/* Review Body */}
                <p className="enhanced-review-body">
                  &ldquo;{review.text}&rdquo;
                </p>

                {/* Card Footer */}
                <div className="review-card-foot">
                  <div className="foot-verified-tag">
                    <CheckCircle2 size={13} className="text-emerald-500" />
                    <span>Verified Google Review</span>
                  </div>
                  <span className="foot-date">{review.date}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Premium Trust & Assurance Metric Cards */}
        <div className="trust-metrics-grid reveal reveal-delay-4">
          <div className="glass-card trust-metric-pod">
            <div className="metric-icon-bubble pod-gold">
              <Star size={22} />
            </div>
            <div className="metric-text-group">
              <strong className="metric-val">4.7 / 5.0</strong>
              <span className="metric-sub">Average Google Rating (4,370+ Reviews)</span>
            </div>
          </div>

          <div className="glass-card trust-metric-pod">
            <div className="metric-icon-bubble pod-cyan">
              <Award size={22} />
            </div>
            <div className="metric-text-group">
              <strong className="metric-val">98.4%</strong>
              <span className="metric-sub">First-Time Diagnostic Fix Rate</span>
            </div>
          </div>

          <div className="glass-card trust-metric-pod">
            <div className="metric-icon-bubble pod-emerald">
              <Clock size={22} />
            </div>
            <div className="metric-text-group">
              <strong className="metric-val">30 Mins</strong>
              <span className="metric-sub">Express Display &amp; Battery Turnaround</span>
            </div>
          </div>

          <div className="glass-card trust-metric-pod">
            <div className="metric-icon-bubble pod-purple">
              <ShieldCheck size={22} />
            </div>
            <div className="metric-text-group">
              <strong className="metric-val">Zero Fee</strong>
              <span className="metric-sub">100% Free Inspection If Not Fixed</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
