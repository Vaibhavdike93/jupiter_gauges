import React, { useState } from 'react';
import {
  FileText,
  Send,
  CheckCircle2,
  Clock,
  ShieldCheck,
  MessageSquare,
  Upload,
  Download
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { COMPANY_INFO } from '../data/company';
import InnerHeroBanner from '../components/InnerHeroBanner';
import { sendEnquiry } from '../utils/sendEnquiry';

export default function Quote({ setActivePage }) {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    product: PRODUCTS[0]?.name || 'Plain Plug Gauges',
    toleranceClass: 'Class XX (±0.001mm)',
    nominalSize: '',
    quantity: '1',
    standardsConformity: 'IS 3455 / ISO 1502',
    deliveryUrgency: 'Standard (1-2 Weeks)',
    notes: '',
    fileName: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState('');
  const [drawingFile, setDrawingFile] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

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
      const result = await sendEnquiry(
        {
          source: 'RFQ Page',
          product: formData.product,
          name: formData.name.trim(),
          company: formData.company.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          toleranceClass: formData.toleranceClass,
          nominalSize: formData.nominalSize.trim(),
          quantity: formData.quantity,
          message: formData.notes.trim()
        },
        drawingFile
      );
      setReferenceId(result.referenceId || '');
      setSubmitted(true);
      window.scrollTo({ top: 320, behavior: 'smooth' });
    } catch (err) {
      setSubmitError(err.message || 'Unable to submit RFQ. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDownloadTransmittal = () => {
    const slipText = `=====================================================
JUPITER GAUGES - FORMAL RFQ TRANSMITTAL
Reference: ${referenceId}
Date: ${new Date().toLocaleDateString()}
=====================================================

CLIENT DETAILS:
- Contact Person: ${formData.name}
- Organisation: ${formData.company}
- Email: ${formData.email}
- Phone: ${formData.phone}

GAUGE SPECIFICATIONS:
- Primary Product: ${formData.product}
- Nominal Size / Dim: ${formData.nominalSize || 'As per engineering drawing'}
- Tolerance Class: ${formData.toleranceClass}
- Governing Standard: ${formData.standardsConformity}
- Required Quantity: ${formData.quantity} Units
- Delivery Requirement: ${formData.deliveryUrgency}
- Drawing / File Attached: ${formData.fileName || 'Attached under separate transmittal'}
- Special Technical Notes: ${formData.notes || 'Standard manufacturing tolerance applies'}

DISPATCH & CERTIFICATION DESK:
Jupiter Gauges Works - Kharadi, Pune, Maharashtra
Sales Desk: ${COMPANY_INFO.contact.emailSales} | ${COMPANY_INFO.contact.phonePrimary}
=====================================================`;

    const blob = new Blob([slipText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${referenceId}-JupiterGauges-RFQ.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(
      `Hello Jupiter Gauges,\nI have submitted a formal RFQ:\n` +
      `Product: ${formData.product}\n` +
      `Size/Tol: ${formData.nominalSize || 'As per drawing'} (${formData.toleranceClass})\n` +
      `Qty: ${formData.quantity}\n` +
      `Company: ${formData.company}\n` +
      `Contact: ${formData.name} (${formData.phone})`
    );
    window.open(`https://wa.me/${COMPANY_INFO.contact.whatsappNumber.replace(/[^0-9]/g, '')}?text=${msg}`, '_blank');
  };

  return (
    <div>
      <InnerHeroBanner
        heading="Get the Right Gauging Solution for Your Requirements"
        description="Share your product specifications and measurement requirements. Our team will help you with suitable precision gauging solutions."
        bgImage="./images/master_setting_rings.webp"
        breadcrumbs={[
          { label: 'Home', pageId: 'home' },
          { label: 'Enquire Now' }
        ]}
        setActivePage={setActivePage}
      />

      <section className="section section-white">
        <div className="container">
          <div className="quote-grid">
            {/* RFQ Form */}
            <div className="panel-card">
              {submitted ? (
                <div className="success-state">
                  <div className="success-icon-circle">
                    <CheckCircle2 size={34} />
                  </div>

                  <span className="badge badge-success" style={{ marginBlockEnd: '14px' }}>
                    RFQ Registered: {referenceId}
                  </span>

                  <h3 className="success-title">Quotation Request Transmitted</h3>

                  <p className="success-desc">
                    Thank you, <strong>{formData.name}</strong>. Our metrology engineering team at Jupiter Gauges has received your requirements for <strong>{formData.product}</strong> and will prepare an official commercial quotation within 4–6 business hours.
                  </p>

                  <div className="btn-group" style={{ justifyContent: 'center' }}>
                    <button
                      type="button"
                      onClick={handleDownloadTransmittal}
                      className="btn btn-secondary btn-sm"
                    >
                      <Download size={14} aria-hidden="true" /> Download RFQ Slip (.txt)
                    </button>
                    <button
                      type="button"
                      onClick={handleWhatsApp}
                      className="btn btn-primary btn-sm"
                    >
                      <MessageSquare size={14} aria-hidden="true" /> Speed Track on WhatsApp
                    </button>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="btn btn-outline-grey btn-sm"
                    >
                      Submit Another Item
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div style={{ marginBlockEnd: '24px' }}>
                    <span className="badge badge-neutral" style={{ marginBlockEnd: '10px' }}>
                      Commercial &amp; Technical Quotation
                    </span>
                    <h2 style={{ fontSize: '1.4rem', marginBlockEnd: '6px' }}>
                      Engineering Specification Sheet
                    </h2>
                    <p style={{ fontSize: '0.87rem' }}>
                      Provide target dimensions, pitch diameters, or attach CAD blueprints (.dwg, .dxf, .pdf) for drawing feasibility.
                    </p>
                  </div>

                  <div className="form-grid-2">
                    <div className="form-group">
                      <label className="form-label" htmlFor="rfq-name">Contact Person Name *</label>
                      <input
                        id="rfq-name"
                        type="text"
                        className={`form-input ${errors.name ? 'is-error' : ''}`}
                        placeholder="e.g. Rajesh Sharma"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      />
                      {errors.name && <span className="form-error-msg">{errors.name}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="rfq-company">Company / Plant Name *</label>
                      <input
                        id="rfq-company"
                        type="text"
                        className={`form-input ${errors.company ? 'is-error' : ''}`}
                        placeholder="e.g. Bharat Auto Components Ltd."
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      />
                      {errors.company && <span className="form-error-msg">{errors.company}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="rfq-email">Corporate Email ID *</label>
                      <input
                        id="rfq-email"
                        type="email"
                        className={`form-input ${errors.email ? 'is-error' : ''}`}
                        placeholder="purchase@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                      {errors.email && <span className="form-error-msg">{errors.email}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="rfq-phone">Mobile / WhatsApp Number *</label>
                      <div className="phone-input-group">
                        <span className="phone-prefix">+91</span>
                        <input
                          id="rfq-phone"
                          type="tel"
                          inputMode="numeric"
                          maxLength={10}
                          className={`form-input ${errors.phone ? 'is-error' : ''}`}
                          placeholder="10-digit number"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '').slice(0, 10) })}
                        />
                      </div>
                      {errors.phone && <span className="form-error-msg">{errors.phone}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="rfq-product">Gauge Type / Product Category</label>
                      <select
                        id="rfq-product"
                        className="form-select"
                        value={formData.product}
                        onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                      >
                        {PRODUCTS.map((prod) => (
                          <option key={prod.id} value={prod.name}>
                            {prod.name}
                          </option>
                        ))}
                        <option value="Custom Gauge / Non-Standard Tooling">
                          Custom Limit Gauge to Drawing
                        </option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="rfq-tolerance">Tolerance Class / Grade</label>
                      <select
                        id="rfq-tolerance"
                        className="form-select"
                        value={formData.toleranceClass}
                        onChange={(e) => setFormData({ ...formData, toleranceClass: e.target.value })}
                      >
                        <option value="Class XX (±0.001mm)">Class XX (Ultra-Precision ±0.001mm)</option>
                        <option value="Class X (±0.0015mm)">Class X (Precision Metrology ±0.0015mm)</option>
                        <option value="Class Y (±0.002mm)">Class Y (Standard Shopfloor ±0.002mm)</option>
                        <option value="ISO 6H / 6g Thread Limits">ISO 6H / 6g Thread Fit Limits</option>
                        <option value="H7 / g6 Limit Fit Standards">ISO H7 / g6 Cylindrical Fit Standards</option>
                        <option value="Grade 0 Calibration Standards">Grade 0 Metrology Room Standards</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="rfq-size">Nominal Size / Dimension Range</label>
                      <input
                        id="rfq-size"
                        type="text"
                        className="form-input"
                        placeholder="e.g. Ø25.000 mm, M12x1.5-6H"
                        value={formData.nominalSize}
                        onChange={(e) => setFormData({ ...formData, nominalSize: e.target.value })}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="rfq-qty">Required Quantity (Sets/Pcs)</label>
                      <input
                        id="rfq-qty"
                        type="number"
                        min="1"
                        className="form-input tabular-nums"
                        placeholder="1"
                        value={formData.quantity}
                        onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      />
                    </div>

                    <div className="form-group form-span-full">
                      <label className="form-label">Engineering Drawing / CAD Blueprint (Optional)</label>
                      <div className="upload-zone">
                        <Upload
                          size={22}
                          color="var(--color-corporate-grey)"
                          style={{ margin: '0 auto 8px', display: 'block' }}
                          aria-hidden="true"
                        />
                        <div style={{ fontSize: '0.84rem', color: 'var(--color-heading)', fontWeight: 600, marginBlockEnd: '4px' }}>
                          {formData.fileName || 'Upload Drawing File (.pdf, .dwg, .dxf, .step, .png)'}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-corporate-grey)' }}>
                          Max file size: 15 MB. All drawing transfers protected under NDA.
                        </div>
                        <input
                          type="file"
                          id="quote-file-input"
                          style={{ display: 'none' }}
                          onChange={(e) => {
                            if (e.target.files && e.target.files[0]) {
                              setDrawingFile(e.target.files[0]);
                              setFormData({ ...formData, fileName: e.target.files[0].name });
                            }
                          }}
                        />
                        <label
                          htmlFor="quote-file-input"
                          className="btn btn-outline-grey btn-sm"
                          style={{ marginBlockStart: '12px', cursor: 'pointer' }}
                        >
                          Choose File
                        </label>
                      </div>
                    </div>

                    <div className="form-group form-span-full">
                      <label className="form-label" htmlFor="rfq-notes">Technical Requirements / Custom Specifications</label>
                      <textarea
                        id="rfq-notes"
                        rows={3}
                        className="form-textarea"
                        placeholder="Include wear allowance, carbide tip requirements, special pitches, depth steps, or calibration certificate preferences..."
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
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
                    style={{ marginBlockStart: '22px' }}
                    disabled={isSubmitting}
                  >
                    <Send size={16} aria-hidden="true" /> {isSubmitting ? 'Sending...' : 'Submit Request for Quotation (RFQ)'}
                  </button>
                </form>
              )}
            </div>

            {/* Guidelines Sidebar */}
            <aside style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="panel-card-alt">
                <h3 style={{ fontSize: '1.12rem', marginBlockEnd: '4px' }}>
                  Jupiter Gauges Quotation Guidelines
                </h3>
                <ul className="guidelines-list">
                  <li className="guidelines-item">
                    <Clock size={16} aria-hidden="true" />
                    <span><strong>Rapid Turnaround:</strong> Standard catalogue items quoted in 4 business hours. Custom drawings evaluated within 24 hours.</span>
                  </li>
                  <li className="guidelines-item">
                    <ShieldCheck size={16} aria-hidden="true" />
                    <span><strong>100% Traceability:</strong> Every gauge accompanied by an individual inspection report traceable to NPL standards.</span>
                  </li>
                  <li className="guidelines-item">
                    <FileText size={16} aria-hidden="true" />
                    <span><strong>Drawing Confidentiality:</strong> Proprietary drawings and CAD files are handled under strict industrial confidentiality.</span>
                  </li>
                  <li className="guidelines-item">
                    <CheckCircle2 size={16} aria-hidden="true" />
                    <span><strong>Annual Rate Contracts:</strong> Special volume pricing and scheduled delivery options for production OEM accounts.</span>
                  </li>
                </ul>

                <div style={{
                  paddingBlockStart: '16px',
                  borderBlockStart: '1px solid var(--color-grey-border)',
                  fontSize: '0.82rem',
                  color: 'var(--color-corporate-grey)'
                }}>
                  Need immediate technical clarification? Call our works desk directly:{' '}
                  <strong className="tabular-nums" style={{ color: 'var(--color-heading)' }}>
                    {COMPANY_INFO.contact.phonePrimary}
                  </strong>
                </div>
              </div>

              <div className="panel-card" style={{ padding: '24px' }}>
                <div className="badge badge-yellow" style={{ marginBlockEnd: '10px' }}>
                  Direct Sales Desk
                </div>
                <p style={{ fontSize: '0.88rem', marginBlockEnd: '14px', lineHeight: 1.55 }}>
                  {COMPANY_INFO.contact.addressLine1}, {COMPANY_INFO.contact.addressLine2}, {COMPANY_INFO.contact.addressState}
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.84rem' }}>
                  <div><strong>Email:</strong> {COMPANY_INFO.contact.emailSales}</div>
                  <div><strong>Works:</strong> <span className="tabular-nums">{COMPANY_INFO.contact.phonePrimary}</span></div>
                  <div><strong>Hours:</strong> {COMPANY_INFO.contact.workingHours}</div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
