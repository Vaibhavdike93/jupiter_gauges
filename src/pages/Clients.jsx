import React from 'react';
import {
  Briefcase,
  Plane,
  Car,
  Truck,
  Shield,
  Gauge,
  Anchor
} from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import InnerHeroBanner from '../components/InnerHeroBanner';

const INDUSTRY_ICONS = {
  aerospace: Plane,
  automobile: Car,
  commercial: Truck,
  defence: Shield,
  instrumentation: Gauge,
  marine: Anchor
};

export default function Clients({ setActivePage }) {
  return (
    <div>
      <InnerHeroBanner
        heading="Where Quality Builds Trust"
        description="Partnering with manufacturing industries to deliver dependable gauging solutions, consistent quality and long term business relationships."
        bgImage="./images/workbench_inspection.webp"
        breadcrumbs={[
          { label: 'Home', pageId: 'home' },
          { label: 'Clients' }
        ]}
        setActivePage={setActivePage}
      />

      {/* Client Portfolio */}
      <section className="section section-white">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Client Portfolio</span>
            <h2 className="section-title">Our Esteemed Clients &amp; Engineering Partners</h2>
            <p className="section-subtitle">
              Jupiter Gauges maintains long standing supply partnerships with prestigious automotive OEMs, forging plants, and machining corporations.
            </p>
          </div>

          <div className="clients-grid">
            {COMPANY_INFO.clients.map((client) => (
              <article key={client.id} className="client-card">
                <div className="client-logo-box client-logo-box-lg">
                  <img
                    src={client.logo}
                    alt={`${client.name} logo`}
                    width={client.logoWidth}
                    height={client.logoHeight}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <h3 className="client-card-name">{client.name}</h3>
                <p style={{ fontSize: '0.84rem', lineHeight: 1.58, color: 'var(--color-corporate-grey)' }}>
                  {client.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Served */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Industries We Serve</span>
            <h2 className="section-title">Precision Gauging Across Sectors</h2>
            <p className="section-subtitle">
              Engineered to meet the exact dimensional tolerances and high-throughput inspection requirements of Aerospace, Automobile, Commercial, Defence, Instrumentation, and Marine manufacturing.
            </p>
          </div>

          <div className="cards-grid-3">
            {COMPANY_INFO.industries.map((ind) => {
              const Icon = INDUSTRY_ICONS[ind.id] || Briefcase;
              return (
                <article key={ind.id} className="info-card">
                  <div className="info-card-icon" aria-hidden="true">
                    <Icon size={20} />
                  </div>
                  <h3 className="info-card-title">{ind.name}</h3>
                  <p className="info-card-text">{ind.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
