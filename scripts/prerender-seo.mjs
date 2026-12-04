import fs from 'node:fs';
import path from 'node:path';
import { products, COMPANY_INFO } from '../src/data/products.js';

const distDir = path.resolve('dist');
const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildPageHtml({ title, description, canonical, ogImage, jsonLd, bodyHtml }) {
  let html = template;
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta name="description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${escapeHtml(canonical)}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`
  );
  if (ogImage) {
    html = html.replace(
      /<meta property="og:image" content="[^"]*"\s*\/>/,
      `<meta property="og:image" content="${escapeHtml(ogImage)}" />`
    );
    html = html.replace(
      /<meta name="twitter:image" content="[^"]*"\s*\/>/,
      `<meta name="twitter:image" content="${escapeHtml(ogImage)}" />`
    );
  }
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`
  );
  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
  );
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${bodyHtml}</div>`
  );
  return html;
}

// 1. Prerender all 9 dedicated product landing pages
for (const product of products) {
  const canonical = `${COMPANY_INFO.domain}/products/${product.slug}`;
  const ogImage = `${COMPANY_INFO.domain}${product.image}`;
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Product',
        name: product.name,
        description: product.description,
        image: ogImage,
        brand: { '@type': 'Brand', name: COMPANY_INFO.name },
        manufacturer: {
          '@type': 'Organization',
          name: COMPANY_INFO.name,
          address: {
            '@type': 'PostalAddress',
            streetAddress: '185 J Block, Hiran Magri Sector-14, Goverdhan Vilas',
            addressLocality: 'Udaipur',
            addressRegion: 'Rajasthan',
            postalCode: '313002',
            addressCountry: 'IN',
          },
        },
        category: 'Industrial Minerals',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${COMPANY_INFO.domain}/` },
          { '@type': 'ListItem', position: 2, name: 'Products', item: `${COMPANY_INFO.domain}/#products` },
          { '@type': 'ListItem', position: 3, name: product.name, item: canonical },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: product.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  const relatedLinks = (product.relatedSlugs || [])
    .map((slug) => products.find((p) => p.slug === slug))
    .filter(Boolean)
    .map((r) => `<li><a href="/products/${r.slug}">${escapeHtml(r.name)}</a></li>`)
    .join('');

  const bodyHtml = `
    <main>
      <article>
        <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/#products">Products</a> / ${escapeHtml(product.name)}</nav>
        <h1>${escapeHtml(product.h1)}</h1>
        <p>${escapeHtml(product.shortDescription)}</p>
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)} — ${escapeHtml(product.form)} supplied by Navkar Industries Udaipur" />
        <h2>Product Overview &amp; Industrial Supply</h2>
        ${product.longDescription.map((p) => `<p>${escapeHtml(p)}</p>`).join('')}
        <h2>Specifications &amp; Packaging</h2>
        <ul>
          <li>Form: ${escapeHtml(product.form)}</li>
          <li>Packaging: ${escapeHtml(product.packaging)}</li>
          <li>Processing Location: Udaipur, Rajasthan, India</li>
          <li>Note: ${escapeHtml(product.specNote)}</li>
        </ul>
        <h2>Industrial Applications</h2>
        <ul>${product.applicationsList.map((a) => `<li>${escapeHtml(a)}</li>`).join('')}</ul>
        <h2>Frequently Asked Questions</h2>
        ${product.faqs.map((f) => `<h3>${escapeHtml(f.q)}</h3><p>${escapeHtml(f.a)}</p>`).join('')}
        <h2>Related Industrial Minerals</h2>
        <ul>${relatedLinks}</ul>
        <p>${escapeHtml(COMPANY_INFO.name)} — ${escapeHtml(COMPANY_INFO.address)} | ${escapeHtml(COMPANY_INFO.contact1Name)}: ${escapeHtml(COMPANY_INFO.phone)} | ${escapeHtml(COMPANY_INFO.contact2Name)}: ${escapeHtml(COMPANY_INFO.phone2)} | ${escapeHtml(COMPANY_INFO.email)}</p>
      </article>
    </main>`;

  const outDir = path.join(distDir, 'products', product.slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(
    path.join(outDir, 'index.html'),
    buildPageHtml({ title: product.seoTitle, description: product.seoDescription, canonical, ogImage, jsonLd, bodyHtml }),
    'utf8'
  );
}

// 2. Prerender Udaipur Local SEO Page
const locCanonical = `${COMPANY_INFO.domain}/udaipur-manufacturing-plant`;
const locHtml = buildPageHtml({
  title: 'Industrial Mineral Manufacturing Plant in Udaipur, Rajasthan | Navkar Industries',
  description:
    'Visit Navkar Industries in Udaipur, Rajasthan (185 J Block, Hiran Magri Sector-14, Goverdhan Vilas). Manufacturer & wholesale supplier of industrial minerals across Rajasthan and India.',
  canonical: locCanonical,
  ogImage: `${COMPANY_INFO.domain}/plant-conveyors.jpg`,
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: COMPANY_INFO.name,
    url: locCanonical,
    foundingDate: '2009',
    email: COMPANY_INFO.email,
    telephone: ['+91-9001993582', '+91-9001993583'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: '185 J Block, Hiran Magri Sector-14, Goverdhan Vilas',
      addressLocality: 'Udaipur',
      addressRegion: 'Rajasthan',
      postalCode: '313002',
      addressCountry: 'IN',
    },
    areaServed: ['Udaipur', 'Rajasthan', 'India'],
  },
  bodyHtml: `
    <main>
      <article>
        <nav aria-label="Breadcrumb"><a href="/">Home</a> / Udaipur Manufacturing Plant</nav>
        <h1>Industrial Mineral Manufacturing Plant in Udaipur, Rajasthan</h1>
        <p>${escapeHtml(COMPANY_INFO.address)} | ${escapeHtml(COMPANY_INFO.contact1Name)}: ${escapeHtml(COMPANY_INFO.phone)} | ${escapeHtml(COMPANY_INFO.contact2Name)}: ${escapeHtml(COMPANY_INFO.phone2)}</p>
        <h2>Minerals Supplied from Udaipur</h2>
        <ul>${products.map((p) => `<li><a href="/products/${p.slug}">${escapeHtml(p.name)}</a></li>`).join('')}</ul>
      </article>
    </main>`,
});
const locDir = path.join(distDir, 'udaipur-manufacturing-plant');
fs.mkdirSync(locDir, { recursive: true });
fs.writeFileSync(path.join(locDir, 'index.html'), locHtml, 'utf8');

console.log(`Prerendered ${products.length} product pages + Udaipur location page into dist/`);
