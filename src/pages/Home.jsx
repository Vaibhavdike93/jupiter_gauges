import React from 'react';
import {
  ArrowRight,
  FileText,
  ChevronRight,
  Award,
  Truck,
  ThumbsUp,
  UserCheck,
  Wrench,
  CalendarCheck
} from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { COMPANY_INFO } from '../data/company';
import HeroSlider from '../components/HeroSlider';

const WHY_CHOOSE_US_ITEMS = [
  { icon: Award, title: 'Certified Standards' },
  { icon: Truck, title: 'Fast & Rush Support' },
  { icon: ThumbsUp, title: 'Sub Micron Precision' },
  { icon: UserCheck, title: 'Skilled Metrologists' },
  { icon: Wrench, title: 'High Grade Materials' },
  { icon: CalendarCheck, title: 'Dependable Turnaround' }
];

export default function Home({ setActivePage, onOpenQuote }) {
  const featuredProducts = PRODUCTS.slice(0, 4);

  return (
    <div>
      {/* 1. Hero Slideshow */}
      <HeroSlider setActivePage={setActivePage} onOpenQuote={onOpenQuote} />

      {/* 2. Featured Product Catalogue */}
      <section className="section section-white">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Gauging Products</span>
            <h2 className="section-title">Gauging Solutions</h2>
            <p className="section-subtitle">
              As a gauges manufacturer in Pune, Maharashtra, we supply reliable instruments for production lines, quality assurance cells, and inspection rooms.
            </p>
          </div>

          <div className="products-grid-featured">
            {featuredProducts.map((product) => (
              <article key={product.id} className="product-card">
                <a href={`#products/${product.category}`} className="product-img-wrap" aria-label={`View ${product.name}`}>
                  <img
                    src={product.image}
                    alt={product.alt || product.name}
                    width={product.width}
                    height={product.height}
                    className="product-img"
                    loading="lazy"
                    decoding="async"
                  />
                </a>
                <div className="product-card-body">
                  <h3 className="product-card-title">
                    <a href={`#products/${product.category}`} className="product-title-link">
                      {product.name}
                    </a>
                  </h3>
                  <p className="product-card-desc">{product.shortDesc}</p>
                  <div className="product-card-actions">
                    <button
                      type="button"
                      onClick={() => onOpenQuote(product.name)}
                      className="btn btn-primary btn-sm"
                    >
                      Enquire Now
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="section-footer-cta">
            <button
              type="button"
              onClick={() => setActivePage('products')}
              className="btn btn-secondary"
            >
              Browse All Products <ChevronRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. Company Overview */}
      <section className="section section-alt">
        <div className="container">
          <div className="split-grid">
            <div>
              <span className="section-tag">Company Overview</span>
              <h2 className="section-title">About Jupiter Gauges</h2>
              <p style={{ fontSize: '0.96rem', lineHeight: 1.7, color: 'var(--color-body-text)', marginBlockEnd: '14px' }}>
                {COMPANY_INFO.shortAbout}
              </p>
              <p style={{ fontSize: '0.92rem', lineHeight: 1.7, color: 'var(--color-corporate-grey)', marginBlockEnd: '28px' }}>
                {COMPANY_INFO.aboutDetail}
              </p>

              <div className="btn-group">
                <button
                  type="button"
                  onClick={() => setActivePage('about')}
                  className="btn btn-primary"
                >
                  Learn More About Us <ArrowRight size={15} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenQuote()}
                  className="btn btn-secondary"
                >
                  Enquire Now
                </button>
              </div>
            </div>

            <figure className="media-frame media-frame-contain">
              <img
                src="./images/jupiter_gauges_collection.webp"
                alt="Jupiter Gauges precision plug gauges, ring gauges, thread plug gauge, and snap gauge collection"
                width={1600}
                height={1200}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="section section-white">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Why Choose Us</span>
            <h2 className="section-title">Why We Are Best And You Should Choose Us</h2>
            <p className="section-subtitle">
              Delivering precision engineering, certified accuracy, and dependable customer service to manufacturing leaders.
            </p>
          </div>

          <div className="choose-us-grid">
            {WHY_CHOOSE_US_ITEMS.map((item, index) => {
              const IconComponent = item.icon;
              return (
                <div key={index} className="choose-us-card">
                  <div className="choose-us-icon-box" aria-hidden="true">
                    <IconComponent size={24} strokeWidth={1.9} />
                  </div>
                  <div className="choose-us-title">{item.title}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Clients & Industry Partners */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Trusted Partnerships</span>
            <h2 className="section-title">Our Esteemed Clients &amp; Industry Partners</h2>
            <p className="section-subtitle">
              Supplying high precision limit gauges and metrology standards to India's leading manufacturing enterprises.
            </p>
          </div>

          <div className="clients-grid">
            {COMPANY_INFO.clients.map((client) => (
              <div key={client.id} className="client-card">
                <div className="client-logo-box">
                  <img
                    src={client.logo}
                    alt={`${client.name} logo`}
                    width={client.logoWidth}
                    height={client.logoHeight}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="client-card-name">{client.name}</div>
                <div className="client-card-segment">{client.segment}</div>
              </div>
            ))}
          </div>

          <div className="section-footer-cta">
            <button
              type="button"
              onClick={() => setActivePage('clients')}
              className="btn btn-secondary"
            >
              View Client Engagements <ChevronRight size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. Call to Action Band */}
      <section className="cta-band">
        <div className="container">
          <h2 className="cta-band-title">
            Require Standard or Custom Gauges for Your Production Line?
          </h2>
          <p className="cta-band-desc">
            Share your specifications for a technical quotation.
          </p>
          <div className="btn-group" style={{ justifyContent: 'center' }}>
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="btn btn-primary btn-lg"
            >
              <FileText size={16} aria-hidden="true" /> Enquire Now
            </button>
            <button
              type="button"
              onClick={() => setActivePage('contact')}
              className="btn btn-outline-white btn-lg"
            >
              Contact Works Office
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
