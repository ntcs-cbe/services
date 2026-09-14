/**
 * TECHPULSE™ CARE - MAIN JAVASCRIPT ENGINE
 * Handles:
 * - Dynamic scroll background cross-fade animation
 * - Section indicator tracking & smooth jumps
 * - Interactive Repair Cost Estimator calculation
 * - Booking modal opening/closing & pre-fills
 * - Form validation & toast alerts
 * - Header sticky transitions & mobile drawer
 */

document.addEventListener('DOMContentLoaded', () => {
  initBackgroundFadeOnScroll();
  initHeaderAndNavigation();
  initRepairCostEstimator();
  initBookingModal();
  initDeviceFilterPills();
  initMapControls();
  initQuickInquiryForm();
  initScrollReveal();
});

/* ==========================================================================
   1. DYNAMIC BACKGROUND CROSS-FADE ON SCROLL
   ========================================================================== */
function initBackgroundFadeOnScroll() {
  const sections = document.querySelectorAll('section[data-section], footer[data-section]');
  const bgSlides = document.querySelectorAll('.bg-slide');
  const indicatorDots = document.querySelectorAll('.indicator-dot');
  const navLinks = document.querySelectorAll('.nav-link');

  let currentActiveSectionId = 'hero';

  function activateSection(targetId) {
    if (targetId === currentActiveSectionId) return;
    currentActiveSectionId = targetId;

    // 1. Cross-fade Background Layer
    bgSlides.forEach(slide => {
      const slideTarget = slide.getAttribute('data-section-target');
      if (slideTarget === targetId) {
        slide.classList.add('is-active');
      } else {
        slide.classList.remove('is-active');
      }
    });

    // 2. Update Side Indicator Dots
    indicatorDots.forEach(dot => {
      const dotTarget = dot.getAttribute('data-target');
      if (dotTarget === targetId) {
        dot.classList.add('is-active');
      } else {
        dot.classList.remove('is-active');
      }
    });

    // 3. Update Header Nav Links
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === `#${targetId}`) {
        link.classList.add('is-active');
      } else {
        link.classList.remove('is-active');
      }
    });
  }

  // Use IntersectionObserver with multiple thresholds for smooth detection
  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -25% 0px',
    threshold: [0, 0.15, 0.35, 0.5, 0.75]
  };

  const sectionVisibilityMap = new Map();

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const sectionId = entry.target.getAttribute('data-section');
      sectionVisibilityMap.set(sectionId, entry.intersectionRatio);
    });

    // Find the section currently occupying the largest ratio in view
    let maxRatio = -1;
    let mostVisibleSection = currentActiveSectionId;

    sectionVisibilityMap.forEach((ratio, sectionId) => {
      if (ratio > maxRatio && ratio > 0.05) {
        maxRatio = ratio;
        mostVisibleSection = sectionId;
      }
    });

    if (mostVisibleSection && mostVisibleSection !== currentActiveSectionId) {
      activateSection(mostVisibleSection);
    }
  }, observerOptions);

  sections.forEach(sec => sectionObserver.observe(sec));

  // Fallback scroll position check for edge cases (e.g. fast scrolling to top or bottom)
  window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    // Near top
    if (scrollPosition < 120) {
      activateSection('hero');
      return;
    }

    // Near bottom
    if (scrollPosition + windowHeight >= documentHeight - 80) {
      activateSection('map');
      return;
    }
  }, { passive: true });

  // Click handler for side indicator dots
  indicatorDots.forEach(dot => {
    dot.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = dot.getAttribute('data-target');
      const targetElement = document.getElementById(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth' });
        activateSection(targetId);
      }
    });
  });
}

/* ==========================================================================
   2. HEADER, STICKY EFFECT & MOBILE DRAWER
   ========================================================================== */
function initHeaderAndNavigation() {
  const header = document.getElementById('siteHeader');
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  const backToTopBtn = document.getElementById('backToTopBtn');

  // Sticky header on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }, { passive: true });

  // Mobile menu toggle
  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('is-open');
      if (isOpen) {
        mobileDrawer.classList.remove('is-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      } else {
        mobileDrawer.classList.add('is-open');
        mobileToggle.setAttribute('aria-expanded', 'true');
      }
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Back to top smooth scroll
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* ==========================================================================
   3. INTERACTIVE REPAIR COST ESTIMATOR
   ========================================================================== */
function initRepairCostEstimator() {
  const toggleMobile = document.getElementById('toggleMobile');
  const toggleLaptop = document.getElementById('toggleLaptop');
  const brandSelect = document.getElementById('calcBrand');
  const issueSelect = document.getElementById('calcIssue');
  const speedInputs = document.querySelectorAll('input[name="serviceSpeed"]');

  const priceVal = document.getElementById('calcResultPrice');
  const timeVal = document.getElementById('calcResultTime');
  const warrantyVal = document.getElementById('calcResultWarranty');
  const bookEstimatedFixBtn = document.getElementById('bookEstimatedFixBtn');

  let currentCategory = 'mobile'; // 'mobile' or 'laptop'

  // Dynamic brand and issue lists
  const brandOptions = {
    mobile: [
      { val: 'apple', label: 'Apple (iPhone & iPad)' },
      { val: 'samsung', label: 'Samsung Galaxy Series' },
      { val: 'google', label: 'Google Pixel' },
      { val: 'oneplus', label: 'OnePlus' },
      { val: 'xiaomi', label: 'Xiaomi / Poco / Redmi' },
      { val: 'other', label: 'Other Android Device' }
    ],
    laptop: [
      { val: 'apple_mac', label: 'Apple MacBook (Air / Pro / M-Series)' },
      { val: 'dell', label: 'Dell (XPS / Inspiron / Alienware)' },
      { val: 'lenovo', label: 'Lenovo (ThinkPad / Legion / Yoga)' },
      { val: 'hp', label: 'HP (Spectre / Envy / Omen)' },
      { val: 'asus', label: 'ASUS (ROG / ZenBook / TUF)' },
      { val: 'acer', label: 'Acer / MSI / Razer' },
      { val: 'other_laptop', label: 'Other Laptop Brand' }
    ]
  };

  const issueOptions = {
    mobile: [
      { val: 'screen', label: 'Cracked Screen / OLED Display' },
      { val: 'battery', label: 'Degraded Battery / Fast Draining' },
      { val: 'water', label: 'Liquid Spill / Water Damage Recovery' },
      { val: 'charging', label: 'Charging Port / Broken USB-C' },
      { val: 'motherboard', label: 'Dead Motherboard / Logic Board IC' },
      { val: 'camera', label: 'Camera Lens / Sensor / Face ID' }
    ],
    laptop: [
      { val: 'screen', label: 'Broken Display / Retina Screen Replacement' },
      { val: 'motherboard', label: 'Logic Board Micro-Soldering / No Power' },
      { val: 'thermal', label: 'Overheating Fan Overhaul & Repasting' },
      { val: 'water', label: 'Liquid / Coffee Spill Decontamination' },
      { val: 'storage', label: 'NVMe SSD & DDR5 RAM Speed Upgrade' },
      { val: 'keyboard', label: 'Sticky Keyboard / Trackpad Replacement' },
      { val: 'battery', label: 'Swollen Battery / Service Recommended' },
      { val: 'hinge', label: 'Broken Hinge & Chassis Reconstruction' }
    ]
  };

  // Pricing Matrix Model
  const priceDatabase = {
    mobile: {
      screen: { base: [69, 129], time: '25 - 35 Mins', warranty: '90-Day Guarantee' },
      battery: { base: [39, 69], time: '20 Mins', warranty: '1-Year Battery Health' },
      water: { base: [49, 89], time: '2 - 4 Hours', warranty: '85% Revival Rate' },
      charging: { base: [35, 59], time: '30 Mins', warranty: '90-Day Guarantee' },
      motherboard: { base: [79, 149], time: '24 - 48 Hours', warranty: '90-Day Guarantee' },
      camera: { base: [45, 85], time: '35 Mins', warranty: '90-Day Guarantee' }
    },
    laptop: {
      screen: { base: [89, 189], time: 'Same Day (2 - 4 Hrs)', warranty: '90-Day Guarantee' },
      motherboard: { base: [99, 219], time: '24 - 48 Hours', warranty: '90-Day Guarantee' },
      thermal: { base: [45, 75], time: '45 Mins', warranty: '60-Day Guarantee' },
      water: { base: [69, 149], time: 'Same Day', warranty: 'Ultrasonic De-ox' },
      storage: { base: [55, 135], time: '1 - 2 Hours', warranty: '3-Year SSD Warranty' },
      keyboard: { base: [59, 119], time: 'Same Day', warranty: '90-Day Guarantee' },
      battery: { base: [65, 125], time: '45 Mins', warranty: '1-Year Warranty' },
      hinge: { base: [49, 89], time: 'Same Day', warranty: 'Reinforced Metal' }
    }
  };

  function updateDropdownOptions() {
    // Populate Brands
    brandSelect.innerHTML = '';
    brandOptions[currentCategory].forEach(item => {
      const opt = document.createElement('option');
      opt.value = item.val;
      opt.textContent = item.label;
      brandSelect.appendChild(opt);
    });

    // Populate Issues
    issueSelect.innerHTML = '';
    issueOptions[currentCategory].forEach(item => {
      const opt = document.createElement('option');
      opt.value = item.val;
      opt.textContent = item.label;
      issueSelect.appendChild(opt);
    });
  }

  function recalculateEstimate() {
    const issueKey = issueSelect.value;
    const isPriority = document.querySelector('input[name="serviceSpeed"]:checked')?.value === 'priority';

    const categoryData = priceDatabase[currentCategory];
    const itemData = categoryData[issueKey] || {
      base: [59, 109],
      time: 'Same Day',
      warranty: '90-Day Guarantee'
    };

    let [minPrice, maxPrice] = itemData.base;
    let timeString = itemData.time;

    // Brand weighting
    if (brandSelect.value.includes('apple')) {
      minPrice += 15;
      maxPrice += 25;
    }

    if (isPriority) {
      minPrice += 20;
      maxPrice += 25;
      timeString = '⚡ Priority Express (Under 30 Mins)';
    }

    if (priceVal) priceVal.textContent = `${minPrice} - ${maxPrice}`;
    if (timeVal) timeVal.textContent = timeString;
    if (warrantyVal) warrantyVal.textContent = itemData.warranty;
  }

  // Device Toggle Listeners
  if (toggleMobile && toggleLaptop) {
    toggleMobile.addEventListener('click', () => {
      if (currentCategory === 'mobile') return;
      currentCategory = 'mobile';
      toggleMobile.classList.add('is-active');
      toggleLaptop.classList.remove('is-active');
      updateDropdownOptions();
      recalculateEstimate();
    });

    toggleLaptop.addEventListener('click', () => {
      if (currentCategory === 'laptop') return;
      currentCategory = 'laptop';
      toggleLaptop.classList.add('is-active');
      toggleMobile.classList.remove('is-active');
      updateDropdownOptions();
      recalculateEstimate();
    });
  }

  brandSelect?.addEventListener('change', recalculateEstimate);
  issueSelect?.addEventListener('change', recalculateEstimate);
  speedInputs.forEach(input => input.addEventListener('change', recalculateEstimate));

  // "Book This Fix Now" from estimator: prefill modal and open
  if (bookEstimatedFixBtn) {
    bookEstimatedFixBtn.addEventListener('click', () => {
      const categoryLabel = currentCategory === 'mobile' ? 'Mobile' : 'Laptop';
      const brandText = brandSelect.options[brandSelect.selectedIndex]?.text || '';
      const issueText = issueSelect.options[issueSelect.selectedIndex]?.text || '';

      openBookingModalWithDetails({
        category: categoryLabel,
        brand: brandText,
        issue: issueText
      });
    });
  }

  // Initial calculation
  updateDropdownOptions();
  recalculateEstimate();
}

/* ==========================================================================
   4. BOOKING MODAL & PRE-FILL ACTIONS
   ========================================================================== */
function initBookingModal() {
  const modal = document.getElementById('bookingModal');
  const openModalBtn = document.getElementById('openBookingModalBtn');
  const heroBookBtn = document.getElementById('heroBookBtn');
  const mobileBookBtn = document.getElementById('mobileBookBtn');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const bookingForm = document.getElementById('bookingForm');

  // Quick book buttons on service cards
  const quickTriggers = document.querySelectorAll('.quick-book-trigger');

  function openModal() {
    if (!modal) return;
    modal.classList.add('is-visible');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Set default date to tomorrow
    const dateInput = document.getElementById('modalPreferredDate');
    if (dateInput && !dateInput.value) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      dateInput.value = tomorrow.toISOString().split('T')[0];
    }
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-visible');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  openModalBtn?.addEventListener('click', openModal);
  heroBookBtn?.addEventListener('click', openModal);
  mobileBookBtn?.addEventListener('click', openModal);
  closeModalBtn?.addEventListener('click', closeModal);

  // Close when clicking outside modal card
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal?.classList.contains('is-visible')) {
      closeModal();
    }
  });

  // Quick book trigger handler
  quickTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
      const service = btn.getAttribute('data-service') || '';
      const device = btn.getAttribute('data-device') || 'Mobile';

      openBookingModalWithDetails({
        category: device,
        brand: '',
        issue: service
      });
    });
  });

  // Handle Form Submission
  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const submitBtn = document.getElementById('submitBookingBtn');
    const originalText = submitBtn.innerHTML;

    submitBtn.innerHTML = '<span>Reserving Bench...</span>';
    submitBtn.disabled = true;

    const customerName = document.getElementById('modalCustomerName')?.value || 'Valued Customer';
    const deviceCategory = document.getElementById('modalDeviceCategory')?.value || 'Device';

    setTimeout(() => {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
      closeModal();
      bookingForm.reset();

      showToast(`Priority repair slot confirmed for ${customerName}! Our master technician is assigned.`);
    }, 600);
  });
}

function openBookingModalWithDetails({ category, brand, issue }) {
  const modal = document.getElementById('bookingModal');
  const catSelect = document.getElementById('modalDeviceCategory');
  const brandInput = document.getElementById('modalDeviceBrand');
  const issueInput = document.getElementById('modalIssueDescription');

  if (catSelect && category) catSelect.value = category;
  if (brandInput && brand) brandInput.value = brand;
  if (issueInput && issue) issueInput.value = issue;

  if (modal) {
    modal.classList.add('is-visible');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
}

/* ==========================================================================
   5. DEVICE FILTER PILLS (Mobile Service Section)
   ========================================================================== */
function initDeviceFilterPills() {
  const pills = document.querySelectorAll('.device-pill-bar .pill-btn');
  const cards = document.querySelectorAll('.services-grid .service-card');

  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('is-active'));
      pill.classList.add('is-active');

      const filter = pill.getAttribute('data-filter');

      cards.forEach(card => {
        const categories = card.getAttribute('data-category') || '';
        if (filter === 'all' || categories.includes(filter)) {
          card.style.display = 'flex';
          card.style.opacity = '1';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   6. MAP INTERACTIVE CONTROLS
   ========================================================================== */
function initMapControls() {
  const zoomIn = document.getElementById('mapZoomIn');
  const zoomOut = document.getElementById('mapZoomOut');
  const roadsGrid = document.querySelector('.map-roads-grid');

  let currentScale = 1;

  zoomIn?.addEventListener('click', () => {
    if (currentScale < 1.4) {
      currentScale += 0.15;
      if (roadsGrid) roadsGrid.style.transform = `scale(${currentScale})`;
      showToast(`Map Zoom: ${Math.round(currentScale * 100)}%`);
    }
  });

  zoomOut?.addEventListener('click', () => {
    if (currentScale > 0.8) {
      currentScale -= 0.15;
      if (roadsGrid) roadsGrid.style.transform = `scale(${currentScale})`;
      showToast(`Map Zoom: ${Math.round(currentScale * 100)}%`);
    }
  });
}

/* ==========================================================================
   7. QUICK INQUIRY FORM & TOAST NOTIFICATION
   ========================================================================== */
function initQuickInquiryForm() {
  const form = document.getElementById('quickInquiryForm');

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('inquiryName')?.value || 'there';
    const phone = document.getElementById('inquiryPhone')?.value || '';

    showToast(`Thank you ${name}! Technician call scheduled for ${phone}.`);
    form.reset();
  });
}

function showToast(message) {
  const toast = document.getElementById('toastNotification');
  const toastMsg = document.getElementById('toastMessage');

  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.add('is-visible');

  setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 4000);
}

/* ==========================================================================
   8. SCROLL CONTENT REVEAL ANIMATIONS
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal');
  if (!revealElements.length) return;

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    root: null,
    rootMargin: '0px 0px -40px 0px',
    threshold: 0.12
  });

  revealElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 40 && rect.bottom > 0) {
      el.classList.add('is-revealed');
    } else {
      revealObserver.observe(el);
    }
  });
}
