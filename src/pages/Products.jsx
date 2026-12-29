import React, { useState, useEffect } from 'react';
import {
  Search,
  FileText,
  SlidersHorizontal
} from 'lucide-react';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../data/products';
import InnerHeroBanner from '../components/InnerHeroBanner';

export default function Products({ onOpenQuote, initialCategory = 'all', setActivePage }) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState('');

  // Expose global hook for navbar dropdown & footer category clicks
  useEffect(() => {
    window.filterProductCategory = (catId) => {
      setSelectedCategory(catId);
    };
    return () => {
      window.filterProductCategory = null;
    };
  }, []);

  const filteredProducts = PRODUCTS.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      <InnerHeroBanner
        heading="High-Precision Gauges & Measuring Instruments"
        description="Explore our comprehensive range of precision-engineered gauges and measuring solutions designed to meet demanding industrial quality standards."
        bgImage="./images/thread_gauges.jpg"
        breadcrumbs={[
          { label: 'Home', pageId: 'home' },
          { label: 'Products' }
        ]}
        ctaText="Enquire Now"
        onCtaClick={() => onOpenQuote()}
        setActivePage={setActivePage}
      />

      <section className="section section-white">
        <div className="container">
          {/* Filter Toolbar */}
          <div className="filter-toolbar">
            <div className="filter-toolbar-top">
              <div className="search-box">
                <Search size={16} color="var(--color-corporate-grey)" aria-hidden="true" />
                <input
                  type="text"
                  className="search-input"
                  placeholder="Search by gauge type or name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search gauges"
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="search-clear-btn"
                    onClick={() => setSearchQuery('')}
                  >
                    Clear
                  </button>
                )}
              </div>

              <div className="filter-count tabular-nums">
                Showing {filteredProducts.length} of {PRODUCTS.length} products
              </div>
            </div>

            <div className="category-tabs" role="tablist" aria-label="Product categories">
              {PRODUCT_CATEGORIES.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`category-tab ${isActive ? 'is-active' : ''}`}
                  >
                    {cat.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="empty-state">
              <SlidersHorizontal
                size={36}
                color="var(--color-corporate-grey)"
                style={{ margin: '0 auto 14px' }}
                aria-hidden="true"
              />
              <h3 style={{ marginBlockEnd: '6px' }}>No Gauges Found</h3>
              <p style={{ fontSize: '0.88rem', marginBlockEnd: '18px' }}>
                Try searching with a different term or clear category filters.
              </p>
              <button
                type="button"
                onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
                className="btn btn-secondary btn-sm"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="products-grid" style={{ marginBlockEnd: '48px' }}>
              {filteredProducts.map((product) => (
                <article key={product.id} className="product-card">
                  <div className="product-img-wrap">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="product-img"
                      loading="lazy"
                    />
                  </div>
                  <div className="product-card-body">
                    <h3 className="product-card-title">{product.name}</h3>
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
          )}

          {/* Custom Tooling Callout */}
          <div className="callout-box">
            <div style={{ maxInlineSize: '650px' }}>
              <span className="badge badge-yellow" style={{ marginBlockEnd: '10px' }}>
                Custom Engineering
              </span>
              <h3 style={{ fontSize: '1.3rem', marginBlockEnd: '8px' }}>
                Require Non-Standard Limit Gauges or Special Thread Profiles?
              </h3>
              <p style={{ fontSize: '0.89rem', lineHeight: 1.65 }}>
                Jupiter Gauges manufactures custom limit gauges engineered to customer drawings, stepped plug gauges, extra-length pins, and special thread forms (Trapezoidal, ACME, Buttress, and multi-start).
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenQuote('Custom Gauge / Non-Standard Tooling')}
              className="btn btn-primary"
            >
              <FileText size={16} aria-hidden="true" /> Enquire Custom Gauge
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
