import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import Reveal from '../components/Reveal';

const clients = [
  // Recently added clients (shown first)
  { name: 'Khyati Industries Pvt. Ltd.', logo: '/clients/khyati.webp' },
  { name: 'Tiki Tar Industries', logo: '/clients/tiki-tar.webp' },
  { name: 'Bitumag', logo: '/clients/bitumag.webp' },
  { name: 'India Pesticides', logo: '/clients/india-pesticides.webp' },
  { name: 'Oxford Chemicals', logo: '/clients/oxford.webp' },
  { name: 'Rushabh Crop Science (RCS)', logo: '/clients/rcs.webp' },
  { name: 'Supreme Industries', logo: '/clients/supreme.webp' },
  { name: 'Pavit', logo: '/clients/pavit.webp' },
  // Core clientele
  { name: 'Hindustan Unilever Limited', logo: '/clients/hul.webp' },
  { name: 'Asian Paints', logo: '/clients/asian-paints.webp' },
  { name: 'Nirma', logo: '/clients/nirma.webp' },
  { name: 'Amul', logo: '/clients/amul.webp' },
  { name: 'Kajaria Ceramics', logo: '/clients/kajaria.webp' },
  { name: 'Somany Tiles | Bathware', logo: '/clients/somany.webp' },
  { name: 'Varmora', logo: '/clients/varmora.webp' },
  { name: 'Asian Granito India Ltd. (AGL)', logo: '/clients/agl.webp' },
  { name: 'Walplast', logo: '/clients/walplast.webp' },
  { name: 'Maruti Bitumen Pvt. Ltd.', logo: '/clients/maruti.webp' },
  { name: 'RSPL (Ghadi)', logo: '/clients/rspl.webp' },
  { name: 'PI Industries', logo: '/clients/pi.webp' },
  { name: 'Kaneria', logo: '/clients/kaneria.webp' },
  { name: 'Sardar Bio-Chem Fertilizers', logo: '/clients/sardar.webp' },
  { name: 'Arihant Natural Bio Researchers', logo: '/clients/arihant.webp' },
  { name: 'Oasis', logo: '/clients/oasis.webp' },
  { name: 'Laxmi Soap Factory', logo: '/clients/laxmi.webp' },
];

function ClientCard({ client }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: '#ffffff',
        border: `1px solid ${hovered ? '#17366A' : '#e5e7eb'}`,
        borderBottom: `3px solid ${hovered ? '#F28C16' : '#e5e7eb'}`,
        borderRadius: '3px',
        boxShadow: hovered ? '0 8px 22px rgba(23,54,106,0.12)' : '0 1px 3px rgba(0,0,0,0.04)',
        transform: hovered ? 'translateY(-3px)' : 'translateY(0)',
        transition: 'all 0.25s ease',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
      }}
    >
      <div
        className="client-logo-box"
        style={{
          height: '128px',
          padding: '18px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#ffffff',
        }}
      >
        <img
          src={client.logo}
          alt={`${client.name} logo`}
          loading="lazy"
          decoding="async"
          style={{
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain',
            display: 'block',
          }}
        />
      </div>
      <div
        className="client-name-bar"
        style={{
          padding: '10px 12px',
          borderTop: '1px solid #f0efeb',
          backgroundColor: '#F8F7F4',
          textAlign: 'center',
        }}
      >
        <span
          className="client-name-text"
          style={{
            fontFamily: "'Inter', sans-serif",
            fontSize: '12.5px',
            fontWeight: 600,
            color: '#17366A',
          }}
        >
          {client.name}
        </span>
      </div>
    </div>
  );
}

export default function Clients() {
  const [showAllMobile, setShowAllMobile] = useState(false);

  return (
    <section id="clients" style={{ backgroundColor: '#ffffff', padding: '80px 0' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 24px' }}>
        {/* Section Header */}
        <Reveal className="section-header-compact" style={{ textAlign: 'center', marginBottom: '48px' }}>
          <p
            style={{
              color: '#F28C16',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              marginBottom: '12px',
              fontFamily: "'Inter', sans-serif",
            }}
          >
            OUR ESTEEMED CLIENTELE
          </p>
          <h2
            style={{
              fontFamily: "'Manrope', sans-serif",
              color: '#17366A',
              fontSize: 'clamp(28px, 4vw, 42px)',
              fontWeight: 800,
              lineHeight: 1.2,
              marginBottom: '16px',
            }}
          >
            Trusted by India's Industry Leaders
          </h2>
          <p
            style={{
              color: '#55565A',
              fontSize: '16px',
              lineHeight: 1.7,
              fontFamily: "'Inter', sans-serif",
              maxWidth: '720px',
              margin: '0 auto',
            }}
          >
            Navkar Industries supplies industrial mineral powders and granules to leading national and
            multinational manufacturers across paints, FMCG, ceramics, agriculture and construction.
          </p>
        </Reveal>

        {/* Animated Client Logo Marquee Strip */}
        <div
          className="clients-marquee-wrap"
          aria-hidden="true"
          style={{
            marginBottom: '32px',
            padding: '14px 0',
            backgroundColor: '#F8F7F4',
            borderTop: '1px solid #eceae4',
            borderBottom: '1px solid #eceae4',
          }}
        >
          <div className="clients-marquee-track">
            {[...clients.slice(0, 14), ...clients.slice(0, 14)].map((c, idx) => (
              <div
                key={`${c.name}-${idx}`}
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '3px',
                  padding: '8px 16px',
                  height: '56px',
                  minWidth: '130px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  src={c.logo}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  style={{ maxHeight: '38px', maxWidth: '100px', objectFit: 'contain' }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Client logo wall */}
        <div
          className={`clients-grid${showAllMobile ? '' : ' clients-collapsed'}`}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: '20px',
            alignItems: 'stretch',
          }}
        >
          {clients.map((client) => (
            <ClientCard key={client.name} client={client} />
          ))}
        </div>

        {/* Mobile Show All / Less toggle */}
        <div className="mobile-show-toggle" style={{ justifyContent: 'center', marginTop: '20px' }}>
          <button
            type="button"
            onClick={() => setShowAllMobile((v) => !v)}
            style={{
              backgroundColor: '#ffffff',
              color: '#17366A',
              border: '1.5px solid #17366A',
              borderRadius: '3px',
              padding: '10px 22px',
              fontSize: '13.5px',
              fontWeight: 700,
              fontFamily: "'Inter', sans-serif",
              cursor: 'pointer',
            }}
          >
            {showAllMobile ? 'Show Fewer Clients' : `View All ${clients.length} Clients`}
          </button>
        </div>

        <p
          style={{
            textAlign: 'center',
            marginTop: '28px',
            fontFamily: "'Manrope', sans-serif",
            fontSize: '16px',
            fontWeight: 700,
            color: '#55565A',
            fontStyle: 'italic',
          }}
        >
          …and many more.
        </p>

        {/* Trust & Supply Commitment Bar */}
        <div
          style={{
            marginTop: '40px',
            padding: '20px 28px',
            backgroundColor: '#17366A',
            color: '#ffffff',
            borderRadius: '3px',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <ShieldCheck size={26} color="#F28C16" />
            <div>
              <p style={{ fontFamily: "'Manrope', sans-serif", fontSize: '15px', fontWeight: 700, margin: 0 }}>
                Committed to Long-Term Industrial Partnerships
              </p>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: '13px',
                  color: 'rgba(255,255,255,0.75)',
                  margin: '2px 0 0',
                }}
              >
                Reliable batch consistency, on-time bulk dispatches, and customized mesh specifications.
              </p>
            </div>
          </div>
          <span
            style={{
              fontFamily: "'Manrope', sans-serif",
              fontSize: '13px',
              fontWeight: 700,
              color: '#F28C16',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
            }}
          >
            200+ Corporate Clients Nationwide
          </span>
        </div>
      </div>
    </section>
  );
}
