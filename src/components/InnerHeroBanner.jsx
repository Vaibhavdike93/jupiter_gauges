import React from 'react';
import { ChevronRight } from 'lucide-react';

export default function InnerHeroBanner({
  label,
  heading,
  description,
  bgImage,
  breadcrumbs = [],
  ctaText,
  onCtaClick,
  setActivePage
}) {
  const handleBreadcrumbClick = (pageId) => {
    if (setActivePage && pageId) {
      setActivePage(pageId);
    }
  };

  return (
    <section className="inner-hero-banner" aria-label={heading}>
      <div className="inner-hero-bg-wrapper">
        <img
          src={bgImage}
          alt={heading}
          className="inner-hero-bg-img"
          loading="eager"
          decoding="async"
        />
      </div>

      <div className="inner-hero-overlay-gradient" aria-hidden="true" />
      <div className="inner-hero-overlay-grid" aria-hidden="true" />

      <div className="container inner-hero-content">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="inner-hero-breadcrumb" aria-label="Breadcrumb">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              const labelText = typeof crumb === 'string' ? crumb : crumb.label;
              const targetPage = typeof crumb === 'object' ? crumb.pageId : null;

              return (
                <React.Fragment key={idx}>
                  {idx > 0 && (
                    <ChevronRight size={13} className="inner-hero-breadcrumb-sep" aria-hidden="true" />
                  )}
                  {isLast ? (
                    <span className="inner-hero-breadcrumb-current" aria-current="page">
                      {labelText}
                    </span>
                  ) : (
                    <button
                      type="button"
                      className="inner-hero-breadcrumb-link"
                      onClick={() => handleBreadcrumbClick(targetPage || 'home')}
                    >
                      {labelText}
                    </button>
                  )}
                </React.Fragment>
              );
            })}
          </nav>
        )}

        {label && (
          <div className="inner-hero-label-wrap">
            <span className="inner-hero-label-bar" aria-hidden="true" />
            <span className="inner-hero-label-text">{label}</span>
          </div>
        )}

        <h1 className="inner-hero-headline">{heading}</h1>

        {description && (
          <p className="inner-hero-description">{description}</p>
        )}

        {ctaText && onCtaClick && (
          <div className="inner-hero-cta-wrap">
            <button
              type="button"
              className="btn btn-primary"
              onClick={onCtaClick}
            >
              {ctaText}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
