import React from 'react';
import {
  ShieldCheck,
  ArrowRight,
  Compass,
  Award,
  Truck,
  ThumbsUp,
  UserCheck,
  Wrench,
  CalendarCheck
} from 'lucide-react';
import { COMPANY_INFO } from '../data/company';
import InnerHeroBanner from '../components/InnerHeroBanner';

const WHY_CHOOSE_US_ITEMS = [
  { icon: Award, title: 'Certified Standards' },
  { icon: Truck, title: 'Emergency Service Available' },
  { icon: ThumbsUp, title: 'Top-Notch Workmanship' },
  { icon: UserCheck, title: 'Professional Technicians' },
  { icon: Wrench, title: 'High-Grade Materials' },
  { icon: CalendarCheck, title: 'Same-Day Repairs' }
];

const CORE_PILLARS = [
  {
    icon: Compass,
    title: 'Our Mission',
    text: 'To deliver reliable precision gauges and dimensional inspection solutions that help manufacturing industries improve measurement accuracy, reduce rejection and rework, and maintain consistent product quality.'
  },
  {
    icon: ShieldCheck,
    title: 'Quality Assurance',
    text: 'We focus on dimensional accuracy, specified tolerance grades, surface finish, and functional reliability. Each gauge undergoes applicable quality checks, including GO/NO-GO verification, to ensure dependable inspection performance.'
  },
  {
    icon: Award,
    title: 'Material & Manufacturing Standards',
    text: 'We emphasize precision manufacturing, quality materials, controlled heat treatment, and dimensional stability. EN31 alloy steel and tungsten carbide are selected according to product specifications and application requirements, following applicable industry standards.'
  }
];

export default function About({ setActivePage, onOpenQuote }) {
  return (
    <div>
      <InnerHeroBanner
        heading="Advanced Engineering. Exceptional Accuracy."
        description="Discover our commitment to manufacturing reliable, high quality precision measuring instruments and delivering dimensional accuracy to industries."
        bgImage="./images/metrology_lab.webp"
        breadcrumbs={[
          { label: 'Home', pageId: 'home' },
          { label: 'About Us' }
        ]}
        setActivePage={setActivePage}
      />

      {/* Company Overview */}
      <section className="section section-white">
        <div className="container">
          <div className="split-grid">
            <div>
              <span className="section-tag">Company Overview</span>
              <h2 className="section-title">About Us</h2>
              <p style={{ fontSize: '0.96rem', lineHeight: 1.7, color: 'var(--color-body-text)', marginBlockEnd: '14px' }}>
                {COMPANY_INFO.shortAbout}
              </p>
              <p style={{ fontSize: '0.92rem', lineHeight: 1.7, color: 'var(--color-corporate-grey)', marginBlockEnd: '14px' }}>
                {COMPANY_INFO.aboutFocus}
              </p>
              <p style={{ fontSize: '0.92rem', lineHeight: 1.7, color: 'var(--color-corporate-grey)', marginBlockEnd: '14px' }}>
                {COMPANY_INFO.aboutDetail}
              </p>
              <p style={{ fontSize: '0.92rem', lineHeight: 1.7, color: 'var(--color-corporate-grey)', marginBlockEnd: '28px' }}>
                {COMPANY_INFO.aboutVision}
              </p>

              <div className="btn-group">
                <button
                  type="button"
                  onClick={() => setActivePage('products')}
                  className="btn btn-primary"
                >
                  Explore Products <ArrowRight size={15} aria-hidden="true" />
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

      {/* Mission, Quality Assurance & Standards */}
      <section className="section section-alt">
        <div className="container">
          <div className="cards-grid-3">
            {CORE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article key={pillar.title} className="info-card">
                  <div className="info-card-icon" aria-hidden="true">
                    <Icon size={21} />
                  </div>
                  <h3 className="info-card-title">{pillar.title}</h3>
                  <p className="info-card-text">{pillar.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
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
    </div>
  );
}
