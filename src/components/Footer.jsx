import { MapPin, Phone, Mail, ChevronRight } from 'lucide-react'
import { COMPANY_INFO } from '../data/products'
import WhatsAppChoice from './WhatsAppChoice'

const CURRENT_YEAR = 2026;

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Products', href: '#products' },
  { label: 'Infrastructure', href: '#infrastructure' },
  { label: 'Manufacturing', href: '#manufacturing' },
  { label: 'Our Presence', href: '#presence' },
  { label: 'Milestones', href: '#milestones' },
  { label: 'Our Clients', href: '#clients' },
  { label: 'Contact', href: '#contact' },
]

const productNames = [
  'Soapstone Powder',
  'Dolomite Powder',
  'Calcite Powder',
  'Quartz Powder',
  'Quartz Granules',
  'Grey Mineral',
  'Black Mineral',
  'Black Silica Sand',
  'Dolomite Granules',
]

const headingStyle = {
  fontFamily: "'Manrope', sans-serif",
  fontSize: '14px',
  fontWeight: '700',
  color: '#ffffff',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  marginBottom: '20px',
  paddingBottom: '10px',
  borderBottom: '2px solid #F28C16',
  display: 'inline-block',
}

const linkStyle = {
  color: 'rgba(255,255,255,0.72)',
  textDecoration: 'none',
  fontSize: '14px',
  fontFamily: "'Inter', sans-serif",
  lineHeight: '1.4',
  transition: 'color 0.2s',
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
}

export default function Footer() {
  const handleAnchorClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer style={{ backgroundColor: '#17366A', color: '#ffffff' }}>
      {/* Main footer content */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '64px 24px 48px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '48px',
        }}>

          {/* Column 1 — Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
              <img
                src="/logo.webp"
                alt="Navkar Industries Official Logo"
                loading="lazy"
                decoding="async"
                style={{
                  height: '74px',
                  width: '74px',
                  objectFit: 'contain',
                  borderRadius: '3px',
                  backgroundColor: '#ffffff',
                  padding: '3px',
                  display: 'block',
                }}
              />
              <div style={{ lineHeight: 1 }}>
                <div style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontSize: '30px',
                  fontWeight: '900',
                  color: '#ffffff',
                  letterSpacing: '0.04em',
                }}>
                  NAVKAR
                </div>
                <div style={{
                  fontFamily: "'Manrope', sans-serif",
                  fontSize: '12px',
                  fontWeight: '800',
                  color: '#F28C16',
                  letterSpacing: '0.22em',
                  marginTop: '4px',
                }}>
                  — INDUSTRIES —
                </div>
              </div>
            </div>
            <p style={{
              fontSize: '13.5px',
              fontWeight: '600',
              color: 'rgba(255,255,255,0.9)',
              fontFamily: "'Inter', sans-serif",
              marginBottom: '10px',
              lineHeight: '1.5',
            }}>
              Industrial Minerals Manufacturer &amp; Supplier
            </p>
            <p style={{
              fontSize: '13px',
              color: 'rgba(255,255,255,0.65)',
              fontFamily: "'Inter', sans-serif",
              lineHeight: '1.7',
              marginBottom: '14px',
            }}>
              Dedicated mineral processing facility supplying consistent quality industrial mineral powders and granules across India.
            </p>
            <p style={{
              fontSize: '12px',
              color: 'rgba(255,255,255,0.8)',
              fontFamily: "'Inter', sans-serif",
              lineHeight: '1.6',
              marginBottom: '20px',
            }}>
              <strong style={{ color: '#F28C16' }}>Group Firms:</strong> {COMPANY_INFO.groupFirms.join(' • ')}
            </p>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                color: 'rgba(255,255,255,0.85)',
                textDecoration: 'none',
                fontSize: '13px',
                fontFamily: "'Inter', sans-serif",
                transition: 'color 0.2s',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.color = '#F28C16' }}
              onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.85)' }}
            >
              <Mail size={16} color="#F28C16" />
              {COMPANY_INFO.email}
            </a>
          </div>

          {/* Column 2 — Quick Links */}
          <div>
            <div style={headingStyle}>Quick Links</div>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '8px' }}>
              {quickLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleAnchorClick(e, link.href)}
                  style={linkStyle}
                  onMouseEnter={(e) => { e.currentTarget.style.color = '#F28C16' }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.72)' }}
                >
                  <ChevronRight size={14} color="#F28C16" />
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3 — Our Products */}
          <div>
            <div style={headingStyle}>Our Products</div>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: '8px 0 0',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
            }}>
              {productNames.map((name) => (
                <li key={name}>
                  <a
                    href="#products"
                    onClick={(e) => handleAnchorClick(e, '#products')}
                    style={linkStyle}
                    onMouseEnter={(e) => { e.currentTarget.style.color = '#F28C16' }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.72)' }}
                  >
                    <ChevronRight size={14} color="#F28C16" />
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact Info */}
          <div>
            <div style={headingStyle}>Contact Details</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '8px', marginBottom: '24px' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <MapPin size={18} color="#F28C16" style={{ flexShrink: 0, marginTop: '2px' }} />
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.75)', fontFamily: "'Inter', sans-serif", lineHeight: '1.6', margin: 0 }}>
                  {COMPANY_INFO.address}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <Phone size={18} color="#F28C16" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <a href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`} style={{ fontSize: '13px', color: 'rgba(255,255,255,0.85)', fontFamily: "'Inter', sans-serif", textDecoration: 'none', display: 'block' }}>
                    {COMPANY_INFO.contact1Name}: {COMPANY_INFO.phone}
                  </a>
                  <a href={`tel:${COMPANY_INFO.phone2.replace(/\s+/g, '')}`} style={{ fontSize: '13px', color: 'rgba(255,255,255,0.85)', fontFamily: "'Inter', sans-serif", textDecoration: 'none', display: 'block', marginTop: '4px' }}>
                    {COMPANY_INFO.contact2Name}: {COMPANY_INFO.phone2}
                  </a>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <Mail size={18} color="#F28C16" style={{ flexShrink: 0 }} />
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.75)', fontFamily: "'Inter', sans-serif", margin: 0 }}>
                  {COMPANY_INFO.email}
                </p>
              </div>
            </div>

            <WhatsAppChoice label="Chat on WhatsApp" />
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div style={{
        backgroundColor: '#0f2347',
        borderTop: '1px solid rgba(255,255,255,0.1)',
        padding: '18px 24px',
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '12px',
        }}>
          <p style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.6)', fontFamily: "'Inter', sans-serif", margin: 0 }}>
            &copy; {CURRENT_YEAR} Navkar Industries. All rights reserved.
          </p>
          <p style={{ fontSize: '12.5px', color: 'rgba(255,255,255,0.6)', fontFamily: "'Inter', sans-serif", margin: 0 }}>
            Industrial Minerals Manufacturer &amp; Pan-India Supplier
          </p>
        </div>
      </div>
    </footer>
  )
}
