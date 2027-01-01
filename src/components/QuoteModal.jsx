import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  X,
  CheckCircle,
  Send
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { sendEnquiry } from '../utils/sendEnquiry';

export default function QuoteModal({ isOpen, onClose, preselectedProduct = null }) {
  const dialogRef = useRef(null);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    message: ''
  });

  const [productChoice, setProductChoice] = useState('');
  const activeProduct = productChoice || preselectedProduct || PRODUCTS[0]?.name || '';

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const resetForm = useCallback(() => {
    setFormData({
      name: '',
      company: '',
      phone: '',
      email: '',
      message: ''
    });
    setProductChoice('');
    setErrors({});
    setSubmitError('');
    setIsSubmitting(false);
    setSubmitted(false);
  }, []);

  const handleModalClose = useCallback(() => {
    resetForm();
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    onClose();
  }, [resetForm, onClose]);

  // Open/close native modal <dialog> in sync with isOpen
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  // Fallback light-dismiss for browsers without closedby="any"
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    const onPointerDown = (e) => {
      pressedOutside = isOutside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && isOutside(e)) {
        handleModalClose();
      }
      pressedOutside = false;
    };

    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
      dialog.removeEventListener('pointerdown', onPointerDown);
      dialog.removeEventListener('pointerup', onPointerUp);
    };
  }, [handleModalClose]);

  // Auto-close after successful submission
  useEffect(() => {
    if (!submitted) return;
    const timer = setTimeout(() => {
      handleModalClose();
    }, 2600);
    return () => clearTimeout(timer);
  }, [submitted, handleModalClose]);

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Full name is required';
    if (!formData.company.trim()) errs.company = 'Company name is required';
    if (!formData.phone.trim()) {
      errs.phone = 'Phone number is required';
    } else if (formData.phone.length !== 10) {
      errs.phone = 'Please enter a valid 10-digit number';
    }
    if (formData.email.trim() && !formData.email.includes('@')) errs.email = 'Valid email address is required';
    if (!formData.message.trim()) errs.message = 'Your message is required';
    if (!activeProduct) errs.product = 'Please select a gauge type';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitError('');
    setIsSubmitting(true);

    try {
      await sendEnquiry({
        source: 'Quick Quote Modal',
        product: activeProduct,
        name: formData.name.trim(),
        company: formData.company.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        message: formData.message.trim()
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message || 'Unable to send quotation request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="quote-dialog"
      aria-labelledby="quote-modal-title"
      onCancel={(e) => {
        e.preventDefault();
        handleModalClose();
      }}
      {...{ closedby: 'any' }}
    >
      <div className="modal-header">
        <div>
          <h2 id="quote-modal-title" className="modal-title">
            Request a Technical Quotation
          </h2>
        </div>
        <button
          type="button"
          onClick={handleModalClose}
          className="modal-close-btn"
          aria-label="Close modal"
        >
          <X size={18} />
        </button>
      </div>

      <div className="modal-body">
        {submitted ? (
          <div className="success-state">
            <div className="success-icon-circle">
              <CheckCircle size={32} />
            </div>
            <h2 className="success-title">Quotation Request Sent Successfully</h2>
            <p className="success-desc">
              Thank you! Your quotation request has been sent successfully. Our technical team will review your specifications and contact you shortly.
            </p>
            <button
              type="button"
              onClick={handleModalClose}
              className="btn btn-primary btn-sm"
              style={{ minInlineSize: '128px' }}
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="form-grid-2">
              <div className="form-group form-span-full">
                <label className="form-label" htmlFor="modal-product">Select Gauge Type *</label>
                <select
                  id="modal-product"
                  className={`form-select ${errors.product ? 'is-error' : ''}`}
                  value={activeProduct}
                  onChange={(e) => setProductChoice(e.target.value)}
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.name}>{p.name}</option>
                  ))}
                  <option value="Custom Gauge / Non-Standard Tooling">Custom Gauge / Non-Standard Tooling</option>
                </select>
                {errors.product && <div className="form-error-msg">{errors.product}</div>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="modal-name">Full Name *</label>
                <input
                  id="modal-name"
                  type="text"
                  autoFocus
                  className={`form-input ${errors.name ? 'is-error' : ''}`}
                  placeholder="e.g. Rajesh Sharma"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                {errors.name && <div className="form-error-msg">{errors.name}</div>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="modal-company">Company / Manufacturing Unit *</label>
                <input
                  id="modal-company"
                  type="text"
                  className={`form-input ${errors.company ? 'is-error' : ''}`}
                  placeholder="e.g. ABC Engineering Ltd."
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                />
                {errors.company && <div className="form-error-msg">{errors.company}</div>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="modal-phone">Phone / WhatsApp *</label>
                <div className="phone-input-group">
                  <span className="phone-prefix">+91</span>
                  <input
                    id="modal-phone"
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    maxLength={10}
                    className={`form-input ${errors.phone ? 'is-error' : ''}`}
                    placeholder="98XXX XXXXX"
                    value={formData.phone}
                    onChange={(e) => {
                      const numeric = e.target.value.replace(/\D/g, '').slice(0, 10);
                      setFormData({ ...formData, phone: numeric });
                    }}
                  />
                </div>
                {errors.phone && <div className="form-error-msg">{errors.phone}</div>}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="modal-email">Email Address</label>
                <input
                  id="modal-email"
                  type="email"
                  className={`form-input ${errors.email ? 'is-error' : ''}`}
                  placeholder="e.g. purchase@company.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
                {errors.email && <div className="form-error-msg">{errors.email}</div>}
              </div>

              <div className="form-group form-span-full">
                <label className="form-label" htmlFor="modal-message">Your Message *</label>
                <textarea
                  id="modal-message"
                  className={`form-textarea ${errors.message ? 'is-error' : ''}`}
                  rows={3}
                  placeholder="Enter your requirements, dimensions, quantities, or specific questions..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
                {errors.message && <div className="form-error-msg">{errors.message}</div>}
              </div>
            </div>

            {submitError && (
              <div className="form-submit-error" role="alert">
                {submitError}
              </div>
            )}

            <div className="form-footer-bar">
              <div className="btn-group">
                <button type="button" onClick={handleModalClose} className="btn btn-outline-grey btn-sm" disabled={isSubmitting}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary btn-sm" disabled={isSubmitting}>
                  <Send size={14} aria-hidden="true" /> {isSubmitting ? 'Sending...' : 'Submit RFQ'}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
