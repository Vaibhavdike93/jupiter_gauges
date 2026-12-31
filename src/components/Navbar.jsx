import React, { useState, useEffect } from 'react';
import {
  ChevronDown,
  Menu,
  X,
  FileText,
  Phone,
  Mail,
  ArrowRight
} from 'lucide-react';
import { PRODUCT_CATEGORIES } from '../data/products';
import { COMPANY_INFO } from '../data/company';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'products', label: 'Products', hasDropdown: true },
  { id: 'clients', label: 'Clients' },
  { id: 'contact', label: 'Contact Us' }
];

function BrandLogo() {
  return (
    <img
      src="./images/jupiter_gauges_logo.webp"
      alt="Jupiter Gauges – micron matters"
      width={720}
      height={291}
      className="brand-logo-img"
      decoding="async"
    />
  );
}

export default function Navbar({ activePage, setActivePage, onOpenQuote }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productDropdownOpen, setProductDropdownOpen] = useState(false);

  const phoneHref = `tel:${COMPANY_INFO.contact.phonePrimary.replace(/[^0-9+]/g, '')}`;
  const emailHref = `mailto:${COMPANY_INFO.contact.emailSales}`;

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = (pageId, categoryId = null) => {
    setActivePage(pageId);
    setMobileMenuOpen(false);
    setProductDropdownOpen(false);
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
    <header className="site-header">
      {/* Top Corporate Info Strip */}
      <div className="header-topbar">
        <div className="container header-topbar-inner">
          <div className="header-topbar-tagline">
            <span className="header-topbar-dot" aria-hidden="true" />
            <span>Pune, Maharashtra, India</span>
          </div>

          <div className="header-topbar-links">
            <a href={phoneHref} className="header-topbar-link">
              <Phone size={12} color="var(--color-primary-yellow)" aria-hidden="true" />
              <span className="tabular-nums">{COMPANY_INFO.contact.phonePrimary}</span>
            </a>
            <a href={emailHref} className="header-topbar-link">
              <Mail size={12} color="var(--color-primary-yellow)" aria-hidden="true" />
              <span>{COMPANY_INFO.contact.emailSales}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="site-navbar" aria-label="Primary">
        <div className="container navbar-inner">
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleNavClick('home')}
            className="brand-btn"
            aria-label="Jupiter Gauges Home"
          >
            <BrandLogo />
          </button>

          {/* Desktop Navigation Links */}
          <div className="nav-desktop">
            {NAV_ITEMS.map((item) => {
              const isCurrent = activePage === item.id || (item.id === 'home' && activePage === '/');
              return (
                <div
                  key={item.id}
                  className="nav-item-wrap"
                  onMouseEnter={() => item.hasDropdown && setProductDropdownOpen(true)}
                  onMouseLeave={() => item.hasDropdown && setProductDropdownOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className="nav-link"
                    aria-current={isCurrent ? 'page' : undefined}
                    aria-expanded={item.hasDropdown ? productDropdownOpen : undefined}
                  >
                    <span>{item.label}</span>
                    {item.hasDropdown && (
                      <ChevronDown
                        size={14}
                        className={`nav-chevron ${productDropdownOpen ? 'is-open' : ''}`}
                        aria-hidden="true"
                      />
                    )}
                  </button>

                  {item.hasDropdown && productDropdownOpen && (
                    <div className="nav-dropdown-panel" role="region" aria-label="Product categories">
                      <div className="nav-dropdown-heading">Gauging Products</div>
                      {PRODUCT_CATEGORIES.slice(1).map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => handleNavClick('products', cat.id)}
                          className="nav-dropdown-link"
                        >
                          <span>{cat.name}</span>
                          <ArrowRight size={13} aria-hidden="true" />
                        </button>
                      ))}
                      <div className="nav-dropdown-footer">
                        <button
                          type="button"
                          onClick={() => handleNavClick('products', 'all')}
                          className="nav-dropdown-all"
                        >
                          View Full Catalogue <ArrowRight size={13} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Desktop CTA */}
          <div className="nav-cta-desktop">
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="btn btn-primary btn-sm"
            >
              <FileText size={14} aria-hidden="true" />
              Enquire Now
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="nav-mobile-toggle">
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="btn btn-primary btn-sm"
            >
              Enquire
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="nav-hamburger"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          role="presentation"
        >
          <div
            className="mobile-drawer"
            onClick={(e) => e.stopPropagation()}
            aria-label="Mobile navigation"
          >
            <div className="mobile-drawer-header">
              <img
                src="./images/jupiter_gauges_logo.webp"
                alt="Jupiter Gauges – micron matters"
                width={720}
                height={291}
                className="brand-logo-img brand-logo-img-sm"
                loading="lazy"
                decoding="async"
              />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="nav-hamburger"
                aria-label="Close navigation menu"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mobile-drawer-nav">
              {NAV_ITEMS.map((item) => {
                const isCurrent = activePage === item.id || (item.id === 'home' && activePage === '/');
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className="mobile-nav-link"
                    aria-current={isCurrent ? 'page' : undefined}
                  >
                    <span>{item.label}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </button>
                );
              })}
            </div>

            <div className="mobile-drawer-divider" />

            <div className="mobile-drawer-label">Product Categories</div>
            <div className="mobile-cat-grid">
              {PRODUCT_CATEGORIES.slice(1).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleNavClick('products', cat.id)}
                  className="mobile-cat-btn"
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="mobile-drawer-footer">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuote();
                }}
                className="btn btn-primary btn-block"
              >
                <FileText size={16} aria-hidden="true" />
                Enquire Now
              </button>
              <a href={phoneHref} className="btn btn-outline-white btn-block">
                <Phone size={15} aria-hidden="true" />
                {COMPANY_INFO.contact.phonePrimary}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
