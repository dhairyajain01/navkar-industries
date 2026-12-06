import { MapPin, Phone, Mail, Clock, Truck, Building2 } from 'lucide-react'
import { COMPANY_INFO } from '../data/products'
import WhatsAppChoice from '../components/WhatsAppChoice'
import WhatsAppIcon from '../components/WhatsAppIcon'

export default function Contact() {
  return (
    <section id="contact" style={{ backgroundColor: '#F8F7F4', padding: '80px 0' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <p style={{
            fontSize: '12px',
            fontWeight: '700',
            letterSpacing: '0.15em',
            color: '#F28C16',
            textTransform: 'uppercase',
            marginBottom: '12px',
            fontFamily: "'Inter', sans-serif",
          }}>
            CONTACT &amp; WORKS LOCATION
          </p>
          <h2 style={{
            fontFamily: "'Manrope', sans-serif",
            fontSize: 'clamp(28px, 4vw, 42px)',
            fontWeight: '800',
            color: '#17366A',
            marginBottom: '16px',
            lineHeight: '1.2',
          }}>
            Get In Touch With Navkar Industries
          </h2>
          <p style={{
            fontSize: '16px',
            color: '#55565A',
            lineHeight: '1.7',
            fontFamily: "'Inter', sans-serif",
            maxWidth: '680px',
            margin: '0 auto',
          }}>
            Reach out directly to our manufacturing headquarters, dispatch desk, and management team for bulk mineral orders, contract milling, and technical parameters.
          </p>
        </div>

        {/* 3 Contact & Operational Cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: '24px',
          marginBottom: '36px',
        }}>

          {/* Card 1: Registered Office & Works */}
          <div style={{
            backgroundColor: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: '3px',
            padding: '32px 28px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
            display: 'flex',
            flexDirection: 'column',
          }}>
            <div style={{
              width: '46px',
              height: '46px',
              backgroundColor: '#17366A',
              borderRadius: '2px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '20px',
            }}>
              <Building2 size={22} color="#ffffff" />
            </div>

            <h3 style={{
              fontFamily: "'Manrope', sans-serif",
              fontSize: '18px',
              fontWeight: '700',
              color: '#17366A',
              marginBottom: '12px',
            }}>
              Office &amp; Works Address
            </h3>

            <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', marginBottom: '16px' }}>
              <MapPin size={18} color="#F28C16" style={{ flexShrink: 0, marginTop: '3px' }} />
              <p style={{
                fontSize: '14px',
                color: '#1a1a1a',
                fontWeight: '500',
                lineHeight: '1.6',
                fontFamily: "'Inter', sans-serif",
                margin: 0,
              }}>
                {COMPANY_INFO.address}
              </p>
            </div>

            <div style={{ marginBottom: '16px' }}>
              <span style={{ fontSize: '11px', fontWeight: '700', color: '#17366A', textTransform: 'uppercase', letterSpacing: '0.08em', display: 'block', fontFamily: "'Inter', sans-serif", marginBottom: '6px' }}>Group Firms</span>
              <p style={{ fontSize: '13px', color: '#55565A', fontWeight: '600', lineHeight: '1.6', fontFamily: "'Inter', sans-serif", margin: 0 }}>{COMPANY_INFO.groupFirms.join(' • ')}</p>
            </div>

            <div style={{
              marginTop: 'auto',
              paddingTop: '16px',
              borderTop: '1px solid #f0f0f0',
              display: 'flex',
              gap: '10px',
              alignItems: 'center',
            }}>
              <Clock size={16} color="#08733D" />
              <span style={{ fontSize: '13px', color: '#55565A', fontFamily: "'Inter', sans-serif" }}>
                Mon – Sat: 8:30 AM – 6:30 PM
              </span>
            </div>
          </div>

          {/* Card 2: Direct Phone & Email Communication */}
          <div style={{
            backgroundColor: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: '3px',
            padding: '32px 28px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
            display: 'flex',
            flexDirection: 'column',
          }}>
            <div style={{
              width: '46px',
              height: '46px',
              backgroundColor: '#17366A',
              borderRadius: '2px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '20px',
            }}>
              <Phone size={22} color="#ffffff" />
            </div>

            <h3 style={{
              fontFamily: "'Manrope', sans-serif",
              fontSize: '18px',
              fontWeight: '700',
              color: '#17366A',
              marginBottom: '12px',
            }}>
              Direct Calling Lines
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '20px' }}>
              <div>
                <span style={{
                  fontSize: '11px',
                  fontWeight: '700',
                  color: '#17366A',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontFamily: "'Inter', sans-serif",
                  marginBottom: '4px',
                }}>
                  <Phone size={13} color="#F28C16" />
                  Primary Commercial Phone
                </span>
                <a
                  href={`tel:${COMPANY_INFO.phone.replace(/\s+/g, '')}`}
                  style={{
                    fontSize: '16px',
                    fontWeight: '700',
                    color: '#17366A',
                    fontFamily: "'Inter', sans-serif",
                    textDecoration: 'none',
                    display: 'block',
                  }}
                >
                  {COMPANY_INFO.contact1Name} — {COMPANY_INFO.phone}
                </a>
                <a
                  href={`tel:${COMPANY_INFO.phone2.replace(/\s+/g, '')}`}
                  style={{
                    fontSize: '15px',
                    fontWeight: '600',
                    color: '#17366A',
                    fontFamily: "'Inter', sans-serif",
                    textDecoration: 'none',
                    display: 'block',
                    marginTop: '2px',
                  }}
                >
                  {COMPANY_INFO.contact2Name} — {COMPANY_INFO.phone2}
                </a>
              </div>

              <div>
                <span style={{
                  fontSize: '11px',
                  fontWeight: '700',
                  color: '#17366A',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontFamily: "'Inter', sans-serif",
                  marginBottom: '4px',
                }}>
                  <Mail size={13} color="#F28C16" />
                  Official Email Address
                </span>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  style={{
                    fontSize: '14.5px',
                    fontWeight: '500',
                    color: '#08733D',
                    fontFamily: "'Inter', sans-serif",
                    textDecoration: 'none',
                  }}
                >
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>

            <div style={{
              marginTop: 'auto',
              paddingTop: '16px',
              borderTop: '1px solid #f0f0f0',
            }}>
              <span style={{ fontSize: '13px', color: '#08733D', fontWeight: '600', fontFamily: "'Inter', sans-serif" }}>
                Direct Management &amp; Dispatch Desk
              </span>
            </div>
          </div>

          {/* Card 3: Instant WhatsApp & Dispatch Logistics */}
          <div style={{
            backgroundColor: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: '3px',
            padding: '32px 28px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.03)',
            display: 'flex',
            flexDirection: 'column',
          }}>
            <div style={{
              width: '46px',
              height: '46px',
              backgroundColor: '#25D366',
              borderRadius: '2px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '20px',
            }}>
              <WhatsAppIcon size={26} color="#ffffff" />
            </div>

            <h3 style={{
              fontFamily: "'Manrope', sans-serif",
              fontSize: '18px',
              fontWeight: '700',
              color: '#17366A',
              marginBottom: '12px',
            }}>
              Instant WhatsApp Support
            </h3>

            <p style={{
              fontSize: '13.5px',
              color: '#55565A',
              lineHeight: '1.6',
              fontFamily: "'Inter', sans-serif",
              marginBottom: '20px',
            }}>
              Connect directly with our dispatch and sales coordinators on WhatsApp (+91 9001993582) for immediate rate quotations and plant updates.
            </p>

            <WhatsAppChoice label="Open WhatsApp Chat" padding="12px 20px" fontSize="14px" iconSize={18} />

            <div style={{
              marginTop: 'auto',
              paddingTop: '16px',
              borderTop: '1px solid #f0f0f0',
              display: 'flex',
              gap: '8px',
              alignItems: 'center',
            }}>
              <Truck size={16} color="#F28C16" />
              <span style={{ fontSize: '12.5px', color: '#55565A', fontFamily: "'Inter', sans-serif" }}>
                Full truckload &amp; bulk loading coordination
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}
