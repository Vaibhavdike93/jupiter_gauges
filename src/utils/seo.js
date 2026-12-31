export const SITE_URL = 'https://jupitergauges.in';
export const SITE_NAME = 'Jupiter Gauges';

/**
 * Updates or creates a <script type="application/ld+json"> tag in <head>.
 */
export function upsertJsonLd(id, data) {
  let script = document.head.querySelector(`script[data-jsonld="${id}"]`);
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-jsonld', id);
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

/**
 * Injects BreadcrumbList JSON-LD matching the active page (and optional category).
 */
export function applyBreadcrumbJsonLd(pageKey, categoryName = null) {
  const normalizedKey = pageKey === '/' ? 'home' : pageKey;
  const items = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${SITE_URL}/`
    }
  ];

  const pageLabels = {
    about: 'About Us',
    products: 'Products',
    clients: 'Clients',
    contact: 'Contact Us',
    quote: 'Request a Quote'
  };

  if (normalizedKey !== 'home' && pageLabels[normalizedKey]) {
    items.push({
      '@type': 'ListItem',
      position: 2,
      name: pageLabels[normalizedKey],
      item: `${SITE_URL}/#${normalizedKey}`
    });
  }

  if (normalizedKey === 'products' && categoryName && categoryName !== 'All Products') {
    items.push({
      '@type': 'ListItem',
      position: 3,
      name: categoryName,
      item: `${SITE_URL}/#products`
    });
  }

  upsertJsonLd('breadcrumb', {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items
  });
}

/**
 * Injects Product JSON-LD list for the supplied products (no invented prices/reviews/specs).
 */
export function applyProductsJsonLd(products) {
  const graph = products.map((p) => {
    const cleanImg = p.image.replace(/^\.\//, '');
    return {
      '@type': 'Product',
      name: p.name,
      description: p.shortDesc,
      image: `${SITE_URL}/${cleanImg}`,
      url: `${SITE_URL}/#products`,
      brand: {
        '@type': 'Brand',
        name: SITE_NAME
      },
      manufacturer: {
        '@type': 'Organization',
        name: SITE_NAME,
        url: `${SITE_URL}/`
      }
    };
  });

  upsertJsonLd('products', {
    '@context': 'https://schema.org',
    '@graph': graph
  });
}

/**
 * Unique SEO metadata for every page route.
 * Kept strictly factual — no invented certifications, reviews, or specs.
 */
export const PAGE_SEO = {
  home: {
    title: 'Jupiter Gauges | Gauge Manufacturer in Pune, Maharashtra',
    description:
      'Jupiter Gauges is a  gauge manufacturer in Pune, Maharashtra supplying plug gauges, ring gauges, thread gauges, snap gauges, pin gauges, slip gauges, and master setting rings.',
    path: '/',
    image: `${SITE_URL}/images/hero_gauges.jpg`,
    imageAlt: 'Jupiter Gauges  plug gauges, ring gauges, and industrial measuring instruments'
  },
  about: {
    title: 'About Us | Jupiter Gauges –  Gauge Manufacturer in Pune',
    description:
      'Learn about Jupiter Gauges, established in June 2020 in Kharadi, Pune, Maharashtra. Supplying  gauges and reliable industrial measuring instruments.',
    path: '/#about',
    image: `${SITE_URL}/images/metrology_lab.jpg`,
    imageAlt: 'Jupiter Gauges dimensional metrology room and inspection surface'
  },
  products: {
    title: 'Products | Plug, Ring, Thread, Snap & Slip Gauges – Jupiter Gauges',
    description:
      'Browse plain plug gauges, plain ring gauges, thread gauges, snap gauges, measuring pins, slip gauges, OD masters, and master setting rings from Jupiter Gauges, Pune.',
    path: '/#products',
    image: `${SITE_URL}/images/thread_gauges.jpg`,
    imageAlt: ' thread gauges, plug gauges, and measuring instruments from Jupiter Gauges'
  },
  clients: {
    title: 'Clients & Industries Served | Jupiter Gauges, Pune',
    description:
      'Explore the engineering partners and industrial sectors served by Jupiter Gauges across automotive, aerospace, commercial, defence, instrumentation, and marine manufacturing.',
    path: '/#clients',
    image: `${SITE_URL}/images/workbench_inspection.jpg`,
    imageAlt: 'Dimensional gauge inspection workbench at Jupiter Gauges'
  },
  contact: {
    title: 'Contact Us | Gauge Suppliers in Kharadi, Pune – Jupiter Gauges',
    description:
      'Looking for reliable gauge suppliers in Kharadi, Pune? Visit Jupiter Gauges at Sr. No. 27, Behind Hotel Relax, Kharadi, Pune - 411014. Call/WhatsApp +91 97663 64841. Open 8 AM–8 PM, closed Thursday.',
    path: '/#contact',
    image: `${SITE_URL}/images/od_master.jpg`,
    imageAlt: 'OD masters and  gauging solutions at Jupiter Gauges Kharadi Pune'
  },
  quote: {
    title: 'Request a Quote | Jupiter Gauges – Kharadi, Pune',
    description:
      'Request a technical quotation from Jupiter Gauges for standard or custom  gauges. Call +91 97663 64841 or submit your specifications online.',
    path: '/#quote',
    image: `${SITE_URL}/images/master_setting_rings.jpg`,
    imageAlt: 'Master setting rings for technical quotation enquiries at Jupiter Gauges'
  }
};

function upsertMeta(attrName, attrValue, content) {
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function applyPageSeo(pageKey) {
  const normalizedKey = pageKey === '/' ? 'home' : pageKey;
  const seo = PAGE_SEO[normalizedKey] || PAGE_SEO.home;
  const canonicalUrl = `${SITE_URL}${seo.path}`;

  document.title = seo.title;

  upsertMeta('name', 'description', seo.description);
  upsertCanonical(canonicalUrl);

  // Open Graph
  upsertMeta('property', 'og:site_name', SITE_NAME);
  upsertMeta('property', 'og:locale', 'en_IN');
  upsertMeta('property', 'og:type', 'website');
  upsertMeta('property', 'og:title', seo.title);
  upsertMeta('property', 'og:description', seo.description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:image', seo.image);
  upsertMeta('property', 'og:image:alt', seo.imageAlt);

  // Twitter / X Card
  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', seo.title);
  upsertMeta('name', 'twitter:description', seo.description);
  upsertMeta('name', 'twitter:image', seo.image);
}

/**
 * Updates SEO metadata when a specific product category is selected on the Products page,
 * naturally targeting "[product name] manufacturer in Pune".
 */
export function applyProductCategorySeo(categoryName, categoryId) {
  if (!categoryId || categoryId === 'all') {
    applyPageSeo('products');
    return;
  }

  const title = `${categoryName} Manufacturer in Pune | ${SITE_NAME}`;
  const description = `Explore ${categoryName} from ${SITE_NAME}, a ${categoryName.toLowerCase()} manufacturer in Pune, Maharashtra. Call +91 97663 64841 for enquiries and quotations.`;
  const canonicalUrl = `${SITE_URL}/#products`;

  document.title = title;
  upsertMeta('name', 'description', description);
  upsertCanonical(canonicalUrl);
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
}
