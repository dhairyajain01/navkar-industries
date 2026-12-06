import { useEffect } from 'react';
import {
  ChevronRight,
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  Package,
  Factory,
  Truck,
  HelpCircle,
  ArrowLeft,
} from 'lucide-react';
import { COMPANY_INFO, products } from '../data/products';
import { applyRouteMeta, navigateTo } from '../utils/seo';
import WhatsAppChoice from '../components/WhatsAppChoice';

export default function ProductPage({ product }) {
  useEffect(() => {
    if (!product) return;
    applyRouteMeta({
      title: product.seoTitle,
      description: product.seoDescription,
      canonical: `${COMPANY_INFO.domain}/products/${product.slug}`,
    });
  }, [product]);

  if (!product) return null;

  const relatedProducts = (product.relatedSlugs || [])
    .map((slug) => products.find((p) => p.slug === slug))
    .filter(Boolean);

  const handleLink = (e, path) => {
    e.preventDefault();
    navigateTo(path);
  };

  return (
    <article style={{ backgroundColor: '#F8F7F4', paddingTop: '88px' }}>
      {/* Breadcrumb & Hero Header */}
      <header
        className="mobile-page-header"
        style={{
          backgroundColor: '#17366A',
          color: '#ffffff',
          padding: '44px 24px 52px',
          borderBottom: '3px solid #F28C16',
        }}
      >
        <div style={{ maxWidth: '1160px', margin: '0 auto' }}>
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            style={{
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '6px',
              fontSize: '12.5px',
              color: 'rgba(255,255,255,0.75)',
              fontFamily: "'Inter', sans-serif",
              marginBottom: '18px',
            }}
          >
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none' }}
            >
              Home
            </a>
            <ChevronRight size={14} />
            <a
              href="/#products"
              onClick={(e) => handleLink(e, '/#products')}
              style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none' }}
            >
              Products
            </a>
            <ChevronRight size={14} />
            <span style={{ color: '#F28C16', fontWeight: 600 }}>{product.name}</span>
          </nav>

          <div
            style={{
              display: 'inline-block',
              backgroundColor: 'rgba(8,115,61,0.22)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#8ce9b4',
              fontSize: '11.5px',
              fontWeight: 700,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              padding: '4px 10px',
              borderRadius: '2px',
              fontFamily: "'Inter', sans-serif",
              marginBottom: '14px',
            }}
          >
            {product.roleLabel} • Udaipur, Rajasthan
          </div>

          <h1
            style={{
              fontFamily: "'Manrope', sans-serif",
              fontSize: 'clamp(28px, 4vw, 44px)',
              fontWeight: 800,
              lineHeight: 1.18,
              color: '#ffffff',
              marginBottom: '16px',
              maxWidth: '900px',
            }}
          >
            {product.h1}
          </h1>

          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '16px',
              lineHeight: 1.65,
              color: 'rgba(255,255,255,0.82)',
              maxWidth: '760px',
              marginBottom: '28px',
            }}
          >
            {product.shortDescription}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
            <WhatsAppChoice
              label={`Enquire for ${product.name}`}
              productName={product.name}
              padding="11px 22px"
              fontSize="14px"
              openDirection="down"
            />
            <a
              href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '11px 20px',
                borderRadius: '2px',
                border: '1px solid rgba(255,255,255,0.35)',
                color: '#ffffff',
                textDecoration: 'none',
                fontSize: '13.5px',
                fontWeight: 600,
                fontFamily: "'Inter', sans-serif",
              }}
            >
              <Phone size={15} color="#F28C16" />
              Call {COMPANY_INFO.contact1Name}: {COMPANY_INFO.phone}
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="mobile-page-body" style={{ maxWidth: '1160px', margin: '0 auto', padding: '48px 24px 64px' }}>
        {/* Product Overview + Image */}
        <section
          className="mobile-card-pad"
          aria-labelledby="overview-heading"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '36px',
            alignItems: 'start',
            backgroundColor: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: '3px',
            padding: '32px',
            marginBottom: '36px',
          }}
        >
          <div>
            <div
              style={{
                borderRadius: '3px',
                overflow: 'hidden',
                border: '1px solid #e5e7eb',
                aspectRatio: '4/3',
                backgroundColor: '#eef1f6',
              }}
            >
              <img
                src={product.image}
                alt={`${product.name} — ${product.form} supplied by Navkar Industries Udaipur`}
                decoding="async"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <p
              style={{
                fontSize: '12px',
                color: '#55565A',
                fontFamily: "'Inter', sans-serif",
                marginTop: '10px',
                textAlign: 'center',
              }}
            >
              {product.name} ({product.form}) — Navkar Industries, Udaipur
            </p>
          </div>

          <div>
            <h2
              id="overview-heading"
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontSize: '24px',
                fontWeight: 800,
                color: '#17366A',
                marginBottom: '16px',
              }}
            >
              Product Overview &amp; Industrial Supply
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '20px' }}>
              {product.longDescription.map((para, i) => (
                <p
                  key={i}
                  style={{
                    color: '#44464a',
                    fontSize: '15px',
                    lineHeight: 1.7,
                    fontFamily: "'Inter', sans-serif",
                    margin: 0,
                  }}
                >
                  {para}
                </p>
              ))}
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
                padding: '12px 16px',
                backgroundColor: '#eaf5ee',
                border: '1px solid #cce8d5',
                borderRadius: '3px',
              }}
            >
              <CheckCircle2 size={18} color="#08733D" style={{ flexShrink: 0, marginTop: '2px' }} />
              <span
                style={{
                  fontSize: '13px',
                  color: '#08733D',
                  fontWeight: 600,
                  fontFamily: "'Inter', sans-serif",
                  lineHeight: 1.5,
                }}
              >
                {product.specNote}
              </span>
            </div>
          </div>
        </section>

        {/* Specifications & Applications */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '24px',
            marginBottom: '36px',
          }}
        >
          {/* Specs & Packaging */}
          <section
            aria-labelledby="specs-heading"
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e5e7eb',
              borderRadius: '3px',
              padding: '28px',
            }}
          >
            <h2
              id="specs-heading"
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontSize: '20px',
                fontWeight: 800,
                color: '#17366A',
                marginBottom: '18px',
              }}
            >
              Specifications, Grades &amp; Supply Details
            </h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontFamily: "'Inter', sans-serif", fontSize: '14px' }}>
              <div style={{ paddingBottom: '10px', borderBottom: '1px solid #f0efeb' }}>
                <span style={{ color: '#55565A', fontWeight: 600, display: 'block', fontSize: '12px' }}>Physical Form</span>
                <span style={{ color: '#17366A', fontWeight: 700 }}>{product.form}</span>
              </div>
              <div style={{ paddingBottom: '10px', borderBottom: '1px solid #f0efeb' }}>
                <span style={{ color: '#55565A', fontWeight: 600, display: 'block', fontSize: '12px' }}>Packaging Options</span>
                <span style={{ color: '#17366A', fontWeight: 700 }}>{product.packaging}</span>
              </div>
              <div style={{ paddingBottom: '10px', borderBottom: '1px solid #f0efeb' }}>
                <span style={{ color: '#55565A', fontWeight: 600, display: 'block', fontSize: '12px' }}>Processing Location</span>
                <span style={{ color: '#17366A', fontWeight: 700 }}>Udaipur, Rajasthan, India</span>
              </div>
              <div>
                <span style={{ color: '#55565A', fontWeight: 600, display: 'block', fontSize: '12px' }}>Commercial Dispatch</span>
                <span style={{ color: '#17366A', fontWeight: 700 }}>Rajasthan &amp; Pan-India Wholesale Supply</span>
              </div>
            </div>
          </section>

          {/* Industrial Applications */}
          <section
            aria-labelledby="apps-heading"
            style={{
              backgroundColor: '#ffffff',
              border: '1px solid #e5e7eb',
              borderRadius: '3px',
              padding: '28px',
            }}
          >
            <h2
              id="apps-heading"
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontSize: '20px',
                fontWeight: 800,
                color: '#17366A',
                marginBottom: '18px',
              }}
            >
              Industrial Applications
            </h2>

            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '10px',
              }}
            >
              {product.applicationsList.map((app) => (
                <li
                  key={app}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '10px 12px',
                    backgroundColor: '#F8F7F4',
                    borderRadius: '2px',
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    fontWeight: 600,
                    color: '#17366A',
                  }}
                >
                  <Factory size={16} color="#F28C16" style={{ flexShrink: 0 }} />
                  {app}
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* FAQs */}
        <section
          aria-labelledby="faq-heading"
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: '3px',
            padding: '32px',
            marginBottom: '36px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <HelpCircle size={22} color="#F28C16" />
            <h2
              id="faq-heading"
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontSize: '22px',
                fontWeight: 800,
                color: '#17366A',
                margin: 0,
              }}
            >
              Frequently Asked Questions — {product.name}
            </h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {product.faqs.map((faq, idx) => (
              <div
                key={idx}
                style={{
                  padding: '16px 20px',
                  backgroundColor: '#F8F7F4',
                  border: '1px solid #edece8',
                  borderRadius: '3px',
                }}
              >
                <h3
                  style={{
                    fontFamily: "'Manrope', sans-serif",
                    fontSize: '15.5px',
                    fontWeight: 700,
                    color: '#17366A',
                    marginBottom: '6px',
                  }}
                >
                  {faq.q}
                </h3>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: '14px',
                    lineHeight: 1.65,
                    color: '#55565A',
                    margin: 0,
                  }}
                >
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Related Industrial Minerals */}
        <section aria-labelledby="related-heading" style={{ marginBottom: '36px' }}>
          <h2
            id="related-heading"
            style={{
              fontFamily: "'Manrope', sans-serif",
              fontSize: '22px',
              fontWeight: 800,
              color: '#17366A',
              marginBottom: '18px',
            }}
          >
            Related Industrial Minerals from Navkar Industries
          </h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: '20px',
            }}
          >
            {relatedProducts.map((rel) => (
              <a
                key={rel.slug}
                href={`/products/${rel.slug}`}
                onClick={(e) => handleLink(e, `/products/${rel.slug}`)}
                className="card-hover-formal"
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '3px',
                  overflow: 'hidden',
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div style={{ aspectRatio: '16/10', overflow: 'hidden', backgroundColor: '#eef1f6' }}>
                  <img
                    src={rel.image}
                    alt={`${rel.name} — ${rel.form} manufactured by Navkar Industries`}
                    loading="lazy"
                    decoding="async"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                  />
                </div>
                <div style={{ padding: '16px' }}>
                  <h3
                    style={{
                      fontFamily: "'Manrope', sans-serif",
                      fontSize: '16px',
                      fontWeight: 700,
                      color: '#17366A',
                      marginBottom: '6px',
                    }}
                  >
                    {rel.name}
                  </h3>
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: '13px',
                      color: '#55565A',
                      lineHeight: 1.5,
                      marginBottom: '10px',
                    }}
                  >
                    {rel.shortDescription}
                  </p>
                  <span
                    style={{
                      fontSize: '12.5px',
                      fontWeight: 700,
                      color: '#F28C16',
                      fontFamily: "'Inter', sans-serif",
                    }}
                  >
                    View {rel.name} →
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Udaipur Business & Contact Strip */}
        <section
          aria-label="Navkar Industries Udaipur Contact Information"
          style={{
            backgroundColor: '#17366A',
            color: '#ffffff',
            borderRadius: '3px',
            padding: '28px 32px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '20px',
          }}
        >
          <div style={{ maxWidth: '640px' }}>
            <h2
              style={{
                fontFamily: "'Manrope', sans-serif",
                fontSize: '18px',
                fontWeight: 800,
                color: '#ffffff',
                marginBottom: '8px',
              }}
            >
              {COMPANY_INFO.name} — Udaipur, Rajasthan
            </h2>
            <p style={{ fontSize: '13.5px', color: 'rgba(255,255,255,0.8)', fontFamily: "'Inter', sans-serif", margin: '0 0 8px', display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
              <MapPin size={16} color="#F28C16" style={{ flexShrink: 0, marginTop: '2px' }} />
              {COMPANY_INFO.address}
            </p>
            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.85)', fontFamily: "'Inter', sans-serif", margin: 0, display: 'flex', flexWrap: 'wrap', gap: '14px' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <Phone size={14} color="#F28C16" />
                {COMPANY_INFO.contact1Name}: {COMPANY_INFO.phone}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <Phone size={14} color="#F28C16" />
                {COMPANY_INFO.contact2Name}: {COMPANY_INFO.phone2}
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <Mail size={14} color="#F28C16" />
                {COMPANY_INFO.email}
              </span>
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            <a
              href="/udaipur-manufacturing-plant"
              onClick={(e) => handleLink(e, '/udaipur-manufacturing-plant')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '10px 16px',
                backgroundColor: 'rgba(255,255,255,0.1)',
                border: '1px solid rgba(255,255,255,0.25)',
                color: '#ffffff',
                textDecoration: 'none',
                borderRadius: '2px',
                fontSize: '13px',
                fontWeight: 600,
                fontFamily: "'Inter', sans-serif",
              }}
            >
              <Package size={15} color="#F28C16" />
              Udaipur Works Details
            </a>
            <a
              href="/#products"
              onClick={(e) => handleLink(e, '/#products')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '10px 16px',
                backgroundColor: '#F28C16',
                color: '#ffffff',
                textDecoration: 'none',
                borderRadius: '2px',
                fontSize: '13px',
                fontWeight: 600,
                fontFamily: "'Inter', sans-serif",
              }}
            >
              <ArrowLeft size={15} />
              All 9 Minerals
            </a>
          </div>
        </section>

        <div style={{ marginTop: '18px', display: 'flex', alignItems: 'center', gap: '8px', color: '#55565A', fontSize: '12.5px', fontFamily: "'Inter', sans-serif" }}>
          <Truck size={15} color="#08733D" />
          <span>Group Firms: {COMPANY_INFO.groupFirms.join(' • ')}</span>
        </div>
      </div>
    </article>
  );
}
