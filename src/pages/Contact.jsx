import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2
} from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { PRODUCTS } from '../data/products';
import InnerHeroBanner from '../components/InnerHeroBanner';
import { sendEnquiry } from '../utils/sendEnquiry';

export default function Contact({ preselectedProduct = null, setActivePage }) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    productInterest: preselectedProduct || PRODUCTS[0]?.name || 'Plain Plug Gauges',
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const phoneHref = `tel:${COMPANY_INFO.contact.phonePrimary.replace(/[^0-9+]/g, '')}`;
  const emailHref = `mailto:${COMPANY_INFO.contact.emailSales}`;

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Full name is required';
    if (!formData.company.trim()) errs.company = 'Company name is required';
    if (!formData.email.trim() || !formData.email.includes('@')) errs.email = 'Valid corporate email is required';
    if (!formData.phone.trim()) {
      errs.phone = 'Phone number is required';
    } else if (formData.phone.length !== 10) {
      errs.phone = 'Please enter a valid 10-digit number';
    }
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const valErrors = validate();
    if (Object.keys(valErrors).length > 0) {
      setErrors(valErrors);
      return;
    }
    setErrors({});
    setSubmitError('');
    setIsSubmitting(true);

    try {
      await sendEnquiry({
        source: 'Contact Form',
        product: formData.productInterest,
        name: formData.name.trim(),
        company: formData.company.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        message: formData.message.trim()
      });
      setSubmitted(true);
    } catch (err) {
      setSubmitError(err.message || 'Unable to send enquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      <InnerHeroBanner
        heading="Let's Discuss Your Gauges Measurement Requirements"
        description="Connect with experienced gauge suppliers in Kharadi, Pune for product enquiries, technical assistance, custom gauging requirements and business collaborations."
        bgImage="./images/workbench_inspection.webp"
        breadcrumbs={[
          { label: 'Home', pageId: 'home' },
          { label: 'Contact Us' }
        ]}
        setActivePage={setActivePage}
      />

      <section className="section section-white">
        <div className="container">
          <div className="contact-grid">
            {/* Left Column: Contact Details */}
            <div>
              <span className="section-tag">Get In Touch</span>
              <h2 className="section-title" style={{ marginBlockEnd: '10px' }}>
                Manufacturing Facility &amp; Sales Office
              </h2>
              <p style={{ marginBlockEnd: '28px', fontSize: '0.92rem' }}>
                Visit or reach Jupiter Gauges your local gauge suppliers in Kharadi, Pune open 8:00 AM to 8:00 PM (closed Thursday).
              </p>

              <div className="contact-cards-stack">
                <div className="contact-card">
                  <div className="contact-card-icon" aria-hidden="true">
                    <MapPin size={19} />
                  </div>
                  <div>
                    <h3 className="contact-card-title">Facility &amp; Works Address</h3>
                    <div className="contact-card-line">{COMPANY_INFO.contact.addressLine1}</div>
                    <div className="contact-card-sub">{COMPANY_INFO.contact.addressLine2}</div>
                    <div className="contact-card-sub">{COMPANY_INFO.contact.addressState}</div>
                  </div>
                </div>

                <div className="contact-card">
                  <div className="contact-card-icon" aria-hidden="true">
                    <Phone size={19} />
                  </div>
                  <div>
                    <h3 className="contact-card-title">Telephone &amp; WhatsApp Inquiries</h3>
                    <a href={phoneHref} className="contact-card-line tabular-nums" style={{ fontWeight: 600 }}>
                      Direct: {COMPANY_INFO.contact.phonePrimary}
                    </a>
                  </div>
                </div>

                <div className="contact-card">
                  <div className="contact-card-icon" aria-hidden="true">
                    <Mail size={19} />
                  </div>
                  <div>
                    <h3 className="contact-card-title">Mail Id</h3>
                    <a href={emailHref} className="contact-card-line">
                      {COMPANY_INFO.contact.emailSales}
                    </a>
                  </div>
                </div>

                <div className="contact-card">
                  <div className="contact-card-icon" aria-hidden="true">
                    <Clock size={19} />
                  </div>
                  <div>
                    <h3 className="contact-card-title">Operating Timings</h3>
                    <div className="contact-card-line">{COMPANY_INFO.contact.workingHours}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Enquiry Form */}
            <div className="panel-card">
              <h2 style={{ fontSize: '1.4rem', marginBlockEnd: '6px' }}>Submit Enquiry</h2>
              <p style={{ fontSize: '0.88rem', marginBlockEnd: '24px' }}>
                Share your specifications for a technical quotation.
              </p>

              {submitted ? (
                <div className="success-state">
                  <div className="success-icon-circle">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="success-title">Enquiry Submitted Successfully</h3>
                  <p className="success-desc" style={{ marginBlockEnd: 0 }}>
                    Thank you! Your enquiry has been sent successfully. Our team will review your specifications and contact you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-name">Contact Person Name *</label>
                      <input
                        id="contact-name"
                        type="text"
                        className={`form-input ${errors.name ? 'is-error' : ''}`}
                        placeholder="e.g. Suresh Patil"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                      {errors.name && <div className="form-error-msg">{errors.name}</div>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-company">Company / Manufacturing Unit *</label>
                      <input
                        id="contact-company"
                        type="text"
                        className={`form-input ${errors.company ? 'is-error' : ''}`}
                        placeholder="e.g. ABC Engineering Ltd."
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      />
                      {errors.company && <div className="form-error-msg">{errors.company}</div>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-email">Email Address *</label>
                      <input
                        id="contact-email"
                        type="email"
                        className={`form-input ${errors.email ? 'is-error' : ''}`}
                        placeholder="e.g. quality@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                      {errors.email && <div className="form-error-msg">{errors.email}</div>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="contact-phone">Phone / Mobile *</label>
                      <div className="phone-input-group">
                        <span className="phone-prefix">+91</span>
                        <input
                          id="contact-phone"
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

                    <div className="form-group form-span-full">
                      <label className="form-label" htmlFor="contact-product">Gauge Category of Interest</label>
                      <select
                        id="contact-product"
                        className="form-select"
                        value={formData.productInterest}
                        onChange={(e) => setFormData({ ...formData, productInterest: e.target.value })}
                      >
                        {PRODUCTS.map((p) => (
                          <option key={p.id} value={p.name}>{p.name}</option>
                        ))}
                        <option value="Custom Gauge / Tooling to Drawing">Custom Gauge / Tooling to Drawing</option>
                      </select>
                    </div>

                    <div className="form-group form-span-full">
                      <label className="form-label" htmlFor="contact-message">Application Notes / Message</label>
                      <textarea
                        id="contact-message"
                        className="form-textarea"
                        rows={4}
                        placeholder="Describe specific engineering tolerances, surface finish requirements, wear allowances, or delivery timeline..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      />
                    </div>
                  </div>

                  {submitError && (
                    <div className="form-submit-error" role="alert">
                      {submitError}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="btn btn-primary btn-block btn-lg"
                    style={{ marginBlockStart: '20px' }}
                    disabled={isSubmitting}
                  >
                    <Send size={16} aria-hidden="true" /> {isSubmitting ? 'Sending...' : 'Submit Technical Enquiry'}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Plant Location */}
          <div className="location-banner">
            <h3 style={{ fontSize: '1.25rem', marginBlockEnd: '16px' }}>
              Plant Geographic Location
            </h3>
            <div className="location-card location-card-map">
              <div className="location-map-wrap" style={{ borderBlockEnd: 'none' }}>
                <iframe
                  title="Jupiter Gauges location in Kharadi, Pune"
                  src="https://maps.google.com/maps?q=Jupiter%20Gauges%2C%20Sr.%20No.%2027%2C%20Behind%20Hotel%20Relax%2C%20Kharadi%2C%20Pune%20411014%2C%20Maharashtra%2C%20India&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="400"
                  style={{ border: 0, display: 'block' }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
