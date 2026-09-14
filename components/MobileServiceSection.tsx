'use client';

import React from 'react';
import { SiApple, SiSamsung, SiOneplus, SiXiaomi, SiVivo, SiOppo } from 'react-icons/si';
import { FcGoogle } from 'react-icons/fc';
import BrandMarquee from '@/components/BrandMarquee';
import {
  BatteryCharging,
  Monitor,
  Camera,
  CircuitBoard,
  Zap,
  Activity,
  Smartphone,
  Cpu,
  Layers,
  Wifi,
  KeyRound,
  RefreshCw,
  Droplets,
  Volume2,
} from 'lucide-react';

const BRAND_LOGOS = [
  { name: 'Apple', Icon: SiApple, color: '#111827' },
  { name: 'Samsung', Icon: SiSamsung, color: '#1428A0' },
  { name: 'Google', Icon: FcGoogle },
  { name: 'OnePlus', Icon: SiOneplus, color: '#F5010C' },
  { name: 'Xiaomi', Icon: SiXiaomi, color: '#FF6900' },
  { name: 'Vivo', Icon: SiVivo, color: '#415FFF' },
  { name: 'Oppo', Icon: SiOppo, color: '#008557' },
];

const SERVICES = [
  { id: '01', title: 'Battery Replacement', Icon: BatteryCharging },
  { id: '02', title: 'Blank Screen', Icon: Monitor },
  { id: '03', title: 'Camera', Icon: Camera },
  { id: '04', title: 'CC Board', Icon: CircuitBoard },
  { id: '05', title: 'CC Pin', Icon: Zap },
  { id: '06', title: 'Dead Phone', Icon: Activity },
  { id: '07', title: 'Display Replacement', Icon: Smartphone },
  { id: '08', title: 'Hanging Problem', Icon: Cpu },
  { id: '09', title: 'IC Repair', Icon: Layers },
  { id: '10', title: 'Network Issues', Icon: Wifi },
  { id: '11', title: 'Password Removal', Icon: KeyRound },
  { id: '12', title: 'Power and Volume Button', Icon: Volume2 },
  { id: '13', title: 'Reinstall OS', Icon: RefreshCw },
  { id: '14', title: 'Water Lock', Icon: Droplets },
];

export default function MobileServiceSection() {
  return (
    <section className="section section-mobile-service" id="mobile-service" data-section="mobile-service">
      {/* Background ambient lighting */}
      <div className="mobile-ambient-glow" aria-hidden="true" />

      <div className="container relative z-10">
        <div className="section-header reveal">
          <div className="hero-status-pill section-badge-pill">
            <span className="pill-dot" />
            <span className="section-tag-text">MOBILE CLINIC</span>
          </div>
          <h2 className="section-title mobile-service-title">
            Smartphone <span className="mobile-gradient-text">Repair Services</span>
          </h2>
          <p className="section-subtitle mobile-service-subtitle">
            Supported devices: Apple iPhone, Samsung Galaxy, Google Pixel, OnePlus, and iPad.
          </p>
        </div>

        {/* Brand Partner Infinite Marquee with Real Official Logos */}
        <BrandMarquee brands={BRAND_LOGOS} label="Supported smartphone brands" />

        {/* Streamlined Title-Only Services Showcase */}
        <div className="mobile-services-title-grid">
          {SERVICES.map((service, idx) => (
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
      </div>
    </section>
  );
}
