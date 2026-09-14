'use client';

import React, { useState, useMemo } from 'react';
import { useActiveSection } from '@/context/ActiveSectionContext';

type CategoryType = 'mobile' | 'laptop';

const BRAND_OPTIONS: Record<CategoryType, Array<{ val: string; label: string }>> = {
  mobile: [
    { val: 'apple', label: 'Apple iPhone / iPad' },
    { val: 'samsung', label: 'Samsung Galaxy' },
    { val: 'google', label: 'Google Pixel' },
    { val: 'oneplus', label: 'OnePlus' },
    { val: 'xiaomi', label: 'Xiaomi / Redmi' },
    { val: 'other', label: 'Other Android' },
  ],
  laptop: [
    { val: 'apple_mac', label: 'Apple MacBook' },
    { val: 'dell', label: 'Dell' },
    { val: 'lenovo', label: 'Lenovo' },
    { val: 'hp', label: 'HP' },
    { val: 'asus', label: 'ASUS' },
    { val: 'acer', label: 'Acer / Other' },
  ],
};

const ISSUE_OPTIONS: Record<CategoryType, Array<{ val: string; label: string }>> = {
  mobile: [
    { val: 'screen', label: 'Cracked Screen / OLED' },
    { val: 'battery', label: 'Battery Replacement' },
    { val: 'water', label: 'Water Damage' },
    { val: 'charging', label: 'Charging Port' },
    { val: 'motherboard', label: 'Motherboard IC' },
    { val: 'camera', label: 'Camera / Face ID' },
  ],
  laptop: [
    { val: 'screen', label: 'Display Replacement' },
    { val: 'motherboard', label: 'Logic Board Micro-Soldering' },
    { val: 'thermal', label: 'Thermal Clean & Repaste' },
    { val: 'water', label: 'Liquid Damage Clean' },
    { val: 'storage', label: 'SSD / RAM Upgrade' },
    { val: 'keyboard', label: 'Keyboard / Trackpad' },
    { val: 'battery', label: 'Battery Replacement' },
    { val: 'hinge', label: 'Broken Hinge Rebuild' },
  ],
};

const PRICE_DATABASE: Record<
  CategoryType,
  Record<string, { base: [number, number]; time: string; warranty: string }>
> = {
  mobile: {
    screen: { base: [69, 119], time: '25 - 35 Mins', warranty: '90-Day Warranty' },
    battery: { base: [39, 69], time: '20 Mins', warranty: '1-Year Warranty' },
    water: { base: [49, 89], time: '2 - 4 Hours', warranty: 'Ultrasonic Bath' },
    charging: { base: [35, 59], time: '30 Mins', warranty: '90-Day Warranty' },
    motherboard: { base: [79, 149], time: '24 - 48 Hours', warranty: '90-Day Warranty' },
    camera: { base: [45, 85], time: '35 Mins', warranty: '90-Day Warranty' },
  },
  laptop: {
    screen: { base: [89, 189], time: 'Same Day', warranty: '90-Day Warranty' },
    motherboard: { base: [99, 219], time: '24 - 48 Hours', warranty: '90-Day Warranty' },
    thermal: { base: [45, 75], time: '45 Mins', warranty: '60-Day Warranty' },
    water: { base: [69, 149], time: 'Same Day', warranty: 'Deoxidation' },
    storage: { base: [55, 135], time: '1 - 2 Hours', warranty: '3-Year SSD' },
    keyboard: { base: [59, 119], time: 'Same Day', warranty: '90-Day Warranty' },
    battery: { base: [65, 125], time: '45 Mins', warranty: '1-Year Warranty' },
    hinge: { base: [49, 89], time: 'Same Day', warranty: 'Reinforced' },
  },
};

export default function CostEstimatorSection() {
  const { openBookingModal } = useActiveSection();

  const [category, setCategory] = useState<CategoryType>('mobile');
  const [brand, setBrand] = useState('apple');
  const [issue, setIssue] = useState('screen');
  const [speed, setSpeed] = useState<'standard' | 'priority'>('standard');

  const handleCategoryChange = (newCat: CategoryType) => {
    if (newCat === category) return;
    setCategory(newCat);
    setBrand(BRAND_OPTIONS[newCat][0].val);
    setIssue(ISSUE_OPTIONS[newCat][0].val);
  };

  const calculatedResult = useMemo(() => {
    const categoryData = PRICE_DATABASE[category];
    const itemData = categoryData[issue] || {
      base: [59, 109],
      time: 'Same Day',
      warranty: '90-Day Warranty',
    };

    let [min, max] = itemData.base;
    let timeStr = itemData.time;

    if (brand.includes('apple')) {
      min += 15;
      max += 25;
    }

    if (speed === 'priority') {
      min += 20;
      max += 25;
      timeStr = '⚡ Priority (Under 30 Mins)';
    }

    return {
      priceRange: `${min} - ${max}`,
      time: timeStr,
      warranty: itemData.warranty,
    };
  }, [category, brand, issue, speed]);

  const handleBookFromEstimator = () => {
    const brandLabel =
      BRAND_OPTIONS[category].find((b) => b.val === brand)?.label || brand;
    const issueLabel =
      ISSUE_OPTIONS[category].find((i) => i.val === issue)?.label || issue;

    openBookingModal({
      category: category === 'mobile' ? 'Mobile' : 'Laptop',
      brand: brandLabel,
      issue: issueLabel,
    });
  };

  return (
    <section className="section section-cost" id="cost" data-section="cost">
      <div className="container">
        <div className="section-header reveal">
          <span className="section-tag">TRANSPARENT PRICING</span>
          <h2 className="section-title">Instant Repair Estimator</h2>
          <p className="section-subtitle">
            Get an upfront estimate in seconds. Genuine parts, labor, and warranty included.
          </p>
        </div>

        {/* Interactive Estimator */}
        <div className="estimator-container glass-card reveal reveal-delay-1">
          <div className="estimator-grid">
            {/* Left: Controls */}
            <div className="estimator-form">
              <h3 className="estimator-section-title">Select Device &amp; Issue</h3>

              {/* Device Toggle */}
              <div className="form-group">
                <label className="form-label">Device Type</label>
                <div className="device-toggle-group">
                  <button
                    type="button"
                    className={`device-toggle-btn ${category === 'mobile' ? 'is-active' : ''}`}
                    onClick={() => handleCategoryChange('mobile')}
                  >
                    <svg className="toggle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="5" y="2" width="14" height="20" rx="2" />
                      <line x1="12" y1="18" x2="12.01" y2="18" />
                    </svg>
                    <span>Smartphone</span>
                  </button>
                  <button
                    type="button"
                    className={`device-toggle-btn ${category === 'laptop' ? 'is-active' : ''}`}
                    onClick={() => handleCategoryChange('laptop')}
                  >
                    <svg className="toggle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="2" y="3" width="20" height="14" rx="2" />
                      <line x1="2" y1="20" x2="22" y2="20" />
                    </svg>
                    <span>Laptop</span>
                  </button>
                </div>
              </div>

              {/* Brand Dropdown */}
              <div className="form-group">
                <label className="form-label" htmlFor="calcBrand">Brand</label>
                <select
                  className="form-select"
                  id="calcBrand"
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                >
                  {BRAND_OPTIONS[category].map((b) => (
                    <option key={b.val} value={b.val}>{b.label}</option>
                  ))}
                </select>
              </div>

              {/* Issue Dropdown */}
              <div className="form-group">
                <label className="form-label" htmlFor="calcIssue">Repair Needed</label>
                <select
                  className="form-select"
                  id="calcIssue"
                  value={issue}
                  onChange={(e) => setIssue(e.target.value)}
                >
                  {ISSUE_OPTIONS[category].map((i) => (
                    <option key={i.val} value={i.val}>{i.label}</option>
                  ))}
                </select>
              </div>

              {/* Speed Option */}
              <div className="form-group">
                <label className="form-label">Service Turnaround</label>
                <div className="speed-options">
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="serviceSpeed"
                      value="standard"
                      checked={speed === 'standard'}
                      onChange={() => setSpeed('standard')}
                    />
                    <span>Standard Express</span>
                  </label>
                  <label className="radio-label">
                    <input
                      type="radio"
                      name="serviceSpeed"
                      value="priority"
                      checked={speed === 'priority'}
                      onChange={() => setSpeed('priority')}
                    />
                    <span>Priority Rush</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Right: Clean Quote Card */}
            <div className="estimator-result-card">
              <div className="result-header">
                <span className="estimate-pill">ESTIMATE</span>
                <span className="estimate-id">OEM Parts Included</span>
              </div>

              <div className="price-display">
                <span className="price-label">Estimated Range</span>
                <div className="price-main">
                  <span className="price-currency">$</span>
                  <span className="price-value">{calculatedResult.priceRange}</span>
                </div>
                <span className="price-sub">No hidden fees • 100% Free diagnostics</span>
              </div>

              <div className="result-specs">
                <div className="spec-row">
                  <span className="spec-name">Est. Time:</span>
                  <span className="spec-val">{calculatedResult.time}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-name">Warranty:</span>
                  <span className="spec-val highlight-green">{calculatedResult.warranty}</span>
                </div>
                <div className="spec-row">
                  <span className="spec-name">Diagnostics:</span>
                  <span className="spec-val highlight-cyan">Free ($0)</span>
                </div>
              </div>

              <div className="result-actions">
                <button
                  type="button"
                  className="btn btn-primary btn-block btn-lg"
                  onClick={handleBookFromEstimator}
                >
                  <span>Book This Fix</span>
                  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Simplified Benchmark Table */}
        <div className="table-card glass-card reveal reveal-delay-2">
          <h3 className="table-title">Standard Service Matrix</h3>
          <div className="table-responsive">
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Service</th>
                  <th>Device</th>
                  <th>Starting Price</th>
                  <th>Time</th>
                  <th>Warranty</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Display &amp; Glass Fix</strong></td>
                  <td>Smartphones</td>
                  <td><span className="table-price">$59</span></td>
                  <td>30 Mins</td>
                  <td><span className="tag-badge">90 Days</span></td>
                </tr>
                <tr>
                  <td><strong>Battery Replacement</strong></td>
                  <td>Smartphones</td>
                  <td><span className="table-price">$39</span></td>
                  <td>20 Mins</td>
                  <td><span className="tag-badge">1 Year</span></td>
                </tr>
                <tr>
                  <td><strong>Laptop Display / Screen</strong></td>
                  <td>MacBook / Laptops</td>
                  <td><span className="table-price">$79</span></td>
                  <td>Same Day</td>
                  <td><span className="tag-badge">90 Days</span></td>
                </tr>
                <tr>
                  <td><strong>Logic Board Soldering</strong></td>
                  <td>Laptops &amp; Phones</td>
                  <td><span className="table-price">$89</span></td>
                  <td>24 - 48 Hours</td>
                  <td><span className="tag-badge">90 Days</span></td>
                </tr>
                <tr>
                  <td><strong>Thermal Clean &amp; Repaste</strong></td>
                  <td>Laptops</td>
                  <td><span className="table-price">$45</span></td>
                  <td>45 Mins</td>
                  <td><span className="tag-badge">60 Days</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
