import React from 'react';
import HeroSection from '@/components/HeroSection';
import WhyUsSection from '@/components/WhyUsSection';
import MobileServiceSection from '@/components/MobileServiceSection';
import LaptopServiceSection from '@/components/LaptopServiceSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import LocalFAQSection from '@/components/LocalFAQSection';
import MapSection from '@/components/MapSection';
import Footer from '@/components/Footer';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <WhyUsSection />
      <MobileServiceSection />
      <LaptopServiceSection />
      <TestimonialsSection />
      <LocalFAQSection />
      <MapSection />
      <Footer />
    </>
  );
}
