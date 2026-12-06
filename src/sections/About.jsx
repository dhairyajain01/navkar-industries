import { Factory, Award, Building2 } from 'lucide-react';
import Reveal from '../components/Reveal';
import { COMPANY_INFO } from '../data/products';

const highlights = [
  {
    icon: Factory,
    title: 'Own Manufacturing Facility',
    sub: 'Fully equipped mineral processing plant',
  },
  {
    icon: Award,
    title: 'Pan-India Supply Network',
    sub: 'Serving industries across India',
  },
];

export default function About() {
  return (
    <section
      id="about"
      style={{ backgroundColor: '#ffffff' }}
    >
      {/* responsive padding via inline style + media trick using a wrapper */}
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: 'clamp(48px, 8vw, 80px) clamp(20px, 5vw, 60px)',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
            gap: '56px',
            alignItems: 'center',
          }}
        >
          {/* ── LEFT COLUMN ── */}
          <Reveal style={{ flex: '0 0 60%' }}>
            {/* Label */}
            <p
              style={{
                color: '#F28C16',
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '2.5px',
                textTransform: 'uppercase',
                marginBottom: '14px',
                fontFamily: "'Inter', sans-serif",
              }}
            >
              About Us
            </p>

            {/* Heading */}
            <h2
              className="font-heading"
              style={{
                color: '#17366A',
                fontSize: 'clamp(26px, 4vw, 40px)',
                fontWeight: 700,
                lineHeight: 1.2,
                marginBottom: '24px',
              }}
            >
              India's Trusted Industrial Mineral Manufacturer
            </h2>

            {/* Body paragraphs */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <p
                style={{
                  color: '#55565A',
                  fontSize: '15px',
                  lineHeight: 1.75,
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                Navkar Industries, established in 2009, is a premier manufacturer and supplier of non-metallic industrial minerals, operating alongside our group firms <strong style={{ color: '#17366A' }}>Adinath Industries, Navkar Industries, Asmita Microns, and Arham Industries</strong>. With over 17 years of specialized expertise in mining and mineral processing, we deliver trusted quality to leading enterprises across India.
              </p>
              <p
                style={{
                  color: '#55565A',
                  fontSize: '15px',
                  lineHeight: 1.75,
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                Our infrastructure encompasses advanced automated processing plants, expansive warehouse facilities, dedicated R&amp;D departments, and modern digitally equipped testing laboratories operated by a highly skilled technical team.
              </p>
              <p
                style={{
                  color: '#55565A',
                  fontSize: '15px',
                  lineHeight: 1.75,
                  fontFamily: "'Inter', sans-serif",
                }}
              >
                From soapstone and dolomite to calcite, quartz, and specialized industrial minerals, we fulfill large-scale commercial contracts for paints, ceramics, FMCG, plastics, rubber, construction, and agriculture nationwide.
              </p>
            </div>

            {/* Group Firms Architectural Badges */}
            <div style={{ marginTop: '24px' }}>
              <p
                style={{
                  fontSize: '11px',
                  fontWeight: 700,
                  color: '#17366A',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  fontFamily: "'Inter', sans-serif",
                  marginBottom: '10px',
                }}
              >
                Associated Group Firms
              </p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                  gap: '10px',
                }}
              >
                {COMPANY_INFO.groupFirms.map((firm) => (
                  <div
                    key={firm}
                    className="card-hover-formal"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px',
                      padding: '10px 12px',
                      backgroundColor: '#F8F7F4',
                      border: '1px solid #e5e7eb',
                      borderLeft: '3px solid #F28C16',
                      borderRadius: '3px',
                    }}
                  >
                    <Building2 size={15} color="#17366A" style={{ flexShrink: 0 }} />
                    <span
                      style={{
                        fontFamily: "'Manrope', sans-serif",
                        fontSize: '13px',
                        fontWeight: 700,
                        color: '#17366A',
                      }}
                    >
                      {firm}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Highlights */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '16px',
                marginTop: '36px',
              }}
            >
              {highlights.map(({ icon: Icon, title, sub }) => (
                <div
                  key={title}
                  style={{ display: 'flex', alignItems: 'flex-start', gap: '14px' }}
                >
                  <div
                    style={{
                      flexShrink: 0,
                      width: '44px',
                      height: '44px',
                      borderRadius: '8px',
                      backgroundColor: '#17366A',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon size={20} color="#ffffff" />
                  </div>
                  <div>
                    <p
                      className="font-heading"
                      style={{
                        color: '#17366A',
                        fontSize: '15px',
                        fontWeight: 600,
                        marginBottom: '2px',
                      }}
                    >
                      {title}
                    </p>
                    <p
                      style={{
                        color: '#55565A',
                        fontSize: '13px',
                        fontFamily: "'Inter', sans-serif",
                      }}
                    >
                      {sub}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* ── RIGHT COLUMN ── */}
          <Reveal delay={100} style={{ position: 'relative' }}>
            {/* Main image card */}
            <div
              className="img-zoom-wrap"
              style={{
                borderLeft: '4px solid #F28C16',
                borderRadius: '4px',
                overflow: 'hidden',
                boxShadow: '0 8px 32px rgba(23,54,106,0.14)',
              }}
            >
              <img
                src="/plant-conveyors.webp"
                alt="Navkar Industries mineral crushing and conveyor processing plant in Udaipur, Rajasthan"
                className="about-plant-img img-zoom-formal"
                loading="lazy"
                decoding="async"
                style={{
                  width: '100%',
                  height: '340px',
                  objectFit: 'cover',
                  display: 'block',
                }}
              />
            </div>

            {/* Accent box — overlapping bottom-left corner */}
            <div
              style={{
                position: 'absolute',
                bottom: '-20px',
                left: '-16px',
                backgroundColor: '#08733D',
                color: '#ffffff',
                padding: '18px 24px',
                borderRadius: '4px',
                boxShadow: '0 4px 16px rgba(8,115,61,0.25)',
              }}
            >
              <p
                className="font-heading"
                style={{ fontSize: '14px', fontWeight: 700, marginBottom: '4px' }}
              >
                Manufacturer &amp; Supplier
              </p>
              <p
                style={{
                  fontSize: '12px',
                  opacity: 0.88,
                  fontFamily: "'Inter', sans-serif",
                  letterSpacing: '0.5px',
                }}
              >
                Industrial Minerals
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
