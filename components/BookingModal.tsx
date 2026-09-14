'use client';

import React, { useState, useEffect } from 'react';
import { useActiveSection } from '@/context/ActiveSectionContext';

export default function BookingModal() {
  const { isModalOpen, modalData, closeBookingModal, showToast } = useActiveSection();

  const [deviceCategory, setDeviceCategory] = useState('Mobile');
  const [deviceBrand, setDeviceBrand] = useState('');
  const [issueDescription, setIssueDescription] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('Afternoon');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync incoming pre-fill data
  useEffect(() => {
    if (modalData.category) setDeviceCategory(modalData.category);
    if (modalData.brand) setDeviceBrand(modalData.brand);
    if (modalData.issue) setIssueDescription(modalData.issue);

    // Set default date to tomorrow
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setPreferredDate(tomorrow.toISOString().split('T')[0]);
  }, [modalData, isModalOpen]);

  // Handle Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isModalOpen) {
        closeBookingModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, closeBookingModal]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      closeBookingModal();
      showToast(`Priority repair slot confirmed for ${customerName || 'Valued Customer'}! Our master technician is assigned.`);
      setCustomerName('');
      setCustomerPhone('');
      setDeviceBrand('');
      setIssueDescription('');
    }, 600);
  };

  return (
    <div
      className={`modal-backdrop ${isModalOpen ? 'is-visible' : ''}`}
      role="dialog"
      aria-labelledby="modalTitle"
      aria-hidden={!isModalOpen}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeBookingModal();
      }}
    >
      <div className="modal-card glass-card">
        <button
          type="button"
          className="modal-close-btn"
          aria-label="Close modal"
          onClick={closeBookingModal}
        >
          ×
        </button>

        <div className="modal-header">
          <span className="modal-tag">SCHEDULE YOUR FIX</span>
          <h3 className="modal-title" id="modalTitle">Book Priority Repair Slot</h3>
          <p className="modal-subtitle">Reserve a technician bench for zero wait time upon your arrival.</p>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="modalDeviceCategory">Device Category</label>
              <select
                className="form-select"
                id="modalDeviceCategory"
                value={deviceCategory}
                onChange={(e) => setDeviceCategory(e.target.value)}
                required
              >
                <option value="Mobile">Mobile / Smartphone</option>
                <option value="Laptop">Laptop / MacBook</option>
                <option value="Tablet">iPad / Tablet</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="modalDeviceBrand">Brand &amp; Model</label>
              <input
                type="text"
                className="input-field"
                id="modalDeviceBrand"
                placeholder="e.g. iPhone 14 Pro or Dell XPS 15"
                value={deviceBrand}
                onChange={(e) => setDeviceBrand(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="modalIssueDescription">Issue / Service Required</label>
            <input
              type="text"
              className="input-field"
              id="modalIssueDescription"
              placeholder="e.g. Shattered screen, won't charge, water spilled"
              value={issueDescription}
              onChange={(e) => setIssueDescription(e.target.value)}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="modalCustomerName">Your Full Name</label>
              <input
                type="text"
                className="input-field"
                id="modalCustomerName"
                placeholder="Full Name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="modalCustomerPhone">Phone Number (SMS Alert)</label>
              <input
                type="tel"
                className="input-field"
                id="modalCustomerPhone"
                placeholder="(555) 000-0000"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="modalPreferredDate">Preferred Date</label>
              <input
                type="date"
                className="input-field"
                id="modalPreferredDate"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="modalPreferredTime">Preferred Time Slot</label>
              <select
                className="form-select"
                id="modalPreferredTime"
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                required
              >
                <option value="Morning">Morning (8:00 AM - 12:00 PM)</option>
                <option value="Afternoon">Afternoon (12:00 PM - 4:00 PM)</option>
                <option value="Evening">Evening (4:00 PM - 8:00 PM)</option>
              </select>
            </div>
          </div>

          <div className="modal-form-actions">
            <button
              type="submit"
              className="btn btn-primary btn-block btn-lg"
              disabled={isSubmitting}
            >
              <span>{isSubmitting ? 'Reserving Bench...' : 'Confirm Priority Booking'}</span>
              {!isSubmitting && (
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </button>
            <p className="modal-security-note">
              🔒 Free diagnostic included. No payment needed until repair is completed.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
