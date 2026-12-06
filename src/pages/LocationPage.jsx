import { useEffect } from 'react';
import { ChevronRight, MapPin, Phone, Mail, Factory, Truck, ShieldCheck } from 'lucide-react';
import { COMPANY_INFO, products } from '../data/products';
import { LOCATION_SEO, applyRouteMeta, navigateTo } from '../utils/seo';
import WhatsAppChoice from '../components/WhatsAppChoice';

export default function LocationPage() {
  useEffect(() => {
    applyRouteMeta(LOCATION_SEO);
  }, []);

  const handleLink = (e, path) => {
    e.preventDefault();
    navigateTo(path);
  };

  return (
    <article style={{ backgroundColor: '#F8F7F4', paddingTop: '88px' }}>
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
          <nav
            aria-label="Breadcrumb"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '12.5px',
              color: 'rgba(255,255,255,0.75)',
              fontFamily: "'Inter', sans-serif",
              marginBottom: '18px',
            }}
          >
            <a href="/" onClick={(e) => handleLink(e, '/')} style={{ color: 'rgba(255,255,255,0.85)', textDecoration: 'none' }}>
              Home
            </a>
            <ChevronRight size={14} />
            <span style={{ color: '#F28C16', fontWeight: 600 }}>Udaipur Manufacturing Plant</span>
          </nav>

          <h1
            style={{
              fontFamily: "'Manrope', sans-serif",
              fontSize: 'clamp(28px, 4vw, 44px)',
              fontWeight: 800,
              lineHeight: 1.18,
              color: '#ffffff',
              marginBottom: '16px',
            }}
          >
            Industrial Mineral Manufacturing Plant in Udaipur, Rajasthan
          </h1>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: '16px',
              lineHeight: 1.65,
              color: 'rgba(255,255,255,0.82)',
              maxWidth: '760px',
            }}
          >
            Established in 2009, Navkar Industries operates automated mineral grinding, quality testing, and bulk dispatch operations from Udaipur, Rajasthan—serving industrial buyers across Rajasthan and India.
          </p>
        </div>
      </header>

      <div className="mobile-page-body" style={{ maxWidth: '1160px', margin: '0 auto', padding: '48px 24px 64px' }}>
        {/* NAP & Plant Images */}
        <section
          className="mobile-card-pad"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '28px',
            backgroundColor: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: '3px',
            padding: '32px',
            marginBottom: '36px',
          }}
        >
          <div>
            <h2 style={{ fontFamily: "'Manrope', sans-serif", fontSize: '22px', fontWeight: 800, color: '#17366A', marginBottom: '16px' }}>
              Udaipur Office &amp; Works Details
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', fontFamily: "'Inter', sans-serif", fontSize: '14.5px', color: '#44464a' }}>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <MapPin size={18} color="#F28C16" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong style={{ color: '#17366A', display: 'block' }}>Registered Address:</strong>
                  {COMPANY_INFO.address}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <Phone size={18} color="#F28C16" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong style={{ color: '#17366A', display: 'block' }}>Commercial Contacts:</strong>
                  <a href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`} style={{ color: '#17366A', textDecoration: 'none', fontWeight: 600, display: 'block' }}>
                    {COMPANY_INFO.contact1Name} — {COMPANY_INFO.phone}
                  </a>
                  <a href={`tel:${COMPANY_INFO.phone2.replace(/\s+/g, '')}`} style={{ color: '#17366A', textDecoration: 'none', fontWeight: 600, display: 'block', marginTop: '2px' }}>
                    {COMPANY_INFO.contact2Name} — {COMPANY_INFO.phone2}
                  </a>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                <Mail size={18} color="#F28C16" style={{ flexShrink: 0 }} />
                <a href={`mailto:${COMPANY_INFO.email}`} style={{ color: '#08733D', fontWeight: 600, textDecoration: 'none' }}>
                  {COMPANY_INFO.email}
                </a>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <Factory size={18} color="#F28C16" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong style={{ color: '#17366A', display: 'block' }}>Group Firms:</strong>
                  {COMPANY_INFO.groupFirms.join(' • ')}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <Truck size={18} color="#08733D" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong style={{ color: '#17366A', display: 'block' }}>Dispatch Coverage:</strong>
                  25,000 MT monthly dispatch capacity across Rajasthan, Gujarat, Maharashtra, Delhi-NCR, and Pan-India via NH-48 / Goverdhan Vilas corridor.
                </div>
              </div>
            </div>

            <div style={{ marginTop: '24px' }}>
              <WhatsAppChoice label="Chat with Udaipur Dispatch" padding="11px 20px" fontSize="14px" />
            </div>
          </div>

          <div style={{ display: 'grid', gap: '16px' }}>
            <div style={{ borderRadius: '3px', overflow: 'hidden', border: '1px solid #e5e7eb', aspectRatio: '16/9' }}>
              <img
                src="/plant-conveyors.webp"
                alt="Navkar Industries mineral crushing and conveyor processing facility in Udaipur, Rajasthan"
                loading="lazy"
                decoding="async"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
            <div style={{ borderRadius: '3px', overflow: 'hidden', border: '1px solid #e5e7eb', aspectRatio: '16/9' }}>
              <img
                src="/plant-sacks.webp"
                alt="Navkar Industries indoor warehouse with bagged mineral powder ready for dispatch in Udaipur"
                loading="lazy"
                decoding="async"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
          </div>
        </section>

        {/* All 9 Product Links */}
        <section>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
            <ShieldCheck size={22} color="#08733D" />
            <h2 style={{ fontFamily: "'Manrope', sans-serif", fontSize: '22px', fontWeight: 800, color: '#17366A', margin: 0 }}>
              Minerals Supplied from Our Udaipur Facility
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '16px' }}>
            {products.map((p) => (
              <a
                key={p.slug}
                href={`/products/${p.slug}`}
                onClick={(e) => handleLink(e, `/products/${p.slug}`)}
                className="card-hover-formal"
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '3px',
                  padding: '18px 20px',
                  textDecoration: 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px',
                }}
              >
                <h3 style={{ fontFamily: "'Manrope', sans-serif", fontSize: '16px', fontWeight: 700, color: '#17366A', margin: 0 }}>
                  {p.name}
                </h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: '13px', color: '#55565A', lineHeight: 1.5, margin: 0 }}>
                  {p.form}
                </p>
                <span style={{ fontSize: '12.5px', fontWeight: 700, color: '#F28C16', fontFamily: "'Inter', sans-serif", marginTop: '4px' }}>
                  View Specifications →
                </span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
