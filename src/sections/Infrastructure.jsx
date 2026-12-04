import { Factory, Package, Truck, ShieldCheck } from 'lucide-react';
import Reveal from '../components/Reveal';

const tiles = [
  {
    Icon: Factory,
    heading: 'Processing Plant',
    text: 'Dedicated mineral grinding and processing facility with industrial-grade equipment.',
  },
  {
    Icon: Package,
    heading: 'Packaging Unit',
    text: 'In-house packaging infrastructure ensuring product integrity during transportation and storage.',
  },
  {
    Icon: Truck,
    heading: 'Logistics & Dispatch',
    text: 'Coordinated dispatch operations supporting timely delivery across India.',
  },
  {
    Icon: ShieldCheck,
    heading: 'Quality Control',
    text: 'Systematic quality checks at raw material, in-process and finished product stages.',
  },
];

export default function Infrastructure() {
  return (
    <section
      id="infrastructure"
      style={{ backgroundColor: '#F8F7F4', padding: '80px 0' }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 24px' }}>
        {/* Section header */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          <span
            style={{
              display: 'inline-block',
              color: '#F28C16',
              fontFamily: "'Inter', system-ui, sans-serif",
              fontWeight: 600,
              fontSize: '13px',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: '12px',
            }}
          >
            Infrastructure
          </span>
          <h2
            style={{
              fontFamily: "'Manrope', system-ui, sans-serif",
              color: '#17366A',
              fontSize: 'clamp(28px, 4vw, 40px)',
              fontWeight: 700,
              lineHeight: 1.2,
              margin: '0 0 16px 0',
            }}
          >
            Our Manufacturing Facility
          </h2>
          <p
            style={{
              fontFamily: "'Inter', system-ui, sans-serif",
              color: '#55565A',
              fontSize: '16px',
              lineHeight: 1.7,
              maxWidth: '600px',
              margin: '0 auto',
            }}
          >
            Our production facility is equipped with dedicated machinery and infrastructure to support reliable mineral processing and supply operations.
          </p>
        </div>

        {/* Tiles grid */}
        <div
          className="infra-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '24px',
          }}
        >
          {tiles.map(({ Icon, heading, text }, i) => (
            <Reveal key={i} delay={i * 70}>
              <div
                className="infra-card card-hover-formal"
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid #e8e8e8',
                  boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  borderRadius: '4px',
                  padding: '32px 28px',
                  height: '100%',
                }}
              >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '48px',
                  height: '48px',
                  backgroundColor: '#EBF0F8',
                  borderRadius: '4px',
                  marginBottom: '20px',
                }}
              >
                <Icon size={24} color="#17366A" strokeWidth={1.75} />
              </div>
              <h3
                style={{
                  fontFamily: "'Manrope', system-ui, sans-serif",
                  color: '#17366A',
                  fontSize: '18px',
                  fontWeight: 700,
                  marginBottom: '10px',
                  lineHeight: 1.3,
                }}
              >
                {heading}
              </h3>
              <p
                style={{
                  fontFamily: "'Inter', system-ui, sans-serif",
                  color: '#55565A',
                  fontSize: '15px',
                  lineHeight: 1.65,
                  margin: 0,
                }}
              >
                {text}
              </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
