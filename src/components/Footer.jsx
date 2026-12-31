import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ChevronRight
} from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import { PRODUCT_CATEGORIES } from '../data/products';

const QUICK_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'products', label: 'Products' },
  { id: 'clients', label: 'Clients' },
  { id: 'contact', label: 'Contact Us' }
];

export default function Footer({ setActivePage }) {
  const phoneHref = `tel:${COMPANY_INFO.contact.phonePrimary.replace(/[^0-9+]/g, '')}`;
  const emailHref = `mailto:${COMPANY_INFO.contact.emailSales}`;

  const handleNav = (pageId, categoryId = null) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (categoryId) {
      setTimeout(() => {
        if (window.filterProductCategory) {
          window.filterProductCategory(categoryId);
        }
      }, 0);
    }
  };

  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-grid">
          {/* Brand Column */}
          <div>
            <button
              type="button"
              onClick={() => handleNav('home')}
              className="brand-btn"
              aria-label="Jupiter Gauges Home"
            >
              <img
                src="./images/jupiter_gauges_logo.webp"
                alt="Jupiter Gauges – micron matters"
                width={720}
                height={291}
                className="brand-logo-img"
                loading="lazy"
                decoding="async"
              />
            </button>
            <p className="footer-desc">
              Manufacturer of precision limit plug gauges, plain ring gauges, thread inspection masters, and dimensional standards conforming to IS, ISO, and DIN specifications.
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="footer-heading">Quick Navigation</h4>
            <ul className="footer-links">
              {QUICK_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => handleNav(link.id)}
                    className="footer-link"
                  >
                    <ChevronRight size={13} color="var(--color-primary-yellow)" aria-hidden="true" />
                    <span>{link.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Range */}
          <div>
            <h4 className="footer-heading">Product Range</h4>
            <ul className="footer-links">
              {PRODUCT_CATEGORIES.slice(1).map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => handleNav('products', cat.id)}
                    className="footer-link"
                  >
                    <ChevronRight size={13} color="var(--color-primary-yellow)" aria-hidden="true" />
                    <span>{cat.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Works & Inquiries */}
          <div>
            <h4 className="footer-heading">Works &amp; Inquiries</h4>
            <div className="footer-contact-list">
              <div className="footer-contact-item">
                <MapPin size={15} aria-hidden="true" />
                <div>
                  <div>{COMPANY_INFO.contact.addressLine1}</div>
                  <div className="footer-contact-muted">{COMPANY_INFO.contact.addressLine2}</div>
                  <div className="footer-contact-muted">{COMPANY_INFO.contact.addressState}</div>
                </div>
              </div>

              <a href={phoneHref} className="footer-contact-item">
                <Phone size={15} aria-hidden="true" />
                <span className="tabular-nums">{COMPANY_INFO.contact.phonePrimary}</span>
              </a>

              <a href={emailHref} className="footer-contact-item">
                <Mail size={15} aria-hidden="true" />
                <span>{COMPANY_INFO.contact.emailSales}</span>
              </a>

              <div className="footer-contact-item">
                <Clock size={15} aria-hidden="true" />
                <span className="footer-contact-muted" style={{ fontSize: '0.78rem' }}>
                  {COMPANY_INFO.contact.workingHours}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div>© 2026 Jupiter Gauges. All rights reserved.</div>
          <div>
            Developed by{' '}
            <a
              href="https://aurastackitsolution.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-credit-link"
            >
              Aurastack IT Solution
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
