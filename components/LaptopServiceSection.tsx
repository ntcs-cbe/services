'use client';

import React from 'react';
import { SiApple, SiDell, SiLenovo, SiHp, SiAsus, SiAcer, SiThinkpad } from 'react-icons/si';
import BrandMarquee from '@/components/BrandMarquee';
import {
  AppWindow,
  PowerOff,
  BatteryCharging,
  PlugZap,
  Clock,
  Monitor,
  Laptop,
  CircuitBoard,
  Keyboard,
  FileText,
  MousePointer,
  RefreshCw,
  Tv,
  MonitorOff,
  Copy,
  KeyRound,
} from 'lucide-react';

const LAPTOP_BRANDS = [
  { name: 'Apple', Icon: SiApple, color: '#111827' },
  { name: 'Dell', Icon: SiDell, color: '#007DB8' },
  { name: 'Lenovo', Icon: SiLenovo, color: '#E2231A' },
  { name: 'HP', Icon: SiHp, color: '#0096D6' },
  { name: 'ASUS', Icon: SiAsus, color: '#00539B' },
  { name: 'Acer', Icon: SiAcer, color: '#83B81A' },
  { name: 'ThinkPad', Icon: SiThinkpad, color: '#111827' },
];

const LAPTOP_SERVICES = [
  { id: '01', title: 'Application Installation', Icon: AppWindow },
  { id: '02', title: 'Auto Off', Icon: PowerOff },
  { id: '03', title: 'Battery', Icon: BatteryCharging },
  { id: '04', title: 'Charging Issues', Icon: PlugZap },
  { id: '05', title: 'CMOS Battery', Icon: Clock },
  { id: '06', title: 'Data Copy', Icon: Copy },
  { id: '07', title: 'Display Replacements', Icon: Monitor },
  { id: '08', title: 'Hinges Problem', Icon: Laptop },
  { id: '09', title: 'IC Repair', Icon: CircuitBoard },
  { id: '10', title: 'Keyboard', Icon: Keyboard },
  { id: '11', title: 'Microsoft Office', Icon: FileText },
  { id: '12', title: 'Mousepad', Icon: MousePointer },
  { id: '13', title: 'OS Installation', Icon: RefreshCw },
  { id: '14', title: 'Password Removal', Icon: KeyRound },
  { id: '15', title: 'Screen', Icon: Tv },
  { id: '16', title: 'Screen Blank', Icon: MonitorOff },
];

export default function LaptopServiceSection() {
  return (
    <section className="section section-laptop-service" id="laptop-service" data-section="laptop-service">
      <div className="container">
        <div className="section-header reveal">
          <div className="hero-status-pill section-badge-pill">
            <span className="pill-dot" />
            <span className="section-tag-text">LAPTOP SPECIALISTS</span>
          </div>
          <h2 className="section-title">
            Laptop &amp; <span className="mobile-gradient-text">MacBook Repairs</span>
          </h2>
          <p className="section-subtitle">
            Specialized solutions for Apple Silicon MacBooks, Dell XPS, ThinkPads, and gaming laptops.
          </p>
        </div>

        {/* Brand Partner Infinite Marquee with Real Official Logos */}
        <BrandMarquee brands={LAPTOP_BRANDS} reverse label="Supported laptop brands" />

        {/* Streamlined Title-Only Laptop Services Showcase */}
        <div className="mobile-services-title-grid">
          {LAPTOP_SERVICES.map((service, idx) => (
            <a
              key={service.id}
              href="tel:+919042255557"
              className={`mobile-service-title-pill reveal reveal-delay-${(idx % 4) + 1}`}
              title={`Call technician for ${service.title}`}
            >
              <service.Icon className="title-pill-icon" aria-hidden="true" />
              <span className="title-pill-text">{service.title}</span>
            </a>
          ))}
        </div>

        {/* Priority Emergency Chemical Deoxidation Banner */}
        <div className="emergency-banner glass-card reveal reveal-delay-3">
          <div className="emergency-content">
            <div className="emergency-badge">🚨 LIQUID SPILL EMERGENCY</div>
            <h4 className="emergency-title">Spilled Water or Coffee on Your Laptop?</h4>
            <p className="emergency-desc">
              Do not plug it into power. Bring it in immediately for priority chemical deoxidation.
            </p>
          </div>
          <div className="emergency-cta">
            <a href="tel:+919042255557" className="btn btn-danger">
              Call Hotline
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
