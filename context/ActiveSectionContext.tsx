'use client';

import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

export interface BookingModalData {
  category?: string;
  brand?: string;
  issue?: string;
}

interface ActiveSectionContextType {
  activeSection: string;
  setActiveSection: (sectionId: string) => void;
  scrollToSection: (sectionId: string) => void;
  isModalOpen: boolean;
  modalData: BookingModalData;
  openBookingModal: (data?: BookingModalData) => void;
  closeBookingModal: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const ActiveSectionContext = createContext<ActiveSectionContextType | undefined>(undefined);

export function ActiveSectionProvider({ children }: { children: ReactNode }) {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [modalData, setModalData] = useState<BookingModalData>({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 4000);
  }, []);

  const openBookingModal = useCallback((data?: BookingModalData) => {
    if (data) setModalData(data);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  }, []);

  const closeBookingModal = useCallback(() => {
    setIsModalOpen(false);
    document.body.style.overflow = '';
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  }, []);

  // IntersectionObserver for active section detection
  useEffect(() => {
    const sections = document.querySelectorAll('section[data-section], footer[data-section]');
    if (!sections.length) return;

    const visibilityMap = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.getAttribute('data-section');
          if (id) {
            visibilityMap.set(id, entry.intersectionRatio);
          }
        });

        let maxRatio = -1;
        let mostVisible = activeSection;

        visibilityMap.forEach((ratio, id) => {
          if (ratio > maxRatio && ratio > 0.05) {
            maxRatio = ratio;
            mostVisible = id;
          }
        });

        if (mostVisible && mostVisible !== activeSection) {
          setActiveSection(mostVisible);
        }
      },
      {
        root: null,
        rootMargin: '-20% 0px -25% 0px',
        threshold: [0, 0.15, 0.35, 0.5, 0.75]
      }
    );

    sections.forEach((sec) => observer.observe(sec));

    const handleScroll = () => {
      const scrollPos = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (scrollPos < 100) {
        setActiveSection('hero');
      } else if (scrollPos + windowHeight >= docHeight - 80) {
        setActiveSection('map');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [activeSection]);

  // IntersectionObserver for Scroll Content Reveal Animation
  useEffect(() => {
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
    if (!revealElements.length) return;

    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      revealElements.forEach((el) => el.classList.add('is-revealed'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        rootMargin: '0px 0px -40px 0px',
        threshold: 0.12,
      }
    );

    revealElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight - 50) {
        el.classList.add('is-revealed');
      } else {
        revealObserver.observe(el);
      }
    });

    return () => {
      revealObserver.disconnect();
    };
  }, []);

  return (
    <ActiveSectionContext.Provider
      value={{
        activeSection,
        setActiveSection,
        scrollToSection,
        isModalOpen,
        modalData,
        openBookingModal,
        closeBookingModal,
        toastMessage,
        showToast
      }}
    >
      {children}
    </ActiveSectionContext.Provider>
  );
}

export function useActiveSection() {
  const context = useContext(ActiveSectionContext);
  if (!context) {
    throw new Error('useActiveSection must be used within an ActiveSectionProvider');
  }
  return context;
}
