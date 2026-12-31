import React, { useState, useEffect } from 'react';
import {
  Search,
  FileText,
  SlidersHorizontal,
  ArrowRight
} from 'lucide-react';
import { PRODUCTS, PRODUCT_CATEGORIES } from '../data/products';
import InnerHeroBanner from '../components/InnerHeroBanner';
import { applyProductCategorySeo, applyBreadcrumbJsonLd, applyProductsJsonLd } from '../utils/seo';

function getCategoryFromHash() {
  const rawHash = window.location.hash.replace(/^#[/]?/, '').toLowerCase();
  const parts = rawHash.split('/');
  if (parts[0] === 'products' && parts[1]) {
    const match = PRODUCT_CATEGORIES.find((c) => c.id === parts[1]);
    if (match) return match.id;
  }
  return null;
}

export default function Products({ onOpenQuote, initialCategory = 'all', setActivePage }) {
  const [selectedCategory, setSelectedCategory] = useState(
    () => getCategoryFromHash() || initialCategory
  );
  const [searchQuery, setSearchQuery] = useState('');

  // Keep category synced with normal <a href="#products/..."> hash links
  useEffect(() => {
    const onHashChange = () => {
      const cat = getCategoryFromHash();
      if (cat) {
        setSelectedCategory(cat);
      } else if (window.location.hash === '#products') {
        setSelectedCategory('all');
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Expose global hook for navbar dropdown & footer category clicks
  useEffect(() => {
    window.filterProductCategory = (catId) => {
      setSelectedCategory(catId);
    };
    return () => {
      window.filterProductCategory = null;
    };
  }, []);

  // Update SEO metadata and JSON-LD when filtering by a specific product category
  useEffect(() => {
    const activeCat = PRODUCT_CATEGORIES.find((c) => c.id === selectedCategory);
    if (activeCat) {
      applyProductCategorySeo(activeCat.name, activeCat.id);
      applyBreadcrumbJsonLd('products', activeCat.name);
    }
    const itemsForSchema =
      selectedCategory === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === selectedCategory);
    applyProductsJsonLd(itemsForSchema);
  }, [selectedCategory]);

  const activeCategoryObj = PRODUCT_CATEGORIES.find((c) => c.id === selectedCategory);
  const bannerHeading =
    selectedCategory === 'all' || !activeCategoryObj
      ? 'High-Precision Gauges & Measuring Instruments'
      : `${activeCategoryObj.name} Manufacturer in Pune`;
  const bannerDescription =
    selectedCategory === 'all' || !activeCategoryObj
      ? 'Explore our comprehensive range of precision-engineered gauges and measuring solutions manufactured in Pune, Maharashtra to meet demanding industrial quality standards.'
      : `Explore precision ${activeCategoryObj.name.toLowerCase()} from Jupiter Gauges, a trusted ${activeCategoryObj.name.toLowerCase()} manufacturer in Pune, Maharashtra.`;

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
        heading={bannerHeading}
        description={bannerDescription}
        bgImage="./images/thread_gauges.webp"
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
                const href = cat.id === 'all' ? '#products' : `#products/${cat.id}`;
                return (
                  <a
                    key={cat.id}
                    href={href}
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                    }}
                    className={`category-tab ${isActive ? 'is-active' : ''}`}
                  >
                    {cat.name}
                  </a>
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
              <a
                href="#products"
                onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
                className="btn btn-secondary btn-sm"
              >
                Reset Filters
              </a>
            </div>
          ) : (
            <div className="products-grid" style={{ marginBlockEnd: '48px' }}>
              {filteredProducts.map((product) => (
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
          )}

          {/* Related Product Links (Internal SEO Linking with <a href>) */}
          {(() => {
            const relatedIds =
              activeCategoryObj && activeCategoryObj.related && activeCategoryObj.related.length > 0
                ? activeCategoryObj.related
                : PRODUCT_CATEGORIES.slice(1).map((c) => c.id);
            const relatedCats = relatedIds
              .map((id) => PRODUCT_CATEGORIES.find((c) => c.id === id))
              .filter(Boolean);

            return (
              <nav aria-label="Related gauge categories" className="related-products-bar">
                <h3 className="related-products-heading">
                  {selectedCategory === 'all' ? 'Browse Gauge Categories' : 'Related Gauging Products'}
                </h3>
                <div className="related-products-links">
                  {relatedCats.map((cat) => (
                    <a
                      key={cat.id}
                      href={`#products/${cat.id}`}
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="related-product-link"
                    >
                      <span>{cat.name}</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  ))}
                  {selectedCategory !== 'all' && (
                    <a
                      href="#products"
                      onClick={() => {
                        setSelectedCategory('all');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="related-product-link"
                    >
                      <span>All Products</span>
                      <ArrowRight size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </nav>
            );
          })()}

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
